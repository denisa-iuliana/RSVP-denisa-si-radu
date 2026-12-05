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

// "Ana Pop (vegetarian); Ion Pop (standard)". Older answers stored one partner as plusOneName.
export function formatCompanions(r) {
  if (Array.isArray(r.companions)) {
    return r.companions
      .map((c) => (c && c.menu ? `${c.name} (${c.menu})` : c?.name || ''))
      .filter(Boolean)
      .join('; ');
  }
  return r.plusOneName || '';
}

// Text shown in a table cell / CSV for one column of one response.
export function cellText(r, c) {
  return c.get ? c.get(r) : formatValue(r[c.key], c.type);
}

// People per menu for one response: the guest's menu plus each companion's.
// Older answers had one menu for everyone, so that counts once per adult.
export function menuCounts(r) {
  const out = {};
  const add = (m) => { const k = m || 'not set'; out[k] = (out[k] || 0) + 1; };
  if (!r.attending) return out;
  if (r.persons) {
    add(r.menu);
    (r.companions || []).forEach((c) => add(c?.menu));
  } else {
    const adults = Math.max(1, headcount(r) - (Number(r.children) || 0));
    for (let i = 0; i < adults; i++) add(r.menu);
  }
  return out;
}
