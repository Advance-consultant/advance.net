import axios from 'axios';
import { API_BASE_URL } from './apiConfig';
import { getAccessToken } from './auth';

export function attachSession(config) {
  const url = new URL(config.url, config.baseURL || window.location.origin);
  const api = new URL(API_BASE_URL, window.location.origin);
  // Never send the government session token to third-party URLs.
  if (url.origin === api.origin && !url.pathname.startsWith('/api/public/')) {
    const token = getAccessToken();
    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
}

export function installLegacySession() {
  return axios.interceptors.request.use(attachSession);
}

export function sessionFetch(url, options = {}) {
  const config = attachSession({ url, headers: Object.fromEntries(new Headers(options.headers)) });
  return fetch(url, { ...options, headers: config.headers });
}
