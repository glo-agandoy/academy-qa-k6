import http from 'k6/http';
import { check, sleep } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

export const options = {
  scenarios: {
    login: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '30s', target: 20 },
        { duration: '1m', target: 20 },
        { duration: '30s', target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<800'],
  },
};

const config = {
  headers: { 'Content-Type': 'application/json' },
  timeToWait: 4,
};

export default function () {
  const response = http.get(`https://jsonplaceholder.typicode.com/todos/1`, { headers: config.headers });

  check(response, {
    'register status is 200 or 201': ({ status }) => status === 201 || status === 200,
  });
}
