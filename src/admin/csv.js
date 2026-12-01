import { formatValue } from './format';

function escapeCell(text) {
  let s = String(text ?? '');
  // Stop spreadsheet formula injection from guest-typed text.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\n\r;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

export function buildCsv(rows, columns) {
  const known = new Set(columns.map((c) => c.key));
  const extra = [];
  for (const r of rows) {
    for (const k of Object.keys(r)) {
      if (k !== 'id' && !known.has(k) && !extra.includes(k)) extra.push(k);
    }
  }
  const cols = [...columns, ...extra.map((k) => ({ key: k, label: k }))];
  const lines = [cols.map((c) => escapeCell(c.label)).join(',')];
  for (const r of rows) {
    lines.push(cols.map((c) => escapeCell(formatValue(r[c.key], c.type))).join(','));
  }
  return lines.join('\r\n');
}

export function downloadCsv(rows, columns, filename = 'rsvps.csv') {
  // BOM so Excel opens diacritics (ă, î, ș, ț) correctly.
  const blob = new Blob(['﻿' + buildCsv(rows, columns)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
