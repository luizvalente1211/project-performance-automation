// tests/updateDeleteBooking.test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { BASE_URL } from '../config/base.js';
import { options } from '../config/options.js';
import { getAuthToken } from '../utils/auth.js';
import { createBookingPayload } from '../utils/bookingFactory.js';

export { options };

export function handleSummary(data) {
  return {
    'reports/updateDeleteBooking-report.html': htmlReport(data),
  };
}

export function setup() {
  return { token: getAuthToken() };
}

export default function ({ token }) {
  const jsonHeaders = { 'Content-Type': 'application/json' };
  const authHeaders = { ...jsonHeaders, Cookie: `token=${token}` };

  // 1. Cria booking
  const createRes = http.post(
    `${BASE_URL}/booking`,
    JSON.stringify(createBookingPayload()),
    { headers: jsonHeaders }
  );

  check(createRes, {
    'POST /booking - status 200':    (r) => r.status === 200,
    'POST /booking - tem bookingid': (r) => typeof r.json().bookingid === 'number',
  });

  const bookingId = createRes.json('bookingid');
  sleep(0.5);

  // 2. Atualiza booking
  const updatePayload = createBookingPayload();
  const updateRes = http.put(
    `${BASE_URL}/booking/${bookingId}`,
    JSON.stringify(updatePayload),
    { headers: authHeaders }
  );

  check(updateRes, {
    'PUT /booking/{id} - status 200':           (r) => r.status === 200,
    'PUT /booking/{id} - firstname atualizado': (r) => r.json().firstname === updatePayload.firstname,
  });

  sleep(0.5);

  // 3. Deleta booking
  const deleteRes = http.del(
    `${BASE_URL}/booking/${bookingId}`,
    null,
    { headers: authHeaders }
  );

  check(deleteRes, {
    'DELETE /booking/{id} - status 201': (r) => r.status === 201,
  });

  sleep(1);
}
