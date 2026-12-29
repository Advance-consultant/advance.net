import { beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import ActivityAnalytics from '../src/component/activities_assementForms/ActivityAnalytics';
import Attendance from '../src/component/Admin/staffFinger/Attendance';
import AttendancePage from '../src/component/Admin/staffFinger/AttendancePage';

const captured = vi.hoisted(() => ({ pdfs: [] }));
vi.mock('socket.io-client', () => ({ io: () => ({ on: vi.fn(), disconnect: vi.fn() }) }));
vi.mock('file-saver', () => ({ saveAs: vi.fn() }));
vi.mock('xlsx', async (importOriginal) => ({ ...await importOriginal(), writeFile: vi.fn() }));
vi.mock('jspdf', async (importOriginal) => {
  const actual = await importOriginal();
  return { ...actual, default: function (...args) {
    const doc = new actual.jsPDF(...args);
    doc.save = vi.fn();
    captured.pdfs.push(doc);
    return doc;
  } };
});
vi.mock('html2canvas', () => ({ default: vi.fn(async () => ({
  // Valid one-pixel PNG; the real jsPDF PNG decoder is exercised.
  toDataURL: () => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=',
})) }));
vi.mock('recharts', async (importOriginal) => ({ ...await importOriginal(), ResponsiveContainer: () => null }));
const activity = { reportType: 'Activity Report', activityTitle: 'Export fixture', activityDate: '2025-01-02', introduction: '=literal text' };
const attendance = { employee: { name: 'Fixture Staff', department: 'Energy' }, status: 'Present', checkIn: '2025-01-02T07:00:00Z', checkOut: null };
beforeEach(() => {
  captured.pdfs.length = 0;
  vi.spyOn(axios, 'get').mockImplementation(async (url) => ({ data:
    url.endsWith('/activities') ? [activity] :
    /\/attendance\/(today|report)/.test(url) ? [attendance] : [],
  }));
});
function roundTrip(workbook) {
  const bytes = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  expect(new Uint8Array(bytes).slice(0, 2)).toEqual(new Uint8Array([80, 75]));
  return XLSX.read(bytes, { type: 'array' });
}
async function readBlob(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsArrayBuffer(blob);
  });
}
it('activity Excel retains sheet names, headings, dates and literal text for all and filtered reports', async () => {
  render(<ActivityAnalytics />);
  await screen.findAllByText('Export fixture');
  fireEvent.click(screen.getByRole('button', { name: 'Download Excel' }));
  let [workbook, filename] = XLSX.writeFile.mock.calls[0];
  expect(filename).toBe('activities-all-types.xlsx');
  const decoded = roundTrip(workbook);
  expect(decoded.SheetNames).toEqual(['All Reports']);
  const rows = XLSX.utils.sheet_to_json(decoded.Sheets['All Reports']);
  expect(Object.keys(rows[0])).toEqual(['Report Type', 'Activity Title', 'Activity Date', 'Submitted By Name', 'Submitted By Position', 'Submitted By Institution', 'Cover Photo URL', 'Cover Photo Caption', 'Introduction', 'Objectives', 'Methodology', 'Description', 'Achievement', 'Challenges', 'Recommendations', 'Conclusion', 'Annexes', 'Created At', 'Updated At']);
  expect(rows[0]['Activity Date']).toBe(new Date(activity.activityDate).toLocaleDateString());
  expect(rows[0].Introduction).toBe('=literal text');
  expect(decoded.Sheets['All Reports'].I2.f).toBeUndefined();
  fireEvent.change(screen.getByRole('combobox'), { target: { value: 'Activity Report' } });
  fireEvent.click(screen.getByRole('button', { name: 'Download Excel' }));
  [workbook, filename] = XLSX.writeFile.mock.calls[1];
  expect(filename).toBe('activities-activity-report.xlsx');
  expect(roundTrip(workbook).SheetNames).toEqual(['Activity Report']);
});
for (const [Component, sheet, filename] of [[Attendance, 'Attendance', 'attendance.xlsx'], [AttendancePage, 'Report', 'report.xlsx']]) {
  it(filename + ' downloads a valid workbook and generates a real PDF', async () => {
    render(<Component />);
    await waitFor(() => expect(axios.get).toHaveBeenCalledWith(expect.stringMatching(/\/attendance\/today$/)));
    await screen.findAllByText('Fixture Staff');
    fireEvent.click(screen.getByRole('button', { name: 'Excel' }));
    expect(saveAs).toHaveBeenCalledWith(expect.any(Blob), filename);
    const bytes = await readBlob(saveAs.mock.calls[0][0]);
    const workbook = XLSX.read(bytes, { type: 'array' });
    expect(workbook.SheetNames).toEqual([sheet]);
    const rows = XLSX.utils.sheet_to_json(workbook.Sheets[sheet]);
    expect(rows).toHaveLength(1);
    if (sheet === 'Report') {
      expect(Object.keys(rows[0])).toEqual(['Name', 'Department', 'Status', 'CheckIn', 'CheckOut']);
      expect(rows[0].CheckOut).toBe('-');
      expect(rows[0].Name).toBe('Fixture Staff');
    } else {
      expect(rows[0].checkIn).toBe(attendance.checkIn);
      expect(rows[0].status).toBe('Present');
    }
    fireEvent.click(screen.getByRole('button', { name: 'PDF' }));
    await waitFor(() => expect(captured.pdfs[0]?.save).toHaveBeenCalled());
    expect(captured.pdfs[0].output()).toMatch(/^%PDF-/);
  });
}
it('activity PDF uses the real autoTable plugin and contains report values', async () => {
  render(<ActivityAnalytics />);
  await screen.findAllByText('Export fixture');
  fireEvent.click(screen.getByRole('button', { name: 'Download PDF' }));
  const doc = captured.pdfs[0];
  expect(doc.save).toHaveBeenCalledWith('activities-full-details-all-types.pdf');
  expect(doc.lastAutoTable.body.length).toBeGreaterThan(19);
  expect(doc.output()).toMatch(/^%PDF-/);
  expect(doc.output()).toContain('Export fixture');
});
