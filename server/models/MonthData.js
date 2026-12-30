import mongoose from 'mongoose';

const goalSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 160,
    },
    category: {
      type: String,
      enum: ['Personal', 'Wellness', 'Creative', 'Career', 'Love & Joy', 'Mindfulness'],
      default: 'Personal',
    },
    completed: {
      type: Boolean,
      default: false,
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

const journalEntrySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 140,
    },
    date: {
      type: String,
      required: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    mood: {
      type: String,
      enum: ['radiant', 'peaceful', 'hopeful', 'tender', 'reflective', 'weary'],
      default: 'peaceful',
    },
    content: {
      type: String,
      required: true,
      trim: true,
      maxlength: 8000,
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 6 && arr.every((t) => t.length <= 28),
        message: 'Up to 6 short tags are allowed.',
      },
    },
  },
  { timestamps: true }
);

const monthDataSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    year: {
      type: Number,
      required: true,
      min: 2000,
      max: 2100,
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    themeWord: {
      type: String,
      trim: true,
      maxlength: 50,
      default: '',
    },
    moodSummary: {
      type: String,
      enum: ['', 'radiant', 'peaceful', 'hopeful', 'tender', 'reflective', 'weary'],
      default: '',
    },
    reflection: {
      type: String,
      trim: true,
      maxlength: 5000,
      default: '',
    },
    gratitude: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 12 && arr.every((g) => g.length <= 220),
        message: 'Up to 12 gratitude notes are allowed.',
      },
    },
    highlights: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => arr.length <= 12 && arr.every((h) => h.length <= 220),
        message: 'Up to 12 proud moments are allowed.',
      },
    },
    goals: {
      type: [goalSchema],
      default: [],
    },
    journalEntries: {
      type: [journalEntrySchema],
      default: [],
    },
  },
  { timestamps: true }
);

// Guarantee one document per (userId, year, month)
monthDataSchema.index({ userId: 1, year: 1, month: 1 }, { unique: true });

monthDataSchema.methods.toSummaryJSON = function toSummaryJSON() {
  const totalGoals = this.goals.length;
  const completedGoals = this.goals.filter((g) => g.completed).length;
  const completionPercentage =
    totalGoals === 0 ? 0 : Math.round((completedGoals / totalGoals) * 100);

  return {
    year: this.year,
    month: this.month,
    totalGoals,
    completedGoals,
    completionPercentage,
    entryCount: this.journalEntries.length,
    themeWord: this.themeWord,
    moodSummary: this.moodSummary,
    hasReflection: Boolean(
      this.reflection || this.gratitude.length || this.highlights.length
    ),
  };
};

export const MonthData = mongoose.model('MonthData', monthDataSchema);
