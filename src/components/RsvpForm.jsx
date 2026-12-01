import { useState } from 'react';
import { content } from '../content';
import { submitRsvp } from '../rsvp';

const initial = {
  attending: '', name: '', email: '', phone: '',
  guests: '1', plusOneName: '', children: '0',
  menu: '', transport: '', allergies: '', message: '',
};

function validate(f) {
  const errors = {};
  if (!f.attending) errors.attending = 'Vă rugăm să alegeți un răspuns.';
  if (!f.name.trim()) errors.name = 'Vă rugăm să completați numele.';
  if (f.email.trim() && !/^\S+@\S+\.\S+$/.test(f.email.trim())) errors.email = 'Adresa de email nu pare corectă.';
  if (f.attending === 'yes') {
    if (f.guests === '2' && !f.plusOneName.trim()) errors.plusOneName = 'Vă rugăm să completați numele partenerului.';
    if (!f.menu) errors.menu = 'Vă rugăm să alegeți meniul.';
    if (content.rsvp.transportQuestion && !f.transport) errors.transport = 'Vă rugăm să alegeți un răspuns.';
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

export default function RsvpForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | done | failed
  const { rsvp } = content;
  const yes = form.attending === 'yes';

  const set = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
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

  return (
    <form className="rsvp-card" onSubmit={onSubmit} noValidate>
      <Field error={errors.attending}>
        <span className="field-title">Veți participa?</span>
        <div className="choices">
          <Choice name="attending" value="yes" current={form.attending} onChange={set}>Da, cu drag!</Choice>
          <Choice name="attending" value="no" current={form.attending} onChange={set}>Din păcate, nu pot</Choice>
        </div>
      </Field>

      <Field label="Numele dumneavoastră" htmlFor="name" error={errors.name}>
        <input id="name" name="name" value={form.name} onChange={set} autoComplete="name" />
      </Field>

      <div className="row">
        <Field label="Email (opțional)" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" value={form.email} onChange={set} autoComplete="email" />
        </Field>
        <Field label="Telefon (opțional)" htmlFor="phone">
          <input id="phone" name="phone" type="tel" value={form.phone} onChange={set} autoComplete="tel" />
        </Field>
      </div>

      {yes && (
        <div className="attending-fields">
          <div className="row">
            <Field label="Număr de persoane" htmlFor="guests">
              <select id="guests" name="guests" value={form.guests} onChange={set}>
                <option value="1">O persoană</option>
                <option value="2">Două persoane</option>
              </select>
            </Field>
            <Field label="Veniți cu copii?" htmlFor="children">
              <select id="children" name="children" value={form.children} onChange={set}>
                <option value="0">Nu</option>
                {Array.from({ length: rsvp.maxChildren }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n === 1 ? '1 copil' : `${n} copii`}</option>
                ))}
              </select>
            </Field>
          </div>

          {form.guests === '2' && (
            <Field label="Numele partenerului" htmlFor="plusOneName" error={errors.plusOneName}>
              <input id="plusOneName" name="plusOneName" value={form.plusOneName} onChange={set} />
            </Field>
          )}

          <Field label="Tip meniu" htmlFor="menu" error={errors.menu}>
            <select id="menu" name="menu" value={form.menu} onChange={set}>
              <option value="" disabled>Alegeți meniul</option>
              {rsvp.menus.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
            </select>
          </Field>

          {rsvp.transportQuestion && (
            <Field error={errors.transport}>
              <span className="field-title">{rsvp.transportQuestion}</span>
              <div className="choices">
                <Choice name="transport" value="yes" current={form.transport} onChange={set}>Da</Choice>
                <Choice name="transport" value="no" current={form.transport} onChange={set}>Nu</Choice>
              </div>
            </Field>
          )}

          <Field label="Alergii sau alte nevoi de care să știm?" htmlFor="allergies">
            <textarea id="allergies" name="allergies" rows="2" value={form.allergies} onChange={set} />
          </Field>
        </div>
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
