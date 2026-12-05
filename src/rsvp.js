import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const RSVP_COLLECTION = 'rsvps';

/**
 * Turns the form state into the Firestore document shape shared with the admin page:
 * name, attending, guests, persons?, children, companions?, menu?, transport?,
 * allergies?, email?, phone?, message?, createdAt.
 * persons = the guest plus companions (1-5); guests = persons + children.
 * companions = [{ name, menu }] for everyone after the guest.
 * Optional fields are left out when empty.
 */
export function buildRsvpDoc(form) {
  const trim = (v) => (v || '').trim();
  const attending = form.attending === 'yes';
  const doc = { name: trim(form.name), attending };
  if (attending) {
    const persons = Number(form.persons);
    const children = Number(form.children);
    doc.persons = persons;
    doc.guests = persons + children;
    doc.children = children;
    doc.menu = form.menu;
    if (form.companions.length) {
      doc.companions = form.companions.map((c) => ({ name: trim(c.name), menu: c.menu }));
    }
    doc.transport = form.transport === 'yes';
    doc.allergies = trim(form.allergies);
  } else {
    doc.guests = 0;
    doc.children = 0;
  }
  const optional = { email: trim(form.email), phone: trim(form.phone), message: trim(form.message) };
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
