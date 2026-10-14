// Events data. Name/description hold three languages: en, fr, ar.

const initialEventsData = [
  {
    id: 'chess-tournament',
    name: { en: 'Chess Tournament', fr: 'Tournoi d’échecs', ar: 'بطولة شطرنج' },
    description: {
      en: 'Weekly chess tournament, all levels welcome.',
      fr: 'Tournoi d’échecs hebdomadaire, tous niveaux bienvenus.',
      ar: 'بطولة شطرنج أسبوعية، جميع المستويات مرحب بها.',
    },
    date: '2025-06-20',
    time: '20:00',
    status: 'upcoming', // upcoming | ongoing | past
  },
];

export default initialEventsData;