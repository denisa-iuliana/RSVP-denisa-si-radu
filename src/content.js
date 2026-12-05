// Every name, date, place and piece of text on the invitation lives here.
// Values marked PLACEHOLDER are guesses to replace with your real details.

export const content = {
  couple: { bride: 'Denisa', groom: 'Radu' },
  // Wedding date and time: the countdown runs to the start of the ceremony (16:30).
  weddingDate: '2027-09-18T16:30:00',
  dateLabel: '18 septembrie 2027',
  city: 'Cireșul Sălbatic', // shown under the date at the top
  rsvpDeadline: '1 mai 2027', // PLACEHOLDER

  intro: {
    title: 'Ne căsătorim!',
    text: 'Cu inimile pline de bucurie, vă invităm să fiți alături de noi în ziua în care începem cea mai frumoasă poveste a vieții noastre.',
  },

  // Handwritten line under the long-table drawing.
  // Hand-drawn long table (file in public/images/).
  tableImage: 'images/long-table.png',
  tableCaption: 'o masă lungă, oameni dragi și multă bucurie',

  // Our photos. Put image files in public/photos/ and list them here, e.g.
  // { src: 'photos/noi-1.jpg', caption: 'Prima vacanță', year: '2016' }.
  // Photos are cropped to 4:5 (portrait) so every frame is the same size. Empty src shows a placeholder frame.
  story: {
    title: 'Povestea noastră',
    text: 'Câteva momente de-ale noastre, până ne vedem la masă.',
    photos: [
      { src: 'photos/cum-ne-am-cunoscut.jpg', caption: 'cum ne-am cunoscut', year: '2014' },
      { src: 'photos/cererea.jpg', caption: 'cererea', year: '2024' },
      { src: 'photos/noi-doi.jpg', caption: 'noi doi', year: 'Prezent' },
    ],
  },

  // PLACEHOLDER: parents. Leave a list empty to hide it.
  people: {
    caption: 'Alături de oamenii dragi sufletului nostru',
    godparents: ['Maria & Paul Rus'],
    parents: [],
    // Drawing shown under the godparents' names (file in public/images/).
    godparentsImage: 'images/friends-table.png',
    // Second card under the godparents. Set to null to hide it.
    friends: { title: 'Și familiile noastre', image: 'images/dancing-guests.png' },
  },

  // PLACEHOLDER: events. mapUrl can be any Google Maps link.
  events: [
    {
      title: 'Cununia religioasă',
      icon: 'ring',
      time: 'Sâmbătă, 18 septembrie 2027, ora 16:30',
      venue: 'Cireșul Sălbatic',
      address: 'Pădurea Lucianca, DN1A, comuna Butimanu, jud. Dâmbovița',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cire%C8%99ul%20S%C4%83lbatic%20P%C4%83durea%20Lucianca',
    },
    {
      title: 'Petrecerea',
      icon: 'glass',
      time: 'Sâmbătă, 18 septembrie 2027, ora 19:00',
      venue: 'Cireșul Sălbatic',
      address: 'Pădurea Lucianca, DN1A, comuna Butimanu, jud. Dâmbovița',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Cire%C8%99ul%20S%C4%83lbatic%20P%C4%83durea%20Lucianca',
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
