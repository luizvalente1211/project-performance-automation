// tests/getBookings.test.js
import http from 'k6/http';
import { check, sleep } from 'k6';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';
import { BASE_URL } from '../config/base.js';
import { options } from '../config/options.js';

export { options };

export function handleSummary(data) {
  return {
    'reports/getBookings-report.html': htmlReport(data),
  };
}

export default function () {

  // GET /booking
  const listRes = http.get(`${BASE_URL}/booking`);

  check(listRes, {
    'GET /booking - status 200':        (r) => r.status === 200,
    'GET /booking - retorna lista':      (r) => Array.isArray(r.json()),
    'GET /booking - lista não vazia':    (r) => r.json().length > 0,
    'GET /booking - item tem bookingid': (r) => typeof r.json()[0].bookingid === 'number',
  });

  sleep(1);

  // GET /booking/{id}
  const bookingId = listRes.json()[0].bookingid;
  const detailRes = http.get(`${BASE_URL}/booking/${bookingId}`);

  check(detailRes, {
    'GET /booking/{id} - status 200':    (r) => r.status === 200,
    'GET /booking/{id} - tem firstname': (r) => {
      try { return r.json().firstname !== undefined; } catch { return false; }
    },
    'GET /booking/{id} - tem lastname': (r) => {
      try { return r.json().lastname !== undefined; } catch { return false; }
    },
  });

  sleep(1);
}
