# Homepage HTTP 500 / unhandled Axios rejection audit

## Confirmed cause

Four read-only probes reproduced the screenshot's homepage failures. Each response took approximately 11 seconds:

| Request | Status | Response |
| --- | --- | --- |
| `/readProjectEnergyStage` | 500 | Failed to fetch projects |
| `/api/sumaryachievements` | 500 | Operation `achievements.find()` buffering timed out after 10000ms |
| `/readStageProjectWater` | 500 | Failed to fetch projects |
| `/readProjectEvent/Event?page=1&limit=50` | 500 | Failed to fetch events |

The summary response confirms a Mongoose query-buffer timeout: the database connection was not ready for the read. This agrees with the independently observed registry 503 readiness failure. The precise production connection failure (hosting configuration, credentials, allowlist, DNS/network or another cause) is not established without backend connection logs. No secret or production database contents were accessed.

The frontend homepage summary effect called Axios `.get(...).then(...)` without handling rejection. That is the concrete source of `Uncaught (in promise)` when the summary read fails. Other homepage requests logged errors but the Events error caused an early return that hid the entire homepage body. Successful Events responses also ran `setLimit(response.limit - 50)`, turning a normal limit of 50 into zero and triggering a redundant request.

The screenshot's CSS vendor-property warnings and canceled image request are separate from the API HTTP 500 errors.

## Changes

- Added `src/lib/usePublicData.js`: every public read has a caught rejection, 15-second timeout, abort-on-unmount/URL-change, stale-result protection and explicit retry.
- Updated `src/component/home.jsx` to use independent requests for energy, water, summaries and events. Static homepage content remains visible on loading/failure. A translated partial-data alert provides Retry for failed requests only. Events retain a specific error state rather than falsely claiming an empty list.
- Preserved endpoint names and response shapes. Event page size stays 50; a response no longer changes it to zero.
- Added English/Somali loading/error/retry text in `src/locales/{eng,som}/common.json`.
- Added backend `middleWare/requireDatabaseReady.js` and mounted it only on the four public GET routes in `server.js`. Disconnected/connecting/disconnecting states return an immediate 503 with Retry-After: 30 and a safe database-unavailable message. Connected requests reach their original controllers unchanged. This prevents waiting for a buffered-query timeout on these reads; it does not reconnect an unavailable production database.
- Added frontend homepage recovery/pagination/cancellation tests and backend readiness-state tests.

Water Project/Energy Project forms, Registry domain code, mutation endpoints and data contracts were not modified.

## Validation

- Frontend `npm test`: **91 passed, 0 failed**, eight test files, exit 0.
- Frontend `npm run lint`: **0 errors, 6 untouched legacy warnings**, exit 0. The former homepage effect dependency warning is eliminated by the request refactor.
- Frontend `npm run build`: **PASS**, exit 0, 47.71 seconds. Existing bundle-size/Browserslist warnings remain.
- Backend `npm test`: **28 passed, 0 failed**, exit 0, 8.46 seconds. Tests used the existing local `mongod-audit.exe` 7.0.24 via `MONGOMS_SYSTEM_BINARY`, with isolated temporary databases. The initial automatic download attempt was stopped in favor of that existing binary.
- `git diff --check`: PASS in both repositories. Legacy Water/Energy project form directories have no changes.

Evidence in root `audit/`: `home-api-500.json`, `home-fix-tests.txt`, `home-fix-lint.txt`, `home-fix-build.txt`, `home-fix-backend-tests.txt`.

## Remaining production work

The production MongoDB connection still needs investigation using the hosting provider's `MongoDB connection error` log. A request for that missing information was sent to the user. Local code changes have not been deployed or pushed, and do not by themselves restore production data access. No production database/storage writes, fake records or secret changes were made.
