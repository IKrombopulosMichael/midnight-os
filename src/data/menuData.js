// Menu data. Each text field (name, description) now holds three languages: en, fr, ar.

const initialMenuData = [
  {
    id: 'drinks',
    name: { en: 'Drinks', fr: 'Boissons', ar: 'مشروبات' },
    published: true,
    products: [
      {
        id: 'espresso',
        name: { en: 'Espresso', fr: 'Espresso', ar: 'إسبريسو' },
        price: 3.5,
        description: {
          en: 'Strong and simple.',
          fr: 'Fort et simple.',
          ar: 'قوي وبسيط.',
        },
        status: 'available',
      },
      {
        id: 'cappuccino',
        name: { en: 'Cappuccino', fr: 'Cappuccino', ar: 'كابتشينو' },
        price: 5.0,
        description: {
          en: 'Smooth espresso + milk.',
          fr: 'Espresso onctueux + lait.',
          ar: 'إسبريسو ناعم مع الحليب.',
        },
        status: 'available',
      },
    ],
  },
  {
    id: 'board-games',
    name: { en: 'Board Games', fr: 'Jeux de société', ar: 'ألعاب الطاولة' },
    published: true,
    products: [
      {
        id: 'chess',
        name: { en: 'Chess', fr: 'Échecs', ar: 'شطرنج' },
        price: 0,
        description: {
          en: 'Classic strategy game.',
          fr: 'Jeu de stratégie classique.',
          ar: 'لعبة استراتيجية كلاسيكية.',
        },
        status: 'available',
      },
    ],
  },
  {
    id: 'desserts',
    name: { en: 'Desserts', fr: 'Desserts', ar: 'حلويات' },
    published: false,
    products: [
      {
        id: 'chocolate-fondant',
        name: { en: 'Chocolate Fondant', fr: 'Fondant au chocolat', ar: 'فوندان الشوكولاتة' },
        price: 6.0,
        description: {
          en: 'Warm chocolate cake.',
          fr: 'Gâteau au chocolat chaud.',
          ar: 'كعكة شوكولاتة دافئة.',
        },
        status: 'comingsoon',
      },
    ],
  },
];

export default initialMenuData;