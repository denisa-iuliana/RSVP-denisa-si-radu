import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const RSVP_COLLECTION = 'rsvps';

/**
 * Turns the form state into the Firestore document shape shared with the admin page:
 * name, email?, phone?, attending, guests, children, plusOneName?, menu?,
 * transport?, allergies?, message?, createdAt.
 * Optional fields are left out when empty.
 */
export function buildRsvpDoc(form) {
  const trim = (v) => (v || '').trim();
  const attending = form.attending === 'yes';
  const doc = {
    name: trim(form.name),
    attending,
    // guests = everyone coming: adults (1 or 2) plus children. children is a subset of guests.
    guests: attending ? Number(form.guests) + Number(form.children) : 0,
    children: attending ? Number(form.children) : 0,
  };
  const optional = { email: trim(form.email), phone: trim(form.phone), message: trim(form.message) };
  if (attending) {
    doc.menu = form.menu;
    doc.transport = form.transport === 'yes';
    optional.allergies = trim(form.allergies);
    if (Number(form.guests) === 2) optional.plusOneName = trim(form.plusOneName);
  }
  for (const [key, value] of Object.entries(optional)) {
    if (value) doc[key] = value;
  }
  return doc;
}

export async function submitRsvp(form) {
  const doc = buildRsvpDoc(form);
  if (!isFirebaseConfigured) {
    if (import.meta.env.DEV) {
      console.warn('[rsvp] Firebase is not configured; this submission was not saved:', doc);
      await new Promise((r) => setTimeout(r, 400));
      return 'demo';
    }
    throw new Error('Firebase is not configured');
  }
  // addDoc waits for the server; without a limit a bad connection leaves the form on "sending" forever.
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('RSVP save timed out')), 15000));
  const ref = await Promise.race([
    addDoc(collection(db, RSVP_COLLECTION), { ...doc, createdAt: serverTimestamp() }),
    timeout,
  ]);
  return ref.id;
}
