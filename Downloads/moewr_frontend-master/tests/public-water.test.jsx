import { it, expect } from 'vitest';
import { render, screen, renderHook, waitFor, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { publicSnapshot, useWaterSnapshot } from '../src/publicWater/data';
import WaterOverview from '../src/publicWater/WaterOverview';

const snapshot = { public: true, summary: { total: 1, boreholes: 1, shallowWells: 0, barkads: 0, waterPans: 0, waterKiosks: 0, functional: 1, nonFunctional: 0, underMaintenance: 0 }, regions: [{ name: 'Gedo', count: 1 }], gis: { type: 'FeatureCollection', features: [{ geometry: { type: 'Point', coordinates: [42, 1] }, properties: { code: 'WP-1', type: 'Borehole', region: 'Gedo', status: 'Functional', internalNotes: 'PRIVATE', user: 'SECRET' } }] } };
it('renders nine unknown stats and working public links using only the public API', async () => {
  fetch.mockResolvedValue({ status: 404, ok: false });
  render(<MemoryRouter><WaterOverview /></MemoryRouter>);
  expect(await screen.findByText('No public water infrastructure data is available yet.')).toBeInTheDocument();
  expect(screen.getAllByText('—')).toHaveLength(9);
  expect(screen.getByRole('link', { name: /Explore Water Infrastructure/ })).toHaveAttribute('href', '/water-infrastructure');
  expect(screen.getByRole('link', { name: /View GIS Map/ })).toHaveAttribute('href', '/water-infrastructure/map');
  expect(fetch.mock.calls.some(([url]) => /\/api\/public\/water-infrastructure$/.test(url))).toBe(true);
  for (const [url, options] of fetch.mock.calls) {
    expect(url).toMatch(/\/api\/public\/water-infrastructure(?:[/?]|$)/);
    expect(options.credentials).toBe('omit');
    expect(options.headers).not.toHaveProperty('Authorization');
  }
});
it('projects only public fields and excludes invalid map coordinates', () => {
  const input = structuredClone(snapshot);
  input.gis.features.push({ geometry: { type: 'Point', coordinates: [42, 999] } });
  const result = publicSnapshot(input);
  expect(result.points).toHaveLength(1);
  expect(result.points[0].coordinates).toEqual([1, 42]);
  expect(JSON.stringify(result)).not.toMatch(/PRIVATE|SECRET|internalNotes/);
  expect(() => publicSnapshot({ ...snapshot, public: false })).toThrow();
  expect(() => publicSnapshot({ ...snapshot, summary: {} })).toThrow();
});
it('fetches approved public data without credentials and retries errors', async () => {
  fetch.mockRejectedValueOnce(new Error('Unavailable')).mockResolvedValueOnce({ ok: true, json: async () => snapshot });
  const { result } = renderHook(() => useWaterSnapshot('/api/public/water-infrastructure'));
  expect(result.current.loading).toBe(true);
  await waitFor(() => expect(result.current.error).toBe(true));
  act(() => result.current.retry());
  await waitFor(() => expect(result.current.data?.summary.total).toBe(1));
  expect(fetch).toHaveBeenLastCalledWith('/api/public/water-infrastructure', expect.objectContaining({ credentials: 'omit', headers: { Accept: 'application/json' } }));
});
it('treats an unpublished endpoint as empty and cancels requests on unmount', async () => {
  fetch.mockResolvedValue({ status: 404, ok: false });
  const { result, unmount } = renderHook(() => useWaterSnapshot('/api/public/water-infrastructure'));
  await waitFor(() => expect(result.current.loading).toBe(false));
  expect(result.current.error).toBe(false); expect(result.current.data).toBeNull();
  const signal = fetch.mock.calls[0][1].signal;
  unmount(); expect(signal.aborted).toBe(true);
});
