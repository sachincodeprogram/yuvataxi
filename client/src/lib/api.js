// Works whether the env var is set with or without the /api suffix.
const rawBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const BASE_URL = rawBase.endsWith('/api') ? rawBase : `${rawBase}/api`;

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

export function estimateFare(payload) {
  return request('/fare/estimate', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function createBooking(payload) {
  return request('/bookings', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getBooking(id) {
  return request(`/bookings/${id}`);
}

export function getPublicRoutes() {
  return request('/public/routes');
}

export function getRouteBySlug(slug) {
  return request(`/public/routes/${slug}`);
}
