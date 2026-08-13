// Works whether the env var is set with or without the /api suffix.
const rawBase = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api').replace(/\/+$/, '');
const BASE_URL = rawBase.endsWith('/api') ? rawBase : `${rawBase}/api`;

async function request(path, { token, headers, ...options } = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(data.message || 'Something went wrong. Please try again.');
    error.status = res.status;
    throw error;
  }

  return data;
}

export function login(email, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function fetchMe(token) {
  return request('/auth/me', { token });
}

export function fetchBookings(token, status) {
  const qs = status ? `?status=${encodeURIComponent(status)}` : '';
  return request(`/bookings${qs}`, { token });
}

export function updateBookingStatus(token, id, status) {
  return request(`/bookings/${id}/status`, {
    method: 'PATCH',
    token,
    body: JSON.stringify({ status }),
  });
}

export function fetchVehicleRates(token) {
  return request('/vehicle-rates', { token });
}

export function updateVehicleRate(token, id, payload) {
  return request(`/vehicle-rates/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(payload),
  });
}

export function fetchRoutes(token) {
  return request('/routes', { token });
}

export function createRoute(token, payload) {
  return request('/routes', {
    method: 'POST',
    token,
    body: JSON.stringify(payload),
  });
}

export function updateRoute(token, id, payload) {
  return request(`/routes/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(payload),
  });
}

export function deleteRoute(token, id) {
  return request(`/routes/${id}`, { method: 'DELETE', token });
}
