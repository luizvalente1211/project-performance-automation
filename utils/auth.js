// utils/auth.js
import http from 'k6/http';
import { BASE_URL, AUTH_CREDENTIALS } from '../config/base.js';

export function getAuthToken() {
  const res = http.post(
    `${BASE_URL}/auth`,
    JSON.stringify(AUTH_CREDENTIALS),
    { headers: { 'Content-Type': 'application/json' } }
  );
  return res.json('token');
}
