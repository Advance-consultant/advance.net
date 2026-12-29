import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../lib/apiConfig';
export const pointsEndpoint = `${API_BASE_URL.replace(/\/$/, '')}/api/public/water-infrastructure/points`;
export default function usePublicRequest(url) {
  const [revision, setRevision] = useState(0);
  const [state, setState] = useState({ url, loading: true, data: null, error: false, missing: false });
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    setState({ url, loading: true, data: null, error: false, missing: false });
    fetch(url, { signal: controller.signal, credentials: 'omit', headers: { Accept: 'application/json' } })
      .then(async response => {
        if (response.status === 404) return { missing: true, data: null };
        if (!response.ok) throw new Error('Unavailable');
        const data = await response.json();
        if (data.public !== true) throw new Error('Invalid public response');
        return { missing: false, data };
      })
      .then(result => { if (active) setState({ url, loading: false, error: false, ...result }); })
      .catch(() => { if (active) setState({ url, loading: false, error: true, missing: false, data: null }); })
      .finally(() => clearTimeout(timer));
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, [url, revision]);
  return { ...(state.url === url ? state : { loading: true, data: null }), retry: () => setRevision(v => v + 1) };
}
