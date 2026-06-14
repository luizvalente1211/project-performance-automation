// tests/createBooking.test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { BASE_URL } from '../config/base.js';
import { options } from '../config/options.js';
import { createBookingPayload } from '../utils/bookingFactory.js';

export { options };

export function handleSummary(data) {
  return {
    'reports/createBooking-report.html': htmlReport(data),
  };
}

export default function () {

  const payload = createBookingPayload();

  const res = http.post(
    `${BASE_URL}/booking`,
    JSON.stringify(payload),
    { headers: { 'Content-Type': 'application/json' } }
  );

  check(res, {
    'POST /booking - status 200':      (r) => r.status === 200,
    'POST /booking - tem bookingid':   (r) => typeof r.json().bookingid === 'number',
    'POST /booking - firstname bate':  (r) => r.json().booking.firstname === payload.firstname,
    'POST /booking - lastname bate':   (r) => r.json().booking.lastname === payload.lastname,
    'POST /booking - totalprice bate': (r) => r.json().booking.totalprice === payload.totalprice,
  });

  sleep(1);
}
