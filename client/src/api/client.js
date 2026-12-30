const API_BASE = '/api';

async function request(path, options = {}) {
  const { body, headers, ...rest } = options;
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: {
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    ...rest,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    const error = new Error(
      data?.error || 'Something went wrong. Please try again.'
    );
    error.status = response.status;
    error.errors = data?.errors || {};
    throw error;
  }

  return data;
}

export const api = {
  // Auth
  me: () => request('/auth/me'),
  register: (payload) => request('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  logout: () => request('/auth/logout', { method: 'POST' }),

  // Year Dashboard
  getYearSummary: (year) => request(`/year/${year}/summary`),

  // Month Details
  getMonth: (year, month) => request(`/months/${year}/${month}`),
  updateMonth: (year, month, payload) =>
    request(`/months/${year}/${month}`, { method: 'PUT', body: payload }),

  // Goals
  addGoal: (year, month, payload) =>
    request(`/months/${year}/${month}/goals`, { method: 'POST', body: payload }),
  updateGoal: (year, month, goalId, payload) =>
    request(`/months/${year}/${month}/goals/${goalId}`, {
      method: 'PATCH',
      body: payload,
    }),
  deleteGoal: (year, month, goalId) =>
    request(`/months/${year}/${month}/goals/${goalId}`, { method: 'DELETE' }),

  // Journal Entries
  addEntry: (year, month, payload) =>
    request(`/months/${year}/${month}/entries`, { method: 'POST', body: payload }),
  updateEntry: (year, month, entryId, payload) =>
    request(`/months/${year}/${month}/entries/${entryId}`, {
      method: 'PATCH',
      body: payload,
    }),
  deleteEntry: (year, month, entryId) =>
    request(`/months/${year}/${month}/entries/${entryId}`, { method: 'DELETE' }),
};
