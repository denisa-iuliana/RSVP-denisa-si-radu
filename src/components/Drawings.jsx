// Original hand-drawn style line illustrations (single-weight ink lines).
// Every path uses pathLength="1000" so CSS can "draw" it in when it scrolls into view.

const P = ({ className = '', ...props }) => <path pathLength="1000" className={`ln ${className}`} {...props} />;

// One shared SVG filter that makes perfectly straight vector lines wobble a
// little, like ink on textured paper. Render once per page.
export function InkFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="ink" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" />
      </filter>
    </svg>
  );
}

// A garland of bulbs hanging between two points, generated along a curve.
export function StringLights({ className = '', count = 13, sag = 70, rows = 2 }) {
  const W = 1000;
  const garlands = [];
  for (let r = 0; r < rows; r++) {
    const y0 = 14 + r * 26;
    const y1 = 30 + r * 10;
    const cy = y0 + sag + r * 30;
    const n = count - r * 2;
    const pt = (t) => {
      const x = (1 - t) ** 2 * 0 + 2 * (1 - t) * t * (W / 2) + t * t * W;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      return [x, y];
    };
    const bulbs = [];
    for (let i = 1; i < n; i++) {
      const t = i / n + (r ? 0.5 / n : 0);
      if (t >= 0.99) continue;
      const [x, y] = pt(t);
      const tilt = ((i * 37) % 11) - 5;
      bulbs.push(
        <g key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${tilt})`}>
          <circle className="bulb-glow" cx="0" cy="17" r="13" style={{ animationDelay: `${(i * 0.37) % 3}s` }} />
          <P d="M0 0 L0 6 M-2.6 6 h5.2 v3.4 h-5.2 z" />
          <P className="bulb" d="M-2.6 9.4 C-7 13 -6.6 22 0 24.6 C6.6 22 7 13 2.6 9.4 Z" />
        </g>,
      );
    }
    garlands.push(
      <g key={r}>
        <P d={`M0 ${y0} Q${W / 2} ${cy} ${W} ${y1}`} />
        {bulbs}
      </g>,
    );
  }
  return (
    <svg className={`drawing lights ${className}`} viewBox="0 0 1000 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      {garlands}
    </svg>
  );
}

// The two of us: groom in a suit, bride in a long gown with a veil and bouquet.
export function Couple({ className = '' }) {
  return (
    <svg className={`drawing couple ${className}`} viewBox="40 20 270 360" aria-hidden="true">
      {/* groom */}
      <g>
        <P d="M101 60 C100 44 110 37 120 39 C130 41 134 52 132 64 C130 78 123 85 115 85 C106 84 101 75 101 60" />
        <P d="M100 57 C99 41 114 31 127 37 C134 41 136 49 133 57 C127 49 117 47 106 52" />
        <P d="M131 63 C135 62 136 68 131 70" />
        <P d="M109 84 L108 95 M122 83 L123 95" />
        <P d="M108 95 C95 97 85 101 81 113 C77 136 77 172 79 206 C96 213 122 213 142 206 C143 180 142 150 140 128" />
        <P d="M106 97 L101 120 L115 142 L129 120 L125 96" />
        <P d="M109 97 L115 101 L121 97 L121 103 L115 101 L109 103 Z" />
        <circle className="dot" cx="115" cy="163" r="1.6" />
        <circle className="dot" cx="115" cy="183" r="1.6" />
        <P d="M90 132 C87 160 87 186 90 204" />
        <P d="M125 95 C138 97 147 103 151 114 C157 132 162 148 172 160" />
        <P d="M141 128 C146 142 152 156 160 166 C164 170 170 170 174 166" />
        <P d="M96 150 L104 150" />
        {/* legs */}
        <P d="M89 210 C88 260 87 310 85 352 M111 212 C112 262 112 310 112 352" />
        <P d="M119 212 C120 262 121 310 124 352 M141 207 C142 258 144 310 146 352" />
        <P d="M85 352 C80 360 98 362 113 357 M124 352 C122 360 140 362 156 357" />
      </g>
      {/* bride */}
      <g>
        <P d="M180 73 C178 58 187 50 196 52 C205 54 209 64 207 75 C205 87 198 93 190 92 C183 91 180 84 180 73" />
        <P d="M179 70 C176 55 186 46 197 48 C206 50 211 58 210 68 C204 62 194 58 186 62" />
        <P d="M203 50 C208 43 217 45 217 52 C217 59 209 60 205 57" />
        <P d="M184 91 L182 103 M197 91 L199 102" />
        <P d="M182 103 C171 105 166 112 164 123 M199 102 C211 104 218 112 220 125" />
        <P d="M168 125 C174 132 186 131 193 124 C200 131 211 131 217 125" />
        <P d="M169 126 C172 140 176 154 178 168 M216 126 C213 140 209 154 206 168" />
        <P d="M178 168 C188 172 198 172 206 168" />
        {/* skirt and train */}
        <P d="M178 168 C171 222 160 282 141 350 C155 361 201 362 231 359 C252 357 278 363 298 352 C284 336 254 300 234 262 C220 232 211 200 206 168" />
        <P d="M191 182 C187 240 181 300 176 356" />
        <P d="M200 183 C206 240 220 300 246 357" />
        <P d="M211 205 C230 262 252 312 279 352" />
        {/* veil */}
        <P d="M212 58 C236 88 248 150 253 214 C257 260 266 296 283 322" />
        <P d="M212 64 C228 104 232 160 234 214" />
        {/* arm and bouquet */}
        <P d="M164 123 C158 141 159 160 166 171 C170 175 176 174 179 170" />
        <g className="bouquet" transform="translate(167 180) scale(1.3) translate(-167 -180)">
          <circle cx="160" cy="176" r="7" />
          <circle cx="172" cy="172" r="6" />
          <circle cx="168" cy="185" r="6.5" />
          <circle cx="155" cy="188" r="5.5" />
          <circle cx="180" cy="182" r="5" />
        </g>
        <P className="flower-line" transform="translate(167 180) scale(1.3) translate(-167 -180)" d="M157 173 c3 -2 6 0 5 3 M169 170 c2 -2 5 0 4 3 M165 183 c3 -2 6 0 5 3" />
        <P className="leaf-line" transform="translate(167 180) scale(1.3) translate(-167 -180)" d="M150 182 C144 180 141 184 143 188 C147 189 150 186 150 182 M184 190 C190 189 192 194 189 197 C185 197 183 194 184 190 M161 194 L156 214 M166 195 L166 216 M171 194 L176 214" />
      </g>
    </svg>
  );
}

// A long dinner table with candles, glasses and little vases of flowers.
export function LongTable({ className = '', places = 9 }) {
  const W = 100 * (places + 1);
  const items = [];
  for (let i = 0; i < places; i++) {
    const x = 100 + i * 100;
    const kind = i % 3;
    if (kind === 0) {
      items.push(
        <g key={`c${i}`} transform={`translate(${x} 0)`}>
          <P d="M-4 140 L-4 104 L4 104 L4 140 M-8 140 h16" />
          <path className="flame" d="M0 86 C-5 94 -4 101 0 101 C4 101 5 94 0 86 Z" />
        </g>,
      );
    } else if (kind === 1) {
      items.push(
        <g key={`v${i}`} transform={`translate(${x} 0)`}>
          <P d="M-7 140 C-12 130 -10 120 -4 114 L-4 108 L4 108 L4 114 C10 120 12 130 7 140 Z" />
          <P className="leaf-line" d="M0 108 C-2 96 -8 88 -14 84 M0 108 C2 94 8 86 14 82 M0 108 L0 84 M-6 96 C-12 94 -14 98 -11 101 M6 94 C12 92 14 96 11 99" />
          <circle className="petal" cx="-14" cy="82" r="5" />
          <circle className="petal alt" cx="14" cy="80" r="5.5" />
          <circle className="petal" cx="0" cy="78" r="6" />
        </g>,
      );
    } else {
      items.push(
        <g key={`g${i}`} transform={`translate(${x} 0)`}>
          <P d="M-16 116 C-16 128 -4 128 -4 116 Z M-10 126 L-10 139 M-15 140 h10" />
          <P d="M6 114 C6 128 18 128 18 114 Z M12 126 L12 139 M7 140 h10" />
        </g>,
      );
    }
  }
  const backChairs = [];
  const frontChairs = [];
  const seats = places - 1;
  const gap = (W - 200) / (seats - 1);
  for (let i = 0; i < seats; i++) {
    const x = 150 + i * 100;
    backChairs.push(<P key={`b${i}`} d={`M${x - 20} 140 L${x - 20} 112 C${x - 20} 88 ${x + 20} 88 ${x + 20} 112 L${x + 20} 140`} />);
    const fx = 100 + i * gap;
    frontChairs.push(
      <g key={`f${i}`}>
        <path className="chair-fill" d={`M${fx - 26} 236 L${fx - 26} 186 C${fx - 26} 154 ${fx + 26} 154 ${fx + 26} 186 L${fx + 26} 236 Z`} />
        <P d={`M${fx - 26} 236 L${fx - 26} 186 C${fx - 26} 154 ${fx + 26} 154 ${fx + 26} 186 L${fx + 26} 236 M${fx - 16} 232 L${fx - 16} 186 C${fx - 16} 168 ${fx + 16} 168 ${fx + 16} 186 L${fx + 16} 232 M${fx - 24} 236 L${fx - 26} 266 M${fx + 24} 236 L${fx + 26} 266`} />
      </g>,
    );
  }
  // Tablecloth with a softly wavy hem.
  let cloth = `M40 140 L${W - 40} 140 L${W - 25} 222`;
  for (let x = W - 25, k = 0; x > 25; k++) {
    const nx = Math.max(25, x - 120);
    cloth += ` C${x - 40} ${k % 2 ? 214 : 234} ${nx + 40} ${k % 2 ? 236 : 216} ${nx} 226`;
    x = nx;
  }
  cloth += ' Z';
  return (
    <svg className={`drawing table ${className}`} viewBox={`0 70 ${W} 210`} aria-hidden="true">
      {backChairs}
      <path className="cloth-fill" d={cloth} />
      <P d={cloth} />
      <P d={`M40 140 L25 222 M${W - 40} 140 L${W - 25} 222 M60 230 L56 262 M${W - 56} 228 L${W - 52} 262`} />
      {items}
      {frontChairs}
    </svg>
  );
}

// ---------- Floral garlands ----------
// Small hand-drawn pieces placed along a curved vine: five-petal blossoms,
// round buds, leaves and lily-of-the-valley bells.

function Blossom({ x, y, r = 4, rot = 0, tint = 0 }) {
  const petals = [];
  for (let k = 0; k < 5; k++) {
    const a = (k * 72 + rot) * (Math.PI / 180);
    petals.push(
      <circle key={k} pathLength="1000" className={`ln bloom ${tint ? 'bloom-tint' : ''}`}
        cx={(x + Math.cos(a) * r).toFixed(2)} cy={(y + Math.sin(a) * r).toFixed(2)} r={(r * 0.52).toFixed(2)} />,
    );
  }
  return (
    <g>
      {petals}
      <circle className={tint === 2 ? 'petal alt' : 'petal'} cx={x} cy={y} r={r * 0.36} />
    </g>
  );
}

function Leaf({ x, y, a, len = 12 }) {
  return (
    <path pathLength="1000" className="ln leaf-line leaf-soft" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})`}
      d={`M0 0 C${len * 0.3} ${-len * 0.32} ${len * 0.75} ${-len * 0.3} ${len} 0 C${len * 0.75} ${len * 0.3} ${len * 0.3} ${len * 0.32} 0 0 Z M0 0 L${len * 0.8} 0`} />
  );
}

