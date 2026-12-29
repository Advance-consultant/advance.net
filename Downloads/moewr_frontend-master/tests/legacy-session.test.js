import { expect, it } from 'vitest';
import { attachSession, sessionFetch } from '../src/lib/legacySession';
import { saveAuth } from '../src/lib/auth';

it('attaches the current session only to the first-party API and excludes public and external requests', () => {
  const token = btoa('{}') + '.' + btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 })) + '.sig';
  saveAuth({ token, user: { id: 'fixture' }, role: 'admin' });
  expect(attachSession({ url: 'http://127.0.0.1:39999/api/attendance/today' }).headers.Authorization).toBe(`Bearer ${token}`);
  expect(attachSession({ baseURL: 'http://127.0.0.1:39999', url: '/createProjectWater/waterProject' }).headers.Authorization).toBe(`Bearer ${token}`);
  expect(attachSession({ url: 'https://external.example/upload' }).headers).toBeUndefined();
  expect(attachSession({ url: 'http://127.0.0.1:39999/api/public/water-infrastructure' }).headers).toBeUndefined();
});
it('fetch mutations preserve multipart bodies and add authorization without setting a content type', () => {
  const token = btoa('{}') + '.' + btoa(JSON.stringify({ exp: Date.now() / 1000 + 3600 })) + '.sig';
  saveAuth({ token, user: { id: 'fixture' }, role: 'admin' });
  fetch.mockResolvedValue({ ok: true });
  const body = new FormData();
  body.append('title', 'Event');
  sessionFetch('http://127.0.0.1:39999/createProjectEvent/Event', { method: 'POST', body });
  expect(fetch).toHaveBeenCalledWith(expect.any(String), { method: 'POST', body, headers: { Authorization: `Bearer ${token}` } });
});
