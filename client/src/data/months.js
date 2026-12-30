export const MONTHS = [
  {
    number: 1,
    name: 'January',
    short: 'Jan',
    season: 'Winter',
    tagline: 'Quiet beginnings & fresh pages',
    prompt: 'What soft intentions would you like to plant for the year ahead?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/45 to-[#F4C9D4]/25',
  },
  {
    number: 2,
    name: 'February',
    short: 'Feb',
    season: 'Winter',
    tagline: 'Tenderness, love & little warmth',
    prompt: 'How did you show kindness to yourself and those you cherish this month?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/55 to-[#F4C9D4]/32',
  },
  {
    number: 3,
    name: 'March',
    short: 'Mar',
    season: 'Spring',
    tagline: 'First blossoms & gentle momentum',
    prompt: 'What feels ready to bloom in your life as the days grow lighter?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/45 to-[#F4C9D4]/28',
  },
  {
    number: 4,
    name: 'April',
    short: 'Apr',
    season: 'Spring',
    tagline: 'Soft showers & renewed clarity',
    prompt: 'What are you gently letting go of to make space for something brighter?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/40 to-[#F4C9D4]/25',
  },
  {
    number: 5,
    name: 'May',
    short: 'May',
    season: 'Spring',
    tagline: 'Full bloom & sunlit wonder',
    prompt: 'Which ordinary moments made your heart feel unexpectedly full?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/58 to-[#F4C9D4]/35',
  },
  {
    number: 6,
    name: 'June',
    short: 'Jun',
    season: 'Summer',
    tagline: 'Golden afternoons & open skies',
    prompt: 'Midway through the year, what has surprised you most about your own growth?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/45 to-[#F4C9D4]/24',
  },
  {
    number: 7,
    name: 'July',
    short: 'Jul',
    season: 'Summer',
    tagline: 'Wildflowers, laughter & light',
    prompt: 'What brought you effortless joy or a sense of freedom this month?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/50 to-[#F4C9D4]/30',
  },
  {
    number: 8,
    name: 'August',
    short: 'Aug',
    season: 'Summer',
    tagline: 'Warm evenings & quiet dreams',
    prompt: 'Under late-summer skies, what dreams feel closest to your heart?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/45 to-[#F4C9D4]/28',
  },
  {
    number: 9,
    name: 'September',
    short: 'Sep',
    season: 'Autumn',
    tagline: 'Cozy rituals & turning leaves',
    prompt: 'Which daily rituals ground you and bring calm into your evenings?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/42 to-[#F4C9D4]/26',
  },
  {
    number: 10,
    name: 'October',
    short: 'Oct',
    season: 'Autumn',
    tagline: 'Amber glow & velvet stories',
    prompt: 'What lessons from earlier chapters are you carrying forward with grace?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/52 to-[#F4C9D4]/32',
  },
  {
    number: 11,
    name: 'November',
    short: 'Nov',
    season: 'Autumn',
    tagline: 'Gratitude notes & warm tea',
    prompt: 'Write down the people, memories, and quiet blessings you are grateful for.',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/48 to-[#F4C9D4]/26',
  },
  {
    number: 12,
    name: 'December',
    short: 'Dec',
    season: 'Winter',
    tagline: 'Candlelight & year-end wonder',
    prompt: 'Looking back across all twelve chapters, what are you proudest of this year?',
    accentTint: 'from-[#FFFCFA] via-[#FBE5EA]/55 to-[#F4C9D4]/34',
  },
];

export const GOAL_CATEGORIES = [
  'Personal',
  'Wellness',
  'Creative',
  'Career',
  'Love & Joy',
  'Mindfulness',
];

export const MOODS = [
  { value: 'radiant', label: 'Radiant', symbol: '✦', tone: 'bg-[#F4C9D4]/55 text-[#651D32] border-[#B77A8C]/50' },
  { value: 'peaceful', label: 'Peaceful', symbol: '♡', tone: 'bg-[#FBE5EA]/85 text-[#842D49] border-[#F4C9D4]' },
  { value: 'hopeful', label: 'Hopeful', symbol: '✿', tone: 'bg-[#FFF0F3] text-[#651D32] border-[#F4C9D4]' },
  { value: 'tender', label: 'Tender', symbol: '❦', tone: 'bg-[#FBE5EA]/70 text-[#842D49] border-[#B77A8C]/40' },
  { value: 'reflective', label: 'Reflective', symbol: '☾', tone: 'bg-[#F7ECEF] text-[#39232B] border-[#B77A8C]/45' },
  { value: 'weary', label: 'Softly tired', symbol: '☁', tone: 'bg-[#F4ECEE] text-[#6B4A55] border-[#B77A8C]/35' },
];

export function getMonthMeta(monthNumber) {
  return MONTHS.find((m) => m.number === Number(monthNumber)) || MONTHS[0];
}

export function getMoodMeta(value) {
  return MOODS.find((m) => m.value === value) || null;
}