function Bells({ x, y, a, flip = 1, size = 1 }) {
  // an arching stem with three little bells hanging from it
  const f = flip;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)}) scale(${f * size} ${size})`}>
      <P className="leaf-line" d="M0 0 C6 -10 18 -12 26 -6" />
      <P className="leaf-line" d="M9 -7 L9 -3 M16 -9 L17 -5 M23 -8 L24 -3" />
      {[[9, -3], [17, -5], [24, -3]].map(([bx, by], i) => (
        <P key={i} className="bell" d={`M${bx - 2.6} ${by + 4.2} C${bx - 3} ${by} ${bx - 1.5} ${by - 0.4} ${bx} ${by - 0.4} C${bx + 1.5} ${by - 0.4} ${bx + 3} ${by} ${bx + 2.6} ${by + 4.2} L${bx + 1.3} ${by + 3.2} L${bx} ${by + 4.4} L${bx - 1.3} ${by + 3.2} Z`} />
      ))}
      <path pathLength="1000" className="ln leaf-line leaf-soft" d="M2 -1 C4 -12 12 -20 22 -22 C18 -14 10 -6 2 -1 Z" />
    </g>
  );
}

// Lays the pieces out along a quadratic curve p0 -> c -> p1.
function Vine({ p0, c, p1, pattern, scale = 1 }) {
  const pt = (t) => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t * t * p1[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t * t * p1[1],
  ];
  const tan = (t) => {
    const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p1[0] - c[0]);
    const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p1[1] - c[1]);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  const out = [];
  pattern.forEach(([t, kind, side = 1, size = 1], i) => {
    const [x, y] = pt(t);
    const a = tan(t);
    const n = ((a - 90 * side) * Math.PI) / 180; // normal, pointing to one side
    const ox = x + Math.cos(n) * 4 * scale;
    const oy = y + Math.sin(n) * 4 * scale;
    const s = size * scale;
    if (kind === 'flower') out.push(<Blossom key={i} x={ox} y={oy} r={4.6 * s} rot={i * 23} tint={i % 4 === 1 ? 1 : i % 4 === 3 ? 2 : 0} />);
    else if (kind === 'bud') out.push(<circle key={i} pathLength="1000" className="ln bloom" cx={ox} cy={oy} r={1.7 * s} />);
    else if (kind === 'leaf') out.push(<Leaf key={i} x={x} y={y} a={a - 55 * side} len={12 * s} />);
    else if (kind === 'loop') out.push(
      <path key={i} pathLength="1000" className="ln leaf-line" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)}) scale(1 ${side})`}
        d={`M0 0 C${-5 * s} ${-11 * s} ${6 * s} ${-17 * s} ${11 * s} ${-11 * s} C${11 * s} ${-4 * s} ${6 * s} 0 0 0`} />,
    );
    else if (kind === 'dots') out.push(
      <g key={i}>
        <circle className="petal" cx={ox} cy={oy} r={5 * s} />
        <circle pathLength="1000" className="ln" cx={ox} cy={oy} r={2 * s} />
        <circle className="petal alt" cx={ox + 9 * s} cy={oy - 5 * s} r={2.6 * s} />
        <circle className="petal alt" cx={ox - 8 * s} cy={oy + 6 * s} r={2.6 * s} />
      </g>,
    );
    else if (kind === 'bells') out.push(<Bells key={i} x={x} y={y} a={a - 10 * side} flip={side} size={s} />);
  });
  return (
    <>
      <P className="leaf-line" d={`M${p0[0]} ${p0[1]} Q${c[0]} ${c[1]} ${p1[0]} ${p1[1]}`} />
      {out}
    </>
  );
}

