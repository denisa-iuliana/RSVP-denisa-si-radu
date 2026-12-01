export function toDate(v) {
  if (!v) return null;
  if (typeof v.toDate === 'function') return v.toDate(); // Firestore Timestamp
  const d = new Date(v);
  return isNaN(d) ? null : d;
}

export function formatValue(value, type) {
  if (value === undefined || value === null || value === '') return '';
  if (type === 'bool') return value ? 'Yes' : 'No';
  if (type === 'date') {
    const d = toDate(value);
    return d ? d.toLocaleString() : '';
  }
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (Array.isArray(value)) return value.join(', ');
  if (typeof value === 'object') {
    const d = toDate(value);
    return d ? d.toLocaleString() : JSON.stringify(value);
  }
  return String(value);
}

// Guests counted for a response: `guests` if set, otherwise 1 when attending.
export function headcount(r) {
  if (!r.attending) return 0;
  const n = Number(r.guests);
  return Number.isFinite(n) && n > 0 ? n : 1;
}
