// Every name, date, place and piece of text on the invitation lives here.
// Values marked PLACEHOLDER are guesses to replace with your real details.

export const content = {
  couple: { bride: 'Denisa', groom: 'Mirele', /* PLACEHOLDER: groom's name */ },
  // PLACEHOLDER: wedding date and time (local time, ISO format)
  weddingDate: '2027-06-19T16:00:00',
  dateLabel: '19 iunie 2027', // PLACEHOLDER
  city: 'Cluj-Napoca, România', // PLACEHOLDER
  rsvpDeadline: '1 mai 2027', // PLACEHOLDER

  intro: {
    title: 'Ne căsătorim!',
    text: 'Cu inimile pline de bucurie, vă invităm să fiți alături de noi în ziua în care începem cea mai frumoasă poveste a vieții noastre.',
  },

  // PLACEHOLDER: godparents and parents. Leave a list empty to hide it.
  people: {
    caption: 'Alături de oamenii dragi sufletului nostru',
    godparents: ['Nume Naș & Nume Nașă'],
    parents: ['Părinții miresei', 'Părinții mirelui'],
  },

  // PLACEHOLDER: events. mapUrl can be any Google Maps link.
  events: [
    {
      title: 'Cununia religioasă',
      icon: 'ring',
      time: 'Sâmbătă, 19 iunie 2027, ora 16:00',
      venue: 'Numele bisericii',
      address: 'Strada Exemplu nr. 1, Cluj-Napoca',
      mapUrl: 'https://maps.google.com/?q=Cluj-Napoca',
    },
    {
      title: 'Petrecerea',
      icon: 'glass',
      time: 'Sâmbătă, 19 iunie 2027, ora 19:00',
      venue: 'Numele restaurantului',
      address: 'Strada Exemplu nr. 2, Cluj-Napoca',
      mapUrl: 'https://maps.google.com/?q=Cluj-Napoca',
    },
  ],

  rsvp: {
    title: 'Confirmare',
    text: 'Ne-ar bucura nespus să fiți alături de noi. Vă rugăm să ne confirmați prezența până la',
    // GUESS: menu options. Keys are saved in Firestore, labels are what guests see.
    menus: [
      { value: 'standard', label: 'Meniu standard' },
      { value: 'vegetarian', label: 'Meniu vegetarian' },
      { value: 'vegan', label: 'Meniu vegan' },
    ],
    maxChildren: 5,
    // GUESS: set to null to hide the transport question.
    transportQuestion: 'Doriți transport de la biserică la restaurant?',
    thanksYes: 'Mulțumim! Abia așteptăm să sărbătorim împreună.',
    thanksNo: 'Mulțumim că ne-ați anunțat. Ne veți lipsi!',
  },

  footer: 'Cu drag,',
};
