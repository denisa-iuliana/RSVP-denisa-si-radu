import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Invitation from './Invitation.jsx';
import { isFirebaseConfigured } from './firebase';

// Loaded only when someone opens /admin, so guests never download the auth code.
const AdminPage = lazy(() => import('./admin/AdminPage.jsx'));

function Admin() {
  if (!isFirebaseConfigured) {
    return <p style={{ padding: '3rem 16px', textAlign: 'center' }}>Firebase is not configured yet. Fill in .env.local (see README).</p>;
  }
  return (
    <Suspense fallback={<p style={{ padding: '3rem 16px', textAlign: 'center' }}>Loading…</p>}>
      <AdminPage />
    </Suspense>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Invitation />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Invitation />} />
      </Routes>
    </BrowserRouter>
  );
}
