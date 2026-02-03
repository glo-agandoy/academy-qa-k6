import http from 'k6/http';
import { check, sleep } from 'k6';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.4.0/index.js';

/*
Custom config
*/
const config = {
  headers: { 'Content-Type': 'application/json' },
  timeToWait: 4,
};

/**
 * Visual example of ramping stages:
 *
 * VUs
 * 20 |        ┌──────────┐
 *    |       /            \
 *    |      /              \
 *  0 |─────┘                └─────
 *       30s      1m         30s
 *
 * Keeping a long steady stage (e.g. { duration: '10m', target: 50 })
 * would be closer to a Soak Test.
 */
/**
 * k6 execution options.
 * Defines scenarios, load pattern, and performance thresholds.
 */
export const options = {
  scenarios: {
    /**
     * Authentication flow scenario.
     * Uses ramping virtual users to simulate realistic traffic growth.
     */
    auth_flow: {
      executor: 'ramping-vus',

      /**
       * Initial number of virtual users.
       * Starting with a high value would resemble a spike test.
       */
      startVUs: 0,

      stages: [
        /**
         * Ramp-up stage.
         * Gradually increases users from 0 to 20.
         */
        { duration: '30s', target: 20 },

        /**
         * Steady load stage.
         * Keeps 20 users to measure real system stability.
         */
        { duration: '1m', target: 20 },

        /**
         * Ramp-down stage.
         * Gradually decreases users back to zero.
         */
        { duration: '30s', target: 0 },
      ],
    },
  },

  /**
   * Performance thresholds.
   * The test will fail if these conditions are not met.
   */
  thresholds: {
    /**
     * Less than 1% of requests should fail.
     */
    http_req_failed: ['rate<0.01'],

    /**
     * 95% of requests should complete in under 800ms.
     */
    http_req_duration: ['p(95)<800'],
  },
};

/**
 * Default function executed by each virtual user.
 * Simulates a full authentication lifecycle:
 * register → login → refresh token.
 */

export default function () {
  /**
   * Generates a unique email per virtual user.
   */

  const email = `user_${__VU}_${randomString(2)}@k6test.com`;
  const password = `Password123!${__VU}`;

  sleep(config.timeToWait);
  /**
   * User registration request.
   */
  const registerResponse = http.post(
    `${__ENV.BASE_URL}auth/register`,
    JSON.stringify({
      email,
      password,
      name: `Test User ${__VU}`,
      role: 'AGENT',
    }),
    { headers: config.headers }
  );

  /**
   * Validates registration response.
   */
  check(registerResponse, {
    'register status is 200 or 201': response => response.status === 201 || response.status === 200,
  });

  /**
   * Pause to simulate user think time.
   */
  sleep(config.timeToWait);
  /**
   * Login request using previously registered credentials.
   */
  const loginResponse = http.post(
    `${__ENV.BASE_URL}auth/login`,
    JSON.stringify({
      email,
      password,
    }),
    { headers: config.headers }
  );

  /**
   * Validates login response and token presence.
   */
  check(loginResponse, {
    'login status is 200': response => response.status === 201,
    'login returns access token': response => !!response.json('access_token'),
    'login returns refresh token': response => !!response.json('refresh_token'),
  });

  /**
   * Extracts tokens and user information from login response.
   */
  const refreshToken = loginResponse.json('refresh_token');
  const userId = loginResponse.json('user.id');

  /**
   * Short pause before refreshing the token.
   */
  sleep(config.timeToWait + 1);

  /**
   * Refresh token request.
   */
  const refreshResponse = http.post(
    `${__ENV.BASE_URL}auth/refresh`,
    JSON.stringify({
      userId,
      refreshToken,
    }),
    { headers: config.headers }
  );

  /**
   * Validates refresh token response.
   */
  check(refreshResponse, {
    'refresh status is 200': ({ status }) => status === 200 || status === 201,
    'refresh returns new access token': response => !!response.json('access_token'),
  });

  /**
   * Random sleep to avoid perfectly synchronized requests.
   */
  sleep(Math.random() * config.timeToWait);
}
