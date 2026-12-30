import express from 'express';
import { MonthData } from '../models/MonthData.js';
import { requireAuth } from '../middleware/auth.js';
import {
  cleanString,
  isValidObjectId,
  parseMonthParam,
  parseYearParam,
  sanitizeStringArray,
  VALID_GOAL_CATEGORIES,
  VALID_MOODS,
  validateDateString,
} from '../middleware/validate.js';

const router = express.Router();

// Every route below requires a verified HTTP-only JWT cookie
// AND scopes every single query to req.user._id so users can never see another user's data.
router.use(requireAuth);

async function getOrCreateMonthDoc(userId, year, month) {
  return MonthData.findOneAndUpdate(
    { userId, year, month },
    { $setOnInsert: { userId, year, month } },
    { new: true, upsert: true, runValidators: true }
  );
}

// GET /api/year/:year/summary
// Returns lightweight summary for all 12 months of the authenticated user's year.
router.get('/year/:year/summary', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    if (!year) {
      return res.status(400).json({ error: 'Please provide a valid year (2000–2100).' });
    }

    const docs = await MonthData.find({ userId: req.user._id, year }).sort({ month: 1 });
    const byMonth = new Map(docs.map((doc) => [doc.month, doc]));

    const months = Array.from({ length: 12 }, (_, idx) => {
      const m = idx + 1;
      const doc = byMonth.get(m);
      if (doc) return doc.toSummaryJSON();
      return {
        year,
        month: m,
        totalGoals: 0,
        completedGoals: 0,
        completionPercentage: 0,
        entryCount: 0,
        themeWord: '',
        moodSummary: '',
        hasReflection: false,
      };
    });

    const totalGoals = months.reduce((acc, m) => acc + m.totalGoals, 0);
    const completedGoals = months.reduce((acc, m) => acc + m.completedGoals, 0);
    const totalEntries = months.reduce((acc, m) => acc + m.entryCount, 0);
    const completionPercentage =
      totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

    return res.json({
      year,
      totals: {
        totalGoals,
        completedGoals,
        completionPercentage,
        totalEntries,
        activeMonths: months.filter(
          (m) => m.totalGoals > 0 || m.entryCount > 0 || m.hasReflection
        ).length,
      },
      months,
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/year/:year/export
// Allows user to download a personal JSON keepsake of their own year.
router.get('/year/:year/export', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    if (!year) {
      return res.status(400).json({ error: 'Please provide a valid year.' });
    }

    const docs = await MonthData.find({ userId: req.user._id, year })
      .sort({ month: 1 })
      .select('-userId -__v')
      .lean();

    res.setHeader(
      'Content-Disposition',
      `attachment; filename="a-year-with-me-${year}.json"`
    );
    return res.json({
      title: 'A Year With Me',
      owner: req.user.name,
      year,
      exportedAt: new Date().toISOString(),
      months: docs,
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/months/:year/:month
router.get('/months/:year/:month', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    if (!year || !month) {
      return res.status(400).json({ error: 'Invalid year or month.' });
    }

    const doc = await MonthData.findOne({ userId: req.user._id, year, month });
    if (!doc) {
      return res.json({
        year,
        month,
        themeWord: '',
        moodSummary: '',
        reflection: '',
        gratitude: [],
        highlights: [],
        goals: [],
        journalEntries: [],
        summary: {
          year,
          month,
          totalGoals: 0,
          completedGoals: 0,
          completionPercentage: 0,
          entryCount: 0,
          themeWord: '',
          moodSummary: '',
          hasReflection: false,
        },
      });
    }

    const entries = [...doc.journalEntries].sort((a, b) =>
      b.date.localeCompare(a.date) || b.createdAt - a.createdAt
    );

    return res.json({
      year: doc.year,
      month: doc.month,
      themeWord: doc.themeWord,
      moodSummary: doc.moodSummary,
      reflection: doc.reflection,
      gratitude: doc.gratitude,
      highlights: doc.highlights,
      goals: doc.goals,
      journalEntries: entries,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// PUT /api/months/:year/:month
// Updates monthly reflection, themeWord, moodSummary, gratitude, highlights.
router.put('/months/:year/:month', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    if (!year || !month) {
      return res.status(400).json({ error: 'Invalid year or month.' });
    }

    const updates = {};
    if ('themeWord' in req.body) {
      updates.themeWord = cleanString(req.body.themeWord, 50);
    }
    if ('moodSummary' in req.body) {
      const mood = cleanString(req.body.moodSummary, 20);
      if (!VALID_MOODS.has(mood)) {
        return res.status(400).json({ error: 'Invalid mood selection.' });
      }
      updates.moodSummary = mood;
    }
    if ('reflection' in req.body) {
      updates.reflection = cleanString(req.body.reflection, 5000);
    }
    if ('gratitude' in req.body) {
      updates.gratitude = sanitizeStringArray(req.body.gratitude, 12, 220);
    }
    if ('highlights' in req.body) {
      updates.highlights = sanitizeStringArray(req.body.highlights, 12, 220);
    }

    const doc = await MonthData.findOneAndUpdate(
      { userId: req.user._id, year, month },
      { $set: updates, $setOnInsert: { userId: req.user._id, year, month } },
      { new: true, upsert: true, runValidators: true }
    );

    return res.json({
      themeWord: doc.themeWord,
      moodSummary: doc.moodSummary,
      reflection: doc.reflection,
      gratitude: doc.gratitude,
      highlights: doc.highlights,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/months/:year/:month/goals
router.post('/months/:year/:month/goals', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    if (!year || !month) {
      return res.status(400).json({ error: 'Invalid year or month.' });
    }

    const title = cleanString(req.body?.title, 160);
    if (!title) {
      return res.status(400).json({ error: 'Please write a short goal title.' });
    }

    const rawCategory = cleanString(req.body?.category, 30) || 'Personal';
    const category = VALID_GOAL_CATEGORIES.has(rawCategory) ? rawCategory : 'Personal';

    const doc = await getOrCreateMonthDoc(req.user._id, year, month);
    if (doc.goals.length >= 60) {
      return res.status(400).json({ error: 'You can keep up to 60 goals per month.' });
    }

    doc.goals.push({ title, category, completed: false, completedAt: null });
    await doc.save();

    const createdGoal = doc.goals[doc.goals.length - 1];
    return res.status(201).json({
      goal: createdGoal,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/months/:year/:month/goals/:goalId
router.patch('/months/:year/:month/goals/:goalId', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    const { goalId } = req.params;

    if (!year || !month || !isValidObjectId(goalId)) {
      return res.status(400).json({ error: 'Invalid goal reference.' });
    }

    const doc = await MonthData.findOne({ userId: req.user._id, year, month });
    const goal = doc?.goals.id(goalId);
    if (!doc || !goal) {
      return res.status(404).json({ error: 'Goal not found.' });
    }

    if ('title' in req.body) {
      const title = cleanString(req.body.title, 160);
      if (!title) {
        return res.status(400).json({ error: 'Goal title cannot be empty.' });
      }
      goal.title = title;
    }

    if ('category' in req.body) {
      const cat = cleanString(req.body.category, 30);
      if (VALID_GOAL_CATEGORIES.has(cat)) {
        goal.category = cat;
      }
    }

    if ('completed' in req.body && typeof req.body.completed === 'boolean') {
      goal.completed = req.body.completed;
      goal.completedAt = req.body.completed ? new Date() : null;
    }

    await doc.save();
    return res.json({
      goal,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/months/:year/:month/goals/:goalId
router.delete('/months/:year/:month/goals/:goalId', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    const { goalId } = req.params;

    if (!year || !month || !isValidObjectId(goalId)) {
      return res.status(400).json({ error: 'Invalid goal reference.' });
    }

    const doc = await MonthData.findOne({ userId: req.user._id, year, month });
    const goal = doc?.goals.id(goalId);
    if (!doc || !goal) {
      return res.status(404).json({ error: 'Goal not found.' });
    }

    goal.deleteOne();
    await doc.save();

    return res.json({
      deletedId: goalId,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// POST /api/months/:year/:month/entries
router.post('/months/:year/:month/entries', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    if (!year || !month) {
      return res.status(400).json({ error: 'Invalid year or month.' });
    }

    const title = cleanString(req.body?.title, 140);
    const content = cleanString(req.body?.content, 8000);
    if (!title) {
      return res.status(400).json({ error: 'Please give this journal entry a title.' });
    }
    if (!content) {
      return res.status(400).json({ error: 'Please write a few words before saving.' });
    }

    const rawMood = cleanString(req.body?.mood, 20) || 'peaceful';
    const mood = VALID_MOODS.has(rawMood) && rawMood !== '' ? rawMood : 'peaceful';
    const date = validateDateString(req.body?.date, year, month);
    const tags = sanitizeStringArray(req.body?.tags, 6, 28);

    const doc = await getOrCreateMonthDoc(req.user._id, year, month);
    if (doc.journalEntries.length >= 200) {
      return res.status(400).json({ error: 'Maximum entries reached for this month.' });
    }

    doc.journalEntries.push({ title, date, mood, content, tags });
    await doc.save();

    const created = doc.journalEntries[doc.journalEntries.length - 1];
    return res.status(201).json({
      entry: created,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/months/:year/:month/entries/:entryId
router.patch('/months/:year/:month/entries/:entryId', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    const { entryId } = req.params;

    if (!year || !month || !isValidObjectId(entryId)) {
      return res.status(400).json({ error: 'Invalid entry reference.' });
    }

    const doc = await MonthData.findOne({ userId: req.user._id, year, month });
    const entry = doc?.journalEntries.id(entryId);
    if (!doc || !entry) {
      return res.status(404).json({ error: 'Journal entry not found.' });
    }

    if ('title' in req.body) {
      const title = cleanString(req.body.title, 140);
      if (!title) {
        return res.status(400).json({ error: 'Entry title cannot be empty.' });
      }
      entry.title = title;
    }

    if ('content' in req.body) {
      const content = cleanString(req.body.content, 8000);
      if (!content) {
        return res.status(400).json({ error: 'Entry text cannot be empty.' });
      }
      entry.content = content;
    }

    if ('mood' in req.body) {
      const mood = cleanString(req.body.mood, 20);
      if (VALID_MOODS.has(mood) && mood !== '') {
        entry.mood = mood;
      }
    }

    if ('date' in req.body) {
      entry.date = validateDateString(req.body.date, year, month);
    }

    if ('tags' in req.body) {
      entry.tags = sanitizeStringArray(req.body.tags, 6, 28);
    }

    await doc.save();
    return res.json({
      entry,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

// DELETE /api/months/:year/:month/entries/:entryId
router.delete('/months/:year/:month/entries/:entryId', async (req, res, next) => {
  try {
    const year = parseYearParam(req.params.year);
    const month = parseMonthParam(req.params.month);
    const { entryId } = req.params;

    if (!year || !month || !isValidObjectId(entryId)) {
      return res.status(400).json({ error: 'Invalid entry reference.' });
    }

    const doc = await MonthData.findOne({ userId: req.user._id, year, month });
    const entry = doc?.journalEntries.id(entryId);
    if (!doc || !entry) {
      return res.status(404).json({ error: 'Journal entry not found.' });
    }

    entry.deleteOne();
    await doc.save();

    return res.json({
      deletedId: entryId,
      summary: doc.toSummaryJSON(),
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
