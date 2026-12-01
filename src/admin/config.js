// ---- Admin page settings -------------------------------------------------
// Change these if the guest form uses different names.

// Firestore collection the guest form writes to.
export const RSVP_COLLECTION = 'rsvps';

// Who counts as an admin is decided by Firestore (the "admins" collection, see
// firestore.rules), so no email address lives in this code or the built site.

// Columns shown in the table, in order. `key` is the Firestore field name.
// Any extra field found in the data is still included in the CSV export.
export const COLUMNS = [
  { key: 'name', label: 'Name' },
  { key: 'attending', label: 'Attending', type: 'bool' },
  { key: 'guests', label: 'Guests', type: 'number' },
  { key: 'children', label: 'Children', type: 'number' },
  { key: 'plusOneName', label: 'Plus one' },
  { key: 'menu', label: 'Menu' },
  { key: 'allergies', label: 'Allergies' },
  { key: 'transport', label: 'Shuttle', type: 'bool' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'message', label: 'Message' },
  { key: 'createdAt', label: 'Submitted', type: 'date' },
];
