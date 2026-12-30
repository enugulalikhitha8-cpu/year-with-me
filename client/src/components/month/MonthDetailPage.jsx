import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  Check,
  Feather,
  Sparkles,
  Heart,
  Pencil,
  Save,
  X,
} from 'lucide-react';
import { api } from '../../api/client.js';
import { MOODS, getMonthMeta, getMoodMeta } from '../../data/months.js';
import { Navbar } from '../common/Navbar.jsx';
import { Footer } from '../common/Footer.jsx';
import { Toast } from '../common/Toast.jsx';
import {
  DiaryLoader,
  FloralDivider,
  StarSparkle,
  TinyHeart,
} from '../common/Decorations.jsx';
import { MonthIllustration } from '../common/MonthIllustrations.jsx';

export function MonthDetailPage() {
  const { year: rawYear, month: rawMonth } = useParams();
  const navigate = useNavigate();

  const year = Number(rawYear);
  const month = Number(rawMonth);
  const isValidRoute =
    Number.isInteger(year) &&
    year >= 2000 &&
    year <= 2100 &&
    Number.isInteger(month) &&
    month >= 1 &&
    month <= 12;

  const meta = getMonthMeta(isValidRoute ? month : 1);

  const [activeTab, setActiveTab] = useState('goals');
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Month data state
  const [goals, setGoals] = useState([]);
  const [entries, setEntries] = useState([]);
  const [summary, setSummary] = useState({
    totalGoals: 0,
    completedGoals: 0,
    completionPercentage: 0,
  });
  const [themeWord, setThemeWord] = useState('');
  const [moodSummary, setMoodSummary] = useState('');
  const [reflection, setReflection] = useState('');
  const [gratitude, setGratitude] = useState([]);
  const [highlights, setHighlights] = useState([]);

  // Goal creation form
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [addingGoal, setAddingGoal] = useState(false);

  // Entry creation / editing form
  const todayISO = `${year}-${String(month).padStart(2, '0')}-${String(
    new Date().getFullYear() === year && new Date().getMonth() + 1 === month
      ? new Date().getDate()
      : 1
  ).padStart(2, '0')}`;

  const [entryFormOpen, setEntryFormOpen] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState(null);
  const [entryTitle, setEntryTitle] = useState('');
  const [entryDate, setEntryDate] = useState(todayISO);
  const [entryMood, setEntryMood] = useState('peaceful');
  const [entryContent, setEntryContent] = useState('');
  const [entryTags, setEntryTags] = useState('');
  const [savingEntry, setSavingEntry] = useState(false);

  // Reflection helpers
  const [newGratitude, setNewGratitude] = useState('');
  const [newHighlight, setNewHighlight] = useState('');
  const [savingReflection, setSavingReflection] = useState(false);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3400);
  }, []);

  const loadMonth = useCallback(async () => {
    if (!isValidRoute) return;
    setLoading(true);
    try {
      const data = await api.getMonth(year, month);
      setGoals(data.goals || []);
      setEntries(data.journalEntries || []);
      setSummary(data.summary || { totalGoals: 0, completedGoals: 0, completionPercentage: 0 });
      setThemeWord(data.themeWord || '');
      setMoodSummary(data.moodSummary || '');
      setReflection(data.reflection || '');
      setGratitude(data.gratitude || []);
      setHighlights(data.highlights || []);
    } catch (err) {
      showToast(err.message || 'Could not open this month.', 'error');
    } finally {
      setLoading(false);
    }
  }, [year, month, isValidRoute, showToast]);

  useEffect(() => {
    if (!isValidRoute) {
      navigate('/dashboard', { replace: true });
      return;
    }
    setEntryDate(todayISO);
    setEntryFormOpen(false);
    setEditingEntryId(null);
    loadMonth();
  }, [year, month, isValidRoute, navigate, loadMonth, todayISO]);

  // Previous / Next month links
  const prevTarget =
    month === 1 ? { year: year - 1, month: 12 } : { year, month: month - 1 };
  const nextTarget =
    month === 12 ? { year: year + 1, month: 1 } : { year, month: month + 1 };

  // Goals Handlers
  const handleAddGoal = async (e) => {
    e.preventDefault();
    const trimmed = newGoalTitle.trim();
    if (!trimmed) return;
    setAddingGoal(true);
    try {
      const data = await api.addGoal(year, month, {
        title: trimmed,
      });
      setGoals((prev) => [...prev, data.goal]);
      setSummary(data.summary);
      setNewGoalTitle('');
      showToast('Added a new intention to your chapter ♡');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setAddingGoal(false);
    }
  };

  const handleToggleGoal = async (goal) => {
    try {
      const data = await api.updateGoal(year, month, goal._id, {
        completed: !goal.completed,
      });
      setGoals((prev) => prev.map((g) => (g._id === goal._id ? data.goal : g)));
      setSummary(data.summary);
      if (data.goal.completed) {
        showToast('A little victory saved! So proud of you ✦');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteGoal = async (goalId) => {
    try {
      const data = await api.deleteGoal(year, month, goalId);
      setGoals((prev) => prev.filter((g) => g._id !== goalId));
      setSummary(data.summary);
      showToast('Goal gently removed.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Journal Entry Handlers
  const resetEntryForm = () => {
    setEditingEntryId(null);
    setEntryTitle('');
    setEntryDate(todayISO);
    setEntryMood('peaceful');
    setEntryContent('');
    setEntryTags('');
    setEntryFormOpen(false);
  };

  const startEditEntry = (entry) => {
    setEditingEntryId(entry._id);
    setEntryTitle(entry.title);
    setEntryDate(entry.date);
    setEntryMood(entry.mood || 'peaceful');
    setEntryContent(entry.content);
    setEntryTags((entry.tags || []).join(', '));
    setEntryFormOpen(true);
    setActiveTab('journal');
  };

  const handleSaveEntry = async (e) => {
    e.preventDefault();
    if (!entryTitle.trim() || !entryContent.trim()) {
      showToast('Please add both a title and a few words for your diary entry.', 'error');
      return;
    }

    setSavingEntry(true);
    const parsedTags = entryTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
      .slice(0, 6);

    const payload = {
      title: entryTitle.trim(),
      date: entryDate,
      mood: entryMood,
      content: entryContent.trim(),
      tags: parsedTags,
    };

    try {
      if (editingEntryId) {
        const data = await api.updateEntry(year, month, editingEntryId, payload);
        setEntries((prev) =>
          prev
            .map((item) => (item._id === editingEntryId ? data.entry : item))
            .sort((a, b) => b.date.localeCompare(a.date))
        );
        setSummary(data.summary);
        showToast('Your diary page has been updated.');
      } else {
        const data = await api.addEntry(year, month, payload);
        setEntries((prev) =>
          [data.entry, ...prev].sort((a, b) => b.date.localeCompare(a.date))
        );
        setSummary(data.summary);
        showToast('Memory tucked safely into your diary ♡');
      }
      resetEntryForm();
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingEntry(false);
    }
  };

  const handleDeleteEntry = async (entryId) => {
    try {
      const data = await api.deleteEntry(year, month, entryId);
      setEntries((prev) => prev.filter((item) => item._id !== entryId));
      setSummary(data.summary);
      showToast('Diary entry removed.');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  // Monthly Reflection & Keepsakes Handler
  const persistReflection = async (overrides = {}) => {
    setSavingReflection(true);
    try {
      const payload = {
        themeWord,
        moodSummary,
        reflection,
        gratitude,
        highlights,
        ...overrides,
      };
      const data = await api.updateMonth(year, month, payload);
      setSummary(data.summary);
      setThemeWord(data.themeWord);
      setMoodSummary(data.moodSummary);
      setReflection(data.reflection);
      setGratitude(data.gratitude);
      setHighlights(data.highlights);
      showToast('Saved to your monthly keepsake ♡');
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setSavingReflection(false);
    }
  };

  const handleAddGratitude = async (e) => {
    e.preventDefault();
    const val = newGratitude.trim();
    if (!val || gratitude.length >= 12) return;
    const next = [...gratitude, val];
    setGratitude(next);
    setNewGratitude('');
    await persistReflection({ gratitude: next });
  };

  const handleRemoveGratitude = async (idx) => {
    const next = gratitude.filter((_, i) => i !== idx);
    setGratitude(next);
    await persistReflection({ gratitude: next });
  };

  const handleAddHighlight = async (e) => {
    e.preventDefault();
    const val = newHighlight.trim();
    if (!val || highlights.length >= 12) return;
    const next = [...highlights, val];
    setHighlights(next);
    setNewHighlight('');
    await persistReflection({ highlights: next });
  };

  const handleRemoveHighlight = async (idx) => {
    const next = highlights.filter((_, i) => i !== idx);
    setHighlights(next);
    await persistReflection({ highlights: next });
  };

  return (
    <div className="min-h-[100dvh] flex flex-col relative overflow-x-clip">
      <img
        src="/images/floral-corner.jpg"
        alt=""
        aria-hidden="true"
        className="illustration-blend absolute top-0 left-0 w-44 sm:w-64 opacity-45 -z-0"
      />

      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-10 pb-14 relative z-10">
        {/* Top Navigation Breadcrumb + Prev/Next Month */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#842D49] hover:text-[#651D32] px-3 py-1.5 rounded-full hover:bg-[#FBE5EA]/80 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to {year}</span>
          </Link>

          <div className="flex items-center gap-2">
            <Link
              to={`/month/${prevTarget.year}/${prevTarget.month}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFFCFA] border border-[#F4C9D4] text-[#651D32] hover:bg-[#FBE5EA] transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{getMonthMeta(prevTarget.month).short}</span>
            </Link>
            <Link
              to={`/month/${nextTarget.year}/${nextTarget.month}`}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-[#FFFCFA] border border-[#F4C9D4] text-[#651D32] hover:bg-[#FBE5EA] transition-colors"
            >
              <span>{getMonthMeta(nextTarget.month).short}</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {loading ? (
          <DiaryLoader message={`Turning to ${meta.name}…`} />
        ) : (
          <>
            {/* Month Chapter Header Card */}
            <section className="scrapbook-card stitched-border p-6 sm:p-9 mb-8 bg-gradient-to-b from-[#FFFCFA] to-[#FBE5EA]/45 animate-fade-up">
              <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                <MonthIllustration month={month} className="w-24 h-24 sm:w-28 sm:h-28 shrink-0" />

                <div className="flex-1 text-center md:text-left min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B77A8C] mb-1">
                    Chapter {String(month).padStart(2, '0')} &middot; {meta.season} {year}
                  </p>
                  <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#651D32] leading-tight mb-1.5">
                    {meta.name}
                  </h1>
                  <p className="font-serif italic text-lg text-[#842D49] leading-relaxed max-w-xl">
                    {meta.prompt}
                  </p>
                </div>

                {/* Circular Progress Blossom */}
                <div className="flex flex-col items-center gap-1.5 shrink-0">
                  <div
                    className="w-22 h-22 rounded-full flex items-center justify-center shadow-sm"
                    style={{
                      background: `conic-gradient(#651D32 ${
                        summary.completionPercentage * 3.6
                      }deg, #FBE5EA 0deg)`,
                    }}
                  >
                    <div className="w-[70px] h-[70px] rounded-full bg-[#FFFCFA] flex flex-col items-center justify-center">
                      <span className="font-serif text-2xl font-semibold text-[#651D32] leading-none">
                        {summary.completionPercentage}%
                      </span>
                      <span className="text-[10px] text-[#B77A8C] mt-0.5">bloomed</span>
                    </div>
                  </div>
                  <p className="text-xs text-[#842D49]">
                    {summary.completedGoals} of {summary.totalGoals} goals
                  </p>
                </div>
              </div>
            </section>

            {/* Chapter Navigation Tabs */}
            <div
              role="tablist"
              aria-label="Month diary sections"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8"
            >
              {[
                { id: 'goals', label: 'Monthly Goals', icon: Sparkles, count: goals.length },
                { id: 'journal', label: 'Diary Entries', icon: Feather, count: entries.length },
                { id: 'reflections', label: 'Reflections & Gratitude', icon: Heart },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer min-h-[44px] border ${
                      active
                        ? 'bg-[#651D32] text-[#FFF8F5] border-[#651D32] shadow-md'
                        : 'bg-[#FFFCFA]/90 text-[#651D32] border-[#F4C9D4] hover:bg-[#FBE5EA]'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                    {typeof tab.count === 'number' && (
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${
                          active
                            ? 'bg-[#FFF8F5]/20 text-[#FFF8F5]'
                            : 'bg-[#FBE5EA] text-[#842D49]'
                        }`}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* TAB 1: MONTHLY GOALS */}
            {activeTab === 'goals' && (
              <section className="scrapbook-card p-6 sm:p-8 animate-fade-up" aria-label="Monthly goals">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-[#651D32]">
                      {meta.name} Intentions
                    </h2>
                    <p className="text-sm text-[#B77A8C]">
                      Write down the gentle promises you&rsquo;d love to keep this month.
                    </p>
                  </div>
                </div>

                {/* Add Goal Form */}
                <form
                  onSubmit={handleAddGoal}
                  className="mb-7 pb-6 border-b border-[#F4C9D4]/70"
                >
                  <label
                    htmlFor="new-goal-title"
                    className="block text-sm font-medium text-[#39232B] mb-2"
                  >
                    What goal would you like to add?
                  </label>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <input
                      id="new-goal-title"
                      type="text"
                      value={newGoalTitle}
                      onChange={(e) => setNewGoalTitle(e.target.value)}
                      placeholder="Write your goal here, e.g. Read two cozy novels…"
                      maxLength={160}
                      className="diary-input flex-1 min-w-0 min-h-[54px] px-5 py-3 text-base"
                    />
                    <button
                      type="submit"
                      disabled={addingGoal || !newGoalTitle.trim()}
                      className="btn-burgundy shrink-0 px-7 min-h-[54px]"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add Goal</span>
                    </button>
                  </div>
                </form>

                {goals.length === 0 ? (
                  <div className="text-center py-12 px-4">
                    <StarSparkle className="w-7 h-7 mx-auto mb-3 opacity-65" color="#B77A8C" />
                    <p className="font-serif italic text-xl text-[#842D49] mb-1">
                      No goals planted yet for {meta.name}.
                    </p>
                    <p className="text-sm text-[#B77A8C]">
                      Start with just one gentle promise to yourself above.
                    </p>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {goals.map((goal) => (
                      <li
                        key={goal._id}
                        className={`flex items-center gap-3.5 p-4 rounded-2xl border transition-all ${
                          goal.completed
                            ? 'bg-[#FBE5EA]/55 border-[#F4C9D4]'
                            : 'bg-[#FFFCFA] border-[#F4C9D4]/85 hover:border-[#B77A8C]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleToggleGoal(goal)}
                          aria-pressed={goal.completed}
                          aria-label={
                            goal.completed
                              ? `Mark "${goal.title}" as incomplete`
                              : `Mark "${goal.title}" as completed`
                          }
                          className={`w-7 h-7 rounded-full flex items-center justify-center border-2 shrink-0 transition-all cursor-pointer ${
                            goal.completed
                              ? 'bg-[#651D32] border-[#651D32] text-[#FFF8F5]'
                              : 'border-[#B77A8C] bg-[#FFFCFA] hover:border-[#651D32]'
                          }`}
                        >
                          {goal.completed && <Check className="w-4 h-4 stroke-[2.6]" />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <p
                            className={`text-[0.98rem] leading-snug break-words ${
                              goal.completed
                                ? 'line-through text-[#842D49]/75'
                                : 'text-[#39232B]'
                            }`}
                          >
                            {goal.title}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteGoal(goal._id)}
                          aria-label={`Delete goal "${goal.title}"`}
                          className="p-2 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* TAB 2: JOURNAL ENTRIES */}
            {activeTab === 'journal' && (
              <section className="space-y-6 animate-fade-up" aria-label="Diary entries">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-3xl font-semibold text-[#651D32]">
                      {meta.name} Diary Pages
                    </h2>
                    <p className="text-sm text-[#B77A8C]">
                      A quiet place for your emotions, stories, and little moments.
                    </p>
                  </div>
                  {!entryFormOpen && (
                    <button
                      type="button"
                      onClick={() => setEntryFormOpen(true)}
                      className="btn-burgundy px-6"
                    >
                      <Feather className="w-4 h-4" aria-hidden="true" />
                      <span>Write New Page</span>
                    </button>
                  )}
                </div>

                {entryFormOpen && (
                  <form
                    onSubmit={handleSaveEntry}
                    className="scrapbook-card p-6 sm:p-8 border-[#B77A8C]/60"
                  >
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <h3 className="font-serif text-2xl font-semibold text-[#651D32]">
                        {editingEntryId ? 'Edit Diary Entry' : 'Dear Diary…'}
                      </h3>
                      <button
                        type="button"
                        onClick={resetEntryForm}
                        aria-label="Close entry form"
                        className="p-2 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      <div className="sm:col-span-2">
                        <label htmlFor="entry-title" className="block text-sm font-medium text-[#39232B] mb-1">
                          Title
                        </label>
                        <input
                          id="entry-title"
                          type="text"
                          required
                          maxLength={140}
                          value={entryTitle}
                          onChange={(e) => setEntryTitle(e.target.value)}
                          placeholder="A rainy Sunday & warm tea…"
                          className="diary-input"
                        />
                      </div>
                      <div>
                        <label htmlFor="entry-date" className="block text-sm font-medium text-[#39232B] mb-1">
                          Date
                        </label>
                        <input
                          id="entry-date"
                          type="date"
                          required
                          value={entryDate}
                          onChange={(e) => setEntryDate(e.target.value)}
                          className="diary-input"
                        />
                      </div>
                    </div>

                    {/* Mood Choice Pills */}
                    <fieldset className="mb-4">
                      <legend className="block text-sm font-medium text-[#39232B] mb-2">
                        How are you feeling?
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {MOODS.map((m) => (
                          <button
                            key={m.value}
                            type="button"
                            onClick={() => setEntryMood(m.value)}
                            aria-pressed={entryMood === m.value}
                            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                              entryMood === m.value
                                ? 'bg-[#651D32] text-[#FFF8F5] border-[#651D32] shadow-sm'
                                : 'bg-[#FFFCFA] text-[#842D49] border-[#F4C9D4] hover:bg-[#FBE5EA]'
                            }`}
                          >
                            <span aria-hidden="true">{m.symbol}</span>
                            <span>{m.label}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <div className="mb-4">
                      <label htmlFor="entry-content" className="block text-sm font-medium text-[#39232B] mb-1">
                        Your thoughts
                      </label>
                      <textarea
                        id="entry-content"
                        rows={7}
                        required
                        maxLength={8000}
                        value={entryContent}
                        onChange={(e) => setEntryContent(e.target.value)}
                        placeholder="Pour your heart onto the page…"
                        className="diary-input diary-paper pl-10 pr-5 py-2 min-h-[210px] resize-y"
                      />
                    </div>

                    <div className="mb-5">
                      <label htmlFor="entry-tags" className="block text-sm font-medium text-[#39232B] mb-1">
                        Little tags <span className="text-[#B77A8C] font-normal">(optional, comma separated)</span>
                      </label>
                      <input
                        id="entry-tags"
                        type="text"
                        value={entryTags}
                        onChange={(e) => setEntryTags(e.target.value)}
                        placeholder="self-care, travel, quiet evening"
                        className="diary-input"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3">
                      <button type="button" onClick={resetEntryForm} className="btn-blush px-6">
                        Cancel
                      </button>
                      <button type="submit" disabled={savingEntry} className="btn-burgundy px-7">
                        <Save className="w-4 h-4" aria-hidden="true" />
                        <span>{savingEntry ? 'Saving…' : 'Save Page'}</span>
                      </button>
                    </div>
                  </form>
                )}

                {entries.length === 0 && !entryFormOpen ? (
                  <div className="scrapbook-card p-12 text-center">
                    <TinyHeart className="w-7 h-7 mx-auto mb-3 opacity-60" color="#B77A8C" />
                    <p className="font-serif italic text-2xl text-[#842D49] mb-2">
                      Your {meta.name} pages are waiting for their first story.
                    </p>
                    <p className="text-sm text-[#B77A8C] mb-6">
                      Capture a feeling, a memory, or a small moment you never want to forget.
                    </p>
                    <button
                      type="button"
                      onClick={() => setEntryFormOpen(true)}
                      className="btn-burgundy"
                    >
                      <Feather className="w-4 h-4" aria-hidden="true" />
                      <span>Write your first page</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {entries.map((entry) => {
                      const mood = getMoodMeta(entry.mood);
                      return (
                        <article key={entry._id} className="scrapbook-card p-6 sm:p-7">
                          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                <time
                                  dateTime={entry.date}
                                  className="text-xs font-medium uppercase tracking-[0.12em] text-[#B77A8C]"
                                >
                                  {entry.date}
                                </time>
                                {mood && (
                                  <span
                                    className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${mood.tone}`}
                                  >
                                    <span aria-hidden="true">{mood.symbol}</span>
                                    {mood.label}
                                  </span>
                                )}
                              </div>
                              <h3 className="font-serif text-2xl font-semibold text-[#651D32]">
                                {entry.title}
                              </h3>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => startEditEntry(entry)}
                                aria-label={`Edit entry "${entry.title}"`}
                                className="p-2 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteEntry(entry._id)}
                                aria-label={`Delete entry "${entry.title}"`}
                                className="p-2 rounded-full text-[#B77A8C] hover:text-[#651D32] hover:bg-[#FBE5EA] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          <p className="text-[0.98rem] leading-relaxed text-[#39232B]/90 whitespace-pre-wrap break-words">
                            {entry.content}
                          </p>

                          {entry.tags?.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {entry.tags.map((tag, i) => (
                                <span
                                  key={`${tag}-${i}`}
                                  className="text-xs px-2.5 py-0.5 rounded-full bg-[#FBE5EA]/70 text-[#842D49]"
                                >
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* TAB 3: REFLECTIONS & GRATITUDE */}
            {activeTab === 'reflections' && (
              <section className="space-y-6 animate-fade-up" aria-label="Monthly reflections and gratitude">
                {/* Word of the Month & Overall Mood */}
                <div className="scrapbook-card p-6 sm:p-8">
                  <h2 className="font-serif text-3xl font-semibold text-[#651D32] mb-1">
                    Monthly Keepsake Notes
                  </h2>
                  <p className="text-sm text-[#B77A8C] mb-6">
                    Sum up the feeling and beauty of {meta.name} in your own words.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-5 mb-5">
                    <div>
                      <label htmlFor="theme-word" className="block text-sm font-medium text-[#39232B] mb-1.5">
                        Word or Intention of the Month
                      </label>
                      <input
                        id="theme-word"
                        type="text"
                        maxLength={50}
                        value={themeWord}
                        onChange={(e) => setThemeWord(e.target.value)}
                        placeholder="e.g. Softness, Courage, Bloom…"
                        className="diary-input font-serif italic text-lg"
                      />
                    </div>

                    <div>
                      <label htmlFor="month-mood" className="block text-sm font-medium text-[#39232B] mb-1.5">
                        Overall Mood of {meta.name}
                      </label>
                      <select
                        id="month-mood"
                        value={moodSummary}
                        onChange={(e) => setMoodSummary(e.target.value)}
                        className="diary-input"
                      >
                        <option value="">Choose a gentle mood…</option>
                        {MOODS.map((m) => (
                          <option key={m.value} value={m.value}>
                            {m.symbol} {m.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mb-5">
                    <label htmlFor="month-reflection" className="block text-sm font-medium text-[#39232B] mb-1.5">
                      Letter / Reflection for {meta.name}
                    </label>
                    <textarea
                      id="month-reflection"
                      rows={5}
                      maxLength={5000}
                      value={reflection}
                      onChange={(e) => setReflection(e.target.value)}
                      placeholder={meta.prompt}
                      className="diary-input diary-paper pl-10 pr-5 py-2 min-h-[160px] resize-y"
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => persistReflection()}
                      disabled={savingReflection}
                      className="btn-burgundy px-7"
                    >
                      <Save className="w-4 h-4" aria-hidden="true" />
                      <span>{savingReflection ? 'Saving…' : 'Save Reflection'}</span>
                    </button>
                  </div>
                </div>

                {/* Gratitude & Proud Moments Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Gratitude Notes */}
                  <div className="scrapbook-card p-6">
                    <h3 className="font-serif text-2xl font-semibold text-[#651D32] mb-1">
                      Things I&rsquo;m Grateful For ♡
                    </h3>
                    <p className="text-xs text-[#B77A8C] mb-4">
                      Keep up to 12 tiny blessings from {meta.name}.
                    </p>
                    <form onSubmit={handleAddGratitude} className="flex gap-2 mb-4">
                      <label htmlFor="add-gratitude" className="visually-hidden">
                        Add gratitude note
                      </label>
                      <input
                        id="add-gratitude"
                        type="text"
                        maxLength={220}
                        value={newGratitude}
                        onChange={(e) => setNewGratitude(e.target.value)}
                        placeholder="Warm morning sunlight…"
                        className="diary-input flex-1 min-w-0"
                      />
                      <button
                        type="submit"
                        disabled={!newGratitude.trim() || gratitude.length >= 12}
                        className="btn-burgundy px-4 shrink-0"
                        aria-label="Add gratitude note"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </form>
                    <ul className="space-y-2">
                      {gratitude.length === 0 ? (
                        <li className="text-sm italic font-serif text-[#B77A8C] py-2">
                          Nothing added yet—notice something sweet today.
                        </li>
                      ) : (
                        gratitude.map((item, idx) => (
                          <li
                            key={`${item}-${idx}`}
                            className="flex items-start justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FBE5EA]/55 text-sm text-[#39232B]"
                          >
                            <span className="leading-snug">♡ {item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveGratitude(idx)}
                              aria-label="Remove gratitude note"
                              className="text-[#B77A8C] hover:text-[#651D32] cursor-pointer shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))
                      )}
                    </ul>
                  </div>

                  {/* Proud Moments / Achievements */}
                  <div className="scrapbook-card p-6">
                    <h3 className="font-serif text-2xl font-semibold text-[#651D32] mb-1">
                      Proud Moments ✦
                    </h3>
                    <p className="text-xs text-[#B77A8C] mb-4">
                      Celebrate every big milestone and quiet win.
                    </p>
                    <form onSubmit={handleAddHighlight} className="flex gap-2 mb-4">
                      <label htmlFor="add-highlight" className="visually-hidden">
                        Add proud moment
                      </label>
                      <input
                        id="add-highlight"
                        type="text"
                        maxLength={220}
                        value={newHighlight}
                        onChange={(e) => setNewHighlight(e.target.value)}
                        placeholder="Chose rest without guilt…"
                        className="diary-input flex-1 min-w-0"
                      />
                      <button
                        type="submit"
                        disabled={!newHighlight.trim() || highlights.length >= 12}
                        className="btn-burgundy px-4 shrink-0"
                        aria-label="Add proud moment"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </form>
                    <ul className="space-y-2">
                      {highlights.length === 0 ? (
                        <li className="text-sm italic font-serif text-[#B77A8C] py-2">
                          Write down something that made you proud.
                        </li>
                      ) : (
                        highlights.map((item, idx) => (
                          <li
                            key={`${item}-${idx}`}
                            className="flex items-start justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF0F3] border border-[#F4C9D4]/70 text-sm text-[#39232B]"
                          >
                            <span className="leading-snug">✦ {item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveHighlight(idx)}
                              aria-label="Remove proud moment"
                              className="text-[#B77A8C] hover:text-[#651D32] cursor-pointer shrink-0"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </li>
                        ))
                      )}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            <FloralDivider compact className="mt-12" />
          </>
        )}
      </main>

      <Footer />
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
