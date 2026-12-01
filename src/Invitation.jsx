import { content } from './content';
import { useCountdown } from './useCountdown';
import Reveal from './components/Reveal.jsx';
import { Ornament, EventIcon } from './components/Ornament.jsx';
import RsvpForm from './components/RsvpForm.jsx';

const NAV = [
  { href: '#despre', label: 'Despre' },
  { href: '#oameni', label: 'Oamenii dragi' },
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

export default function Invitation() {
  const { couple, people } = content;
  return (
    <>
      <nav className="topnav">
        {NAV.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
      </nav>

      <header className="hero">
        <div className="hero-inner">
          <p className="hero-kicker">Vă invităm la nunta noastră</p>
          <h1 className="hero-names">
            {couple.bride} <span className="amp">&amp;</span> {couple.groom}
          </h1>
          <Ornament />
          <p className="hero-date">{content.dateLabel} · {content.city}</p>
          <Countdown />
          <a className="btn btn-light" href="#confirmare">Confirmă prezența</a>
        </div>
      </header>

      <main>
        <Reveal as="section" id="despre" className="section narrow center">
          <h2>{content.intro.title}</h2>
          <Ornament />
          <p className="lead">{content.intro.text}</p>
        </Reveal>

        {(people.godparents.length > 0 || people.parents.length > 0) && (
          <section id="oameni" className="section tinted">
            <Reveal className="narrow center">
              <h2>Oamenii dragi</h2>
              <p className="muted">{people.caption}</p>
              <div className="people-grid">
                {people.godparents.length > 0 && (
                  <div className="people-card">
                    <h3>Împreună cu nașii</h3>
                    {people.godparents.map((p) => <p key={p}>{p}</p>)}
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
          </section>
        )}

        <section id="evenimente" className="section">
          <div className="narrow center">
            <h2>Evenimentele</h2>
            <Ornament />
          </div>
          <div className="events">
            {content.events.map((e) => (
              <Reveal key={e.title} className="event-card">
                <EventIcon type={e.icon} />
                <h3>{e.title}</h3>
                <p className="event-time">{e.time}</p>
                <p className="event-venue">{e.venue}</p>
                {e.address && <p className="muted">{e.address}</p>}
                <a className="btn btn-outline" href={e.mapUrl} target="_blank" rel="noreferrer">Vezi pe hartă</a>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="confirmare" className="section tinted">
          <Reveal className="narrow center">
            <h2>{content.rsvp.title}</h2>
            <Ornament />
            <p className="lead">{content.rsvp.text} <strong>{content.rsvpDeadline}</strong>.</p>
          </Reveal>
          <RsvpForm />
        </section>
      </main>

      <footer className="footer">
        <p className="muted">{content.footer}</p>
        <p className="footer-names">{couple.bride} &amp; {couple.groom}</p>
      </footer>
    </>
  );
}