// A leafy sprig with a couple of small blooms; used as a section divider.
export function Sprig({ className = '' }) {
  return (
    <svg className={`drawing sprig ${className}`} viewBox="0 0 240 40" aria-hidden="true">
      <P className="leaf-line" d="M8 22 C50 18 80 24 104 20 M136 20 C160 24 190 18 232 22" />
      <P className="leaf-line" d="M30 20 C26 12 34 8 38 12 C38 17 34 20 30 20 M52 21 C52 29 60 31 62 26 C60 22 56 21 52 21 M76 22 C72 14 80 10 84 14 C84 19 80 22 76 22 M164 22 C168 14 160 10 156 14 C156 19 160 22 164 22 M188 21 C188 29 180 31 178 26 C180 22 184 21 188 21 M210 20 C214 12 206 8 202 12 C202 17 206 20 210 20" />
      <circle className="petal" cx="120" cy="20" r="7" />
      <circle className="petal alt" cx="108" cy="26" r="4" />
      <circle className="petal alt" cx="132" cy="14" r="4" />
      <P d="M116 18 c2 -3 7 -2 7 2 c-1 4 -6 4 -7 0" />
    </svg>
  );
}

// A curved garland with blossoms and lily-of-the-valley that hugs a corner.
export function Branch({ className = '', flip = false }) {
  // Same style as the heading divider: a thin sage line with little loop
  // leaves and a terracotta/apricot dot cluster.
  const pattern = [
    [0.05, 'loop', 1], [0.14, 'loop', -1], [0.23, 'loop', 1], [0.32, 'loop', -1],
    [0.44, 'dots', 1],
    [0.56, 'loop', 1], [0.65, 'loop', -1], [0.74, 'loop', 1], [0.83, 'loop', -1],
    [0.93, 'dots', -1, 0.7],
  ];
  return (
    <svg className={`drawing branch ${className}`} viewBox="0 0 200 200" style={flip ? { transform: 'scaleX(-1)' } : undefined} aria-hidden="true">
      <Vine p0={[8, 192]} c={[20, 30]} p1={[192, 12]} pattern={pattern} scale={1.5} />
    </svg>
  );
}

