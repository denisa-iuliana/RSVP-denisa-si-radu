import { useCallback, useState } from 'react';
import { content } from './content';
import { useCountdown } from './useCountdown';
import Reveal from './components/Reveal.jsx';
import {
  InkFilter, StringLights, Sprig, Branch, RingsIcon, GlassesIcon, Heart,
} from './components/Drawings.jsx';
import RsvpForm from './components/RsvpForm.jsx';
import Lightbox from './components/Lightbox.jsx';

const NAV = [
  { href: '#despre', label: 'Despre' },
  { href: '#poveste', label: 'Povestea' },
  { href: '#evenimente', label: 'Evenimente' },
  { href: '#confirmare', label: 'Confirmare' },
];

function Countdown() {
  const t = useCountdown(content.weddingDate);
  if (t.done) return <p className="countdown-done">Este ziua cea mare!</p>;
  const parts = [
    [t.days, 'zile'], [t.hours, 'ore'], [t.minutes, 'minute'], [t.seconds, 'secunde'],
  ];
  return (
    <div className="countdown" aria-label="Timp rămas până la nuntă">
      {parts.map(([n, label]) => (
        <div key={label} className="countdown-cell">
          <span className="countdown-num">{String(n).padStart(2, '0')}</span>
          <span className="countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Photo({ src, caption, year, i }) {
  const base = import.meta.env.BASE_URL;
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const url = src && (src.startsWith('http') ? src : base + src);
  const label = year ? `${caption}, ${year}` : caption;
  return (
    <>
      <figure
        className={`polaroid tilt-${i % 3}${url ? ' is-zoomable' : ''}`}
        {...(url && {
          role: 'button',
          tabIndex: 0,
          'aria-label': `Mărește fotografia: ${label}`,
          onClick: () => setOpen(true),
          onKeyDown: (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(true); }
          },
        })}
      >
        <span className="tape" aria-hidden="true" />
        <div className="polaroid-img">
          {url ? (
            <img src={url} alt={caption} loading="lazy" />
          ) : (
            <div className="polaroid-empty">
              <Heart />
              <span>fotografie în curând</span>
            </div>
          )}
        </div>
        <figcaption>
          {caption}
          {/* always reserve the year line so every frame is the same height */}
          <span className="polaroid-year">{year || '\u00a0'}</span>
        </figcaption>
      </figure>
      {open && <Lightbox src={url} alt={caption} caption={label} onClose={close} />}
    </>
  );
}

const ICONS = { ring: RingsIcon, glass: GlassesIcon };

export default function Invitation() {
  const { couple, people, story } = content;
  return (
    <>
      <InkFilter />
      <nav className="topnav">
        {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </nav>

      <header className="hero">
        <StringLights className="hero-lights" />
        <div className="hero-grid">
          <div className="hero-inner">
            <p className="hero-kicker">Vă invităm la nunta noastră</p>
            <h1 className="hero-names">
              {couple.bride} <span className="amp">&amp;</span> {couple.groom}
            </h1>
            <Sprig />
            <p className="hero-date">{content.dateLabel}</p>
            <p className="hero-place">{content.city}</p>
            <Countdown />
            <a className="btn btn-primary-sm" href="#confirmare">Confirmă prezența</a>
          </div>
          <Reveal className="hero-art">
            <img className="couple" src={import.meta.env.BASE_URL + 'images/couple-sketch.png'} alt="Denisa și Radu, desenați de mână, cu fețele din copilărie" />
          </Reveal>
        </div>
      </header>

      <main>
        <Reveal as="section" id="despre" className="section center about">
          <div className="narrow">
            <h2>{content.intro.title}</h2>
            <Sprig />
            <p className="lead">{content.intro.text}</p>
          </div>
          <div className="table-wrap">
            <img className="table-art" src={import.meta.env.BASE_URL + content.tableImage} alt="" loading="lazy" />
            <p className="hand table-caption">{content.tableCaption}</p>
          </div>
        </Reveal>

        <section id="poveste" className="section tinted with-branches">
          <Branch className="corner corner-left" />
          <Branch className="corner corner-right" flip />
          <Reveal className="narrow center">
            <h2>{story.title}</h2>
            <p className="muted">{story.text}</p>
          </Reveal>
          <Reveal className="polaroids">
            {story.photos.map((p, i) => <Photo key={i} i={i} {...p} />)}
          </Reveal>

          {(people.godparents.length > 0 || people.friends || people.parents.length > 0) && (
            <Reveal className="narrow center people" id="oameni">
              <h2 className="h-small">Oamenii dragi</h2>
              <p className="muted">{people.caption}</p>
              <div className="people-grid">
                {people.godparents.length > 0 && (
                  <div className="people-card">
                    <h3>Împreună cu nașii</h3>
                    {people.godparents.map((p) => <p key={p}>{p}</p>)}
                    {people.godparentsImage && (
                      <img className="people-art" src={import.meta.env.BASE_URL + people.godparentsImage} alt="" loading="lazy" />
                    )}
                  </div>
                )}
                {people.friends && (
                  <div className="people-card">
                    <h3>{people.friends.title}</h3>
                    {people.friends.image && (
                      <img className="people-art people-art-wide" src={import.meta.env.BASE_URL + people.friends.image} alt="" loading="lazy" />
                    )}
                  </div>
                )}
                {people.parents.length > 0 && (
                  <div className="people-card">
                    <h3>Și cu dragii noștri părinți</h3>
                    {people.parents.map((p) => <p key={p}>{p}</p>)}
                  </div>
                )}
              </div>
            </Reveal>
          )}
        </section>

        <section id="evenimente" className="section">
          <div className="narrow center">
            <h2>Evenimente</h2>
            <Sprig />
          </div>
          <Reveal className="events-card">
            {[...content.events, 'location'].map((e) => {
              if (e === 'location') {
                const l = content.location;
                return (
                  <div key="location" className="event-col event-location">
                    <p className="event-venue">{l.venue}</p>
                    {l.address && <p className="muted">{l.address}</p>}
                    <a className="btn btn-outline" href={l.mapUrl} target="_blank" rel="noreferrer">Vezi pe hartă</a>
                  </div>
                );
              }
              const Icon = ICONS[e.icon] || RingsIcon;
              return (
                <div key={e.title} className="event-col">
                  <Icon />
                  <h3>{e.title}</h3>
                  <p className="event-time">{e.date}<br /><span className="event-hour">{e.time}</span></p>
                </div>
              );
            })}
          </Reveal>
        </section>

        <section id="confirmare" className="section tinted">
          <Reveal className="narrow center">
            <h2>{content.rsvp.title}</h2>
            <Sprig />
            <p className="lead">{content.rsvp.text} <strong>{content.rsvpDeadline}</strong>.</p>
          </Reveal>
          <RsvpForm />
        </section>
      </main>

      <footer className="footer">
        <StringLights className="footer-lights" count={11} rows={1} sag={50} />
        <p className="footer-sign">{content.footer}</p>
        <p className="footer-names">{couple.bride} &amp; {couple.groom}</p>
        <p className="footer-date">18 · 09 · 2027</p>
      </footer>
    </>
  );
}
