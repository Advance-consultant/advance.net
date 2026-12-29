import { it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import WaterDirectory from '../src/publicWater/WaterDirectory';
import WaterPointDetail from '../src/publicWater/WaterPointDetail';
vi.mock('../src/publicWater/PublicWaterMap', () => ({ default: () => <div>Public location map</div> }));
const item = { code: 'WP-1', type: 'Borehole', region: 'Gedo', district: 'Luuq', village: 'Example village', status: 'Functional', coordinates: [42, 1], updatedAt: '2026-09-01T00:00:00Z' };
const listing = { public: true, items: [item], total: 1, page: 1, limit: 12, regions: [{ value: 'region1', label: 'Gedo' }], districts: [{ value: 'district1', label: 'Luuq' }] };
function mount(path = '/water-infrastructure') {
  return render(<MemoryRouter initialEntries={[path]}><Routes><Route path="/water-infrastructure" element={<WaterDirectory />} /><Route path="/water-infrastructure/points/:code" element={<WaterPointDetail />} /></Routes></MemoryRouter>);
}
it('searches using URL filters and opens a public detail page', async () => {
  fetch.mockImplementation(async url => ({ ok: true, json: async () => url.includes('/points/WP-1') ? { public: true, item } : listing }));
  mount();
  expect(await screen.findByText('WP-1')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Search code or village'), { target: { value: 'Example' } });
  fireEvent.change(screen.getByLabelText('Type'), { target: { value: 'BOREHOLE' } });
  fireEvent.click(screen.getByRole('button', { name: 'Search water points' }));
  await waitFor(() => expect(fetch.mock.calls.some(([url]) => url.includes('q=Example') && url.includes('type=BOREHOLE'))).toBe(true));
  fireEvent.click(await screen.findByRole('link', { name: /View details/ }));
  expect(await screen.findByText('Last updated')).toBeInTheDocument();
  expect(await screen.findByText('Public location map')).toBeInTheDocument();
  expect(fetch.mock.calls.every(([, options]) => options.credentials === 'omit')).toBe(true);
});
it('restores district filters from the URL and clears district when region changes', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => listing });
  mount('/water-infrastructure?region=region1&district=district1&page=2');
  await screen.findByText('WP-1');
  expect(screen.getByLabelText('District')).toHaveValue('district1');
  fireEvent.change(screen.getByLabelText('Region'), { target: { value: '' } });
  await waitFor(() => expect(fetch.mock.calls.at(-1)[0]).not.toContain('district='));
  expect(fetch.mock.calls.at(-1)[0]).not.toContain('page=');
});
it('shows a missing detail without exposing raw server errors', async () => {
  fetch.mockResolvedValue({ status: 404, ok: false });
  mount('/water-infrastructure/points/ARCHIVED');
  expect(await screen.findByText('This water point is not available to the public.')).toBeInTheDocument();
});
it('retries directory errors and shows empty results', async () => {
  fetch.mockRejectedValueOnce(new Error('private server detail')).mockResolvedValueOnce({ ok: true, json: async () => ({ ...listing, total: 0, items: [] }) });
  mount();
  fireEvent.click(await screen.findByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('No water points match your search.')).toBeInTheDocument();
  expect(screen.queryByText('private server detail')).not.toBeInTheDocument();
});
