// Small botanical divider drawn in SVG (original artwork).
export function Ornament() {
  return (
    <svg className="ornament" viewBox="0 0 220 24" aria-hidden="true">
      <path d="M10 12 H88 M132 12 H210" stroke="currentColor" strokeWidth="0.8" fill="none" />
      <path d="M110 4 C104 8 104 16 110 20 C116 16 116 8 110 4 Z" fill="currentColor" opacity=".75" />
      <path d="M98 12 C92 6 86 7 84 12 C86 17 92 18 98 12 Z M122 12 C128 6 134 7 136 12 C134 17 128 18 122 12 Z" fill="currentColor" opacity=".45" />
    </svg>
  );
}

export function EventIcon({ type }) {
  if (type === 'glass') {
    return (
      <svg viewBox="0 0 48 48" className="event-icon" aria-hidden="true">
        <path d="M14 6h10l-1 12a4 4 0 0 1-8 0zM19 22v16M14 38h10M28 10h10l-1 12a4 4 0 0 1-8 0zM33 26v12M28 38h10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="event-icon" aria-hidden="true">
      <circle cx="19" cy="28" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="29" cy="28" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M21 12l3-5 3 5-3 3z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
