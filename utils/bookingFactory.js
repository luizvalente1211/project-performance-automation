// utils/bookingFactory.js
import { uuidv4 } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

export function createBookingPayload() {
  const id = uuidv4().substring(0, 8);

  return {
    firstname: `User_${id}`,
    lastname: `Test_${id}`,
    totalprice: Math.floor(Math.random() * (5000 - 100 + 1)) + 100,
    depositpaid: true,
    bookingdates: {
      checkin:  '2026-09-10',
      checkout: '2026-09-20',
    },
    additionalneeds: 'Breakfast',
  };
}