// Two interlocking wedding bands with width, one with a diamond.
function Band({ id }) {
  return (
    <>
      <path className="ring-fill" fillRule="evenodd" d="M-15 0 a15 13 0 1 0 30 0 a15 13 0 1 0 -30 0 Z M-11.5 0 a11.5 9.5 0 1 0 23 0 a11.5 9.5 0 1 0 -23 0 Z" />
      <ellipse pathLength="1000" className="ln" rx="15" ry="13" />
      <ellipse pathLength="1000" className="ln" rx="11.5" ry="9.5" />
      <P className="ring-shine" d={id === 'a' ? 'M-9 -9 C-6 -11 -2 -12 2 -12' : 'M5 -10 C8 -9 10 -7 12 -5'} />
    </>
  );
}

export function RingsIcon() {
  const ringA = 'translate(23 39) rotate(-14)';
  const ringB = 'translate(41 40) rotate(12)';
  return (
    <svg viewBox="0 0 64 64" className="drawing event-icon rings" aria-hidden="true">
      <defs>
        <clipPath id="ring-front"><rect x="28" y="40" width="14" height="18" /></clipPath>
      </defs>
      <g transform={ringA}>
        <Band id="a" />
        {/* diamond in its setting */}
        <path className="ring-fill" d="M-7 -23 L7 -23 L10 -19 L0 -9 L-10 -19 Z" />
        <P d="M-4 -12.5 L-2 -9 M4 -12.5 L2 -9" />
        <P d="M-7 -23 L7 -23 L10 -19 L0 -9 L-10 -19 Z M-10 -19 L10 -19 M-3 -23 L-4 -19 L0 -9 M3 -23 L4 -19 L0 -9" />
      </g>
      <g transform={ringB}><Band id="b" /></g>
      <g clipPath="url(#ring-front)"><g transform={ringA}><Band id="a" /></g></g>
      <P className="ring-shine" d="M46 12 L46 20 M42 16 L50 16 M52 22 L54 24" />
    </svg>
  );
}

