// Games data. Each name/description holds three languages: en, fr, ar.

const initialGamesData = [
  {
    id: 'chess',
    name: { en: 'Chess', fr: 'Échecs', ar: 'شطرنج' },
    description: {
      en: 'Classic strategy game.',
      fr: 'Jeu de stratégie classique.',
      ar: 'لعبة استراتيجية كلاسيكية.',
    },
    status: 'available', // available | unavailable
  },
  {
    id: 'uno',
    name: { en: 'Uno', fr: 'Uno', ar: 'أونو' },
    description: {
      en: 'Fast-paced card game.',
      fr: 'Jeu de cartes rapide.',
      ar: 'لعبة ورق سريعة.',
    },
    status: 'available',
  },
];

export default initialGamesData;