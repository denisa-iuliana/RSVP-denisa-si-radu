import { useState } from 'react';
import { content } from '../content';
import { submitRsvp } from '../rsvp';

const initial = {
  attending: '', persons: '1', name: '', companions: [], children: '0',
  menu: '', email: '', phone: '', transport: '', allergies: '', message: '',
};

const emptyCompanion = { name: '', menu: '' };

function validate(f) {
  const errors = {};
  if (!f.attending) errors.attending = 'Vă rugăm să alegeți un răspuns.';
  if (!f.name.trim()) errors.name = 'Vă rugăm să completați numele și prenumele.';
  if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) errors.email = 'Adresa de email nu pare corectă.';
  if (f.attending === 'yes') {
    f.companions.forEach((c, i) => {
      if (!c.name.trim()) errors[`companionName${i}`] = 'Vă rugăm să completați numele și prenumele însoțitorului.';
      if (!c.menu) errors[`companionMenu${i}`] = 'Vă rugăm să alegeți meniul.';
    });
    if (!f.menu) errors.menu = 'Vă rugăm să alegeți meniul.';
    if (content.rsvp.transportQuestion && !f.transport) errors.transport = 'Vă rugăm să alegeți un răspuns.';
    if (!f.allergies.trim()) errors.allergies = 'Vă rugăm să completați (scrieți „nu” dacă nu aveți).';
  }
  return errors;
}

function Field({ label, error, hint, children, htmlFor }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      {label && <label htmlFor={htmlFor}>{label}</label>}
      {children}
      {hint && !error && <small className="hint">{hint}</small>}
      {error && <small className="error" role="alert">{error}</small>}
    </div>
  );
}

function Choice({ name, value, current, onChange, children }) {
  return (
    <label className={`choice ${current === value ? 'is-selected' : ''}`}>
      <input type="radio" name={name} value={value} checked={current === value} onChange={onChange} />
      <span>{children}</span>
    </label>
  );
}

function MenuSelect({ id, name, value, onChange }) {
  return (
    <select id={id} name={name} value={value} onChange={onChange}>
      <option value="" disabled>Alegeți meniul</option>
      {content.rsvp.menus.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
    </select>
  );
}

export default function RsvpForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | failed
  const { rsvp } = content;
  const yes = form.attending === 'yes';

  const clearError = (key) => {
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const set = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    clearError(name);
  };

  // Number of people: the guest plus (n - 1) companions, each with a name and a menu.
  const setPersons = (e) => {
    const n = Number(e.target.value);
    setForm((f) => ({
      ...f,
      persons: e.target.value,
      companions: Array.from({ length: n - 1 }, (_, i) => f.companions[i] || emptyCompanion),
    }));
  };

  const setCompanion = (i, key) => (e) => {
    const { value } = e.target;
    setForm((f) => ({
      ...f,
      companions: f.companions.map((c, j) => (j === i ? { ...c, [key]: value } : c)),
    }));
    clearError(key === 'name' ? `companionName${i}` : `companionMenu${i}`);
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    try {
      await submitRsvp(form);
      setStatus('done');
    } catch (err) {
      console.error(err);
      setStatus('failed');
    }
  }

  if (status === 'done') {
    return (
      <div className="rsvp-card rsvp-thanks" role="status">
        <h3>{yes ? 'Invitația a fost confirmată' : 'Răspunsul a fost trimis'}</h3>
        <p>{yes ? rsvp.thanksYes : rsvp.thanksNo}</p>
        <button type="button" className="btn btn-outline" onClick={() => { setForm(initial); setStatus('idle'); }}>
          Trimite un alt răspuns
        </button>
      </div>
    );
  }

  const nameField = (
    <Field label="Numele și prenumele dumneavoastră" htmlFor="name" error={errors.name}>
      <input id="name" name="name" value={form.name} onChange={set} autoComplete="name" />
    </Field>
  );

  const contactFields = (
    <div className="row">
      <Field label="Email (opțional)" htmlFor="email" error={errors.email}>
        <input id="email" name="email" type="email" value={form.email} onChange={set} autoComplete="email" />
      </Field>
      <Field label="Telefon (opțional)" htmlFor="phone">
        <input id="phone" name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" />
      </Field>
    </div>
  );

  return (
    <form className="rsvp-card" onSubmit={onSubmit} noValidate>
      <Field error={errors.attending}>
        <span className="field-title">Veți participa?</span>
        <div className="choices">
          <Choice name="attending" value="yes" current={form.attending} onChange={set}>Da, cu drag!</Choice>
          <Choice name="attending" value="no" current={form.attending} onChange={set}>Din păcate, nu pot</Choice>
        </div>
      </Field>

      {yes ? (
        <div className="attending-fields">
          <Field label="Număr de persoane" htmlFor="persons">
            <select id="persons" name="persons" value={form.persons} onChange={setPersons}>
              {Array.from({ length: rsvp.maxPersons }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n === 1 ? '1 persoană' : `${n} persoane`}</option>
              ))}
            </select>
          </Field>

          {nameField}

          {form.companions.map((c, i) => (
            <Field
              key={`name${i}`}
              label={`Numele și prenumele însoțitorului ${i + 2}`}
              htmlFor={`companionName${i}`}
              error={errors[`companionName${i}`]}
            >
              <input id={`companionName${i}`} value={c.name} onChange={setCompanion(i, 'name')} />
            </Field>
          ))}

          <Field label="Veniți cu copii?" htmlFor="children">
            <select id="children" name="children" value={form.children} onChange={set}>
              <option value="0">Nu</option>
              {Array.from({ length: rsvp.maxChildren }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n === 1 ? 'Da, 1 copil' : `Da, ${n} copii`}</option>
              ))}
            </select>
          </Field>

          <div className={form.companions.length ? 'row menus' : undefined}>
            <Field label="Tip meniu" htmlFor="menu" error={errors.menu}>
              <MenuSelect id="menu" name="menu" value={form.menu} onChange={set} />
            </Field>
            {form.companions.map((c, i) => (
              <Field
                key={`menu${i}`}
                label={`Tip meniu însoțitor ${i + 2}`}
                htmlFor={`companionMenu${i}`}
                error={errors[`companionMenu${i}`]}
              >
                <MenuSelect id={`companionMenu${i}`} value={c.menu} onChange={setCompanion(i, 'menu')} />
              </Field>
            ))}
          </div>

          {contactFields}

          {rsvp.transportQuestion && (
            <Field error={errors.transport}>
              <span className="field-title">{rsvp.transportQuestion}</span>
              <div className="choices">
                <Choice name="transport" value="yes" current={form.transport} onChange={set}>Da</Choice>
                <Choice name="transport" value="no" current={form.transport} onChange={set}>Nu</Choice>
              </div>
            </Field>
          )}

          <Field
            label="Alergii sau alte nevoi de care să știm?"
            htmlFor="allergies"
            error={errors.allergies}
            hint="Dacă nu aveți, scrieți „nu”."
          >
            <textarea id="allergies" name="allergies" rows="2" value={form.allergies} onChange={set} />
          </Field>
        </div>
      ) : (
        <>
          {nameField}
          {contactFields}
        </>
      )}

      <Field label="Un mesaj pentru noi (opțional)" htmlFor="message">
        <textarea id="message" name="message" rows="3" value={form.message} onChange={set} />
      </Field>

      {Object.values(errors).some(Boolean) && (
        <p className="error center" role="alert">Vă rugăm să verificați câmpurile marcate.</p>
      )}
      {status === 'failed' && (
        <p className="error center" role="alert">Nu am putut trimite răspunsul. Vă rugăm să încercați din nou.</p>
      )}

      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Se trimite…' : 'Trimite răspunsul'}
      </button>
    </form>
  );
}