export function GlassesIcon() {
  return (
    <svg viewBox="0 0 64 64" className="drawing event-icon" aria-hidden="true">
      <P d="M14 12 L26 14 L24 30 C23 36 15 36 13 30 Z M19 34 L17 52 M11 52 L23 53" />
      <P d="M50 12 L38 14 L40 30 C41 36 49 36 51 30 Z M45 34 L47 52 M41 53 L53 52" />
      <P d="M14 22 L25 23 M50 22 L39 23" />
      <P d="M30 8 L32 4 M34 9 L38 6 M28 10 L25 6" />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 64 64" className="drawing event-icon" aria-hidden="true">
      <P d="M32 54 C24 42 17 33 17 24 C17 15 24 9 32 9 C40 9 47 15 47 24 C47 33 40 42 32 54 Z" />
      <P d="M32 18 C36 18 38 21 38 24 C38 27 36 30 32 30 C28 30 26 27 26 24 C26 21 28 18 32 18 Z" />
      <P d="M22 57 C27 59 37 59 42 57" />
    </svg>
  );
}

// A little heart, drawn in one go.
export function Heart({ className = '' }) {
  return (
    <svg className={`drawing heart ${className}`} viewBox="0 0 40 36" aria-hidden="true">
      <P d="M20 33 C10 25 3 18 4 11 C5 4 14 2 19 9 C20 10 20 10 21 9 C26 2 35 4 36 11 C37 18 30 25 20 33 Z" />
    </svg>
  );
}
