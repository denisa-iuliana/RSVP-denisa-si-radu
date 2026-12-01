import { useEffect, useMemo, useState } from 'react';
import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut, getAuth } from 'firebase/auth';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { app, db } from '../firebase';
import { COLUMNS, RSVP_COLLECTION } from './config';
import { formatValue, headcount } from './format';
import { downloadCsv } from './csv';
import './admin.css';

const auth = getAuth(app);
// Real access control is in firestore.rules; anyone else just gets "no access" from Firestore.
const isAdmin = (user) => !!user && user.emailVerified;

export default function AdminPage() {
  const [user, setUser] = useState(undefined); // undefined = still loading
  const [authError, setAuthError] = useState('');

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const signIn = async () => {
    setAuthError('');
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (e) {
      if (e.code !== 'auth/popup-closed-by-user') setAuthError(e.message);
    }
  };

  if (user === undefined) return <div className="adm-center">Loading…</div>;

  if (!user) {
    return (
      <div className="adm-center">
        <div className="adm-card">
          <h1>RSVP admin</h1>
          <p>Sign in to see guest responses.</p>
          <button className="adm-btn" onClick={signIn}>Sign in with Google</button>
          {authError && <p className="adm-error">{authError}</p>}
        </div>
      </div>
    );
  }

  if (!isAdmin(user)) {
    return (
      <div className="adm-center">
        <div className="adm-card">
          <h1>No access</h1>
          <p>{user.email} is not on the admin list.</p>
          <button className="adm-btn" onClick={() => signOut(auth)}>Sign out</button>
        </div>
      </div>
    );
  }

  return <Dashboard user={user} />;
}

function Dashboard({ user }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const q = query(collection(db, RSVP_COLLECTION), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => {
        setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        setLoading(false);
      },
      (e) => {
        setError(e.code === 'permission-denied'
          ? 'No access. This Google account is not in the admins list in Firestore (or the rules are not deployed yet).'
          : e.message);
        setLoading(false);
      }
    );
  }, []);

  const totals = useMemo(() => {
    const yes = rows.filter((r) => r.attending);
    const menus = {};
    for (const r of yes) {
      const m = r.menu || 'not set';
      menus[m] = (menus[m] || 0) + headcount(r);
    }
    return {
      responses: rows.length,
      yes: yes.length,
      no: rows.length - yes.length,
      people: yes.reduce((n, r) => n + headcount(r), 0),
      children: yes.reduce((n, r) => n + (Number(r.children) || 0), 0),
      shuttle: yes.filter((r) => r.transport).reduce((n, r) => n + headcount(r), 0),
      menus,
    };
  }, [rows]);

  const visible = useMemo(() => {
    const s = search.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter === 'yes' && !r.attending) return false;
      if (filter === 'no' && r.attending) return false;
      if (!s) return true;
      return COLUMNS.some((c) => formatValue(r[c.key], c.type).toLowerCase().includes(s));
    });
  }, [rows, filter, search]);

  const exportCsv = () => {
    const date = new Date().toISOString().slice(0, 10);
    downloadCsv(visible, COLUMNS, `rsvps-${filter}-${date}.csv`);
  };

  return (
    <div className="adm">
      <header className="adm-head">
        <h1>RSVP responses</h1>
        <div className="adm-user">
          <span>{user.email}</span>
          <button className="adm-btn adm-btn-ghost" onClick={() => signOut(auth)}>Sign out</button>
        </div>
      </header>

      {error && <p className="adm-error">{error}</p>}

      <section className="adm-stats">
        <Stat label="Responses" value={totals.responses} />
        <Stat label="Attending" value={totals.yes} />
        <Stat label="Declined" value={totals.no} />
        <Stat label="Total guests" value={totals.people} />
        <Stat label="Children" value={totals.children} />
        <Stat label="Shuttle seats" value={totals.shuttle} />
      </section>

      {Object.keys(totals.menus).length > 0 && (
        <p className="adm-menus">
          Menus (people):{' '}
          {Object.entries(totals.menus).map(([m, n]) => (
            <span key={m} className="adm-chip">{m}: {n}</span>
          ))}
        </p>
      )}

      <div className="adm-tools">
        <div className="adm-seg" role="group" aria-label="Filter">
          {[['all', 'All'], ['yes', 'Attending'], ['no', 'Declined']].map(([k, l]) => (
            <button key={k} className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}>{l}</button>
          ))}
        </div>
        <input
          className="adm-search"
          type="search"
          placeholder="Search name, email, allergies…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="adm-btn" onClick={exportCsv} disabled={!visible.length}>
          Export CSV ({visible.length})
        </button>
      </div>

      {loading ? (
        <p>Loading responses…</p>
      ) : visible.length === 0 ? (
        <p className="adm-empty">No responses{rows.length ? ' match this filter' : ' yet'}.</p>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>{COLUMNS.map((c) => <th key={c.key}>{c.label}</th>)}</tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className={r.attending ? 'yes' : 'no'}>
                  {COLUMNS.map((c) => (
                    <td key={c.key} data-label={c.label}>{formatValue(r[c.key], c.type)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="adm-stat">
      <div className="adm-stat-value">{value}</div>
      <div className="adm-stat-label">{label}</div>
    </div>
  );
}
