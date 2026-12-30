import mongoose from 'mongoose';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export const VALID_GOAL_CATEGORIES = new Set([
  'Personal',
  'Wellness',
  'Creative',
  'Career',
  'Love & Joy',
  'Mindfulness',
]);

export const VALID_MOODS = new Set([
  '',
  'radiant',
  'peaceful',
  'hopeful',
  'tender',
  'reflective',
  'weary',
]);

export function cleanString(value, maxLen = 500) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function isValidObjectId(id) {
  return typeof id === 'string' && mongoose.Types.ObjectId.isValid(id);
}

export function validateRegisterInput(body) {
  const errors = {};
  const name = cleanString(body?.name, 81);
  const email = cleanString(body?.email, 181).toLowerCase();
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!name) {
    errors.name = 'Please share the name you would like your diary to greet.';
  } else if (name.length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_RE.test(email) || email.length > 180) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Please create a password to keep your diary private.';
  } else if (password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  } else if (password.length > 128) {
    errors.password = 'Password must be 128 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { name, email, password },
  };
}

export function validateLoginInput(body) {
  const errors = {};
  const email = cleanString(body?.email, 181).toLowerCase();
  const password = typeof body?.password === 'string' ? body.password : '';

  if (!email || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Please enter your password.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: { email, password },
  };
}

export function parseYearParam(rawYear) {
  const year = Number(rawYear);
  if (!Number.isInteger(year) || year < 2000 || year > 2100) {
    return null;
  }
  return year;
}

export function parseMonthParam(rawMonth) {
  const month = Number(rawMonth);
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    return null;
  }
  return month;
}

export function sanitizeStringArray(arr, maxItems = 12, maxLen = 220) {
  if (!Array.isArray(arr)) return [];
  return arr
    .filter((item) => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean)
    .slice(0, maxItems);
}

export function validateDateString(value, fallbackYear, fallbackMonth) {
  if (typeof value === 'string' && DATE_RE.test(value.trim())) {
    return value.trim();
  }
  const mm = String(fallbackMonth).padStart(2, '0');
  const today = new Date();
  const dd =
    today.getFullYear() === fallbackYear && today.getMonth() + 1 === fallbackMonth
      ? String(today.getDate()).padStart(2, '0')
      : '01';
  return `${fallbackYear}-${mm}-${dd}`;
}
