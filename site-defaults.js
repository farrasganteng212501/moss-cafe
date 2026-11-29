/**
 * Moss Café — Default Content & Appearance Configuration
 * Digunakan bersama oleh index.html dan admin.html.
 * Jika Firestore `settings/site` sudah disimpan dari Admin, nilainya akan menimpa default ini.
 */
export const DEFAULT_SITE_CONFIG = {
  theme: {
    bgIvory: '#FAF6F0',
    bgCream: '#F3EDE3',
    bgMoss: '#2E3E26',
    textInk: '#1F241B',
    serifFont: 'Cormorant Garamond'
  },
  brand: {
    nameRegular: 'Moss',
    nameItalic: 'Café',
    pageTitle: 'Moss Café — Coffee, Bakery & Plants',
    copyright: '© 2026 Moss Café. All rights reserved.'
  },
  hero: {
    eyebrow: 'COFFEE • BAKERY • PLANTS',
    description: 'A calm café with good coffee, fresh bakes and plenty of green.',
    primaryBtn: 'Visit Menu',
    secondaryBtn: 'Our Space',
    image: 'assets/hero-cafe.jpg'
  },
  features: [
    'Specialty Coffee',
    'Fresh Bakes',
    'Indoor Greenery',
    'Cozy Seating'
  ],
  bakery: {
    eyebrow: "Today's Favorites",
    titleRegular: 'Bakery',
    titleItalic: 'Picks',
    archImage: 'assets/interior-arch.jpg',
    items: [
      {
        title: 'Pistachio Cake',
        meta: 'Rp 58k • Roasted Bronte pistachio & mascarpone',
        image: 'assets/bakery-pistachio.jpg'
      },
      {
        title: 'Almond Croissant',
        meta: 'Rp 46k • Twice-baked butter pastry & frangipane',
        image: 'assets/bakery-croissant.jpg'
      },
      {
        title: 'Blueberry Tart',
        meta: 'Rp 54k • Vanilla bean custard & fresh berries',
        image: 'assets/bakery-blueberry.jpg'
      },
      {
        title: 'Honey Almond Croissant',
        meta: 'Rp 48k • Wildflower honey glaze & toasted flakes',
        image: 'assets/bakery-croissant.jpg'
      },
      {
        title: 'Berry Vanilla Galette',
        meta: 'Rp 52k • Flaky pastry crust & Madagascar vanilla',
        image: 'assets/bakery-blueberry.jpg'
      },
      {
        title: 'Matcha Pistachio Slice',
        meta: 'Rp 62k • Ceremonial Uji matcha & pistachio cream',
        image: 'assets/bakery-pistachio.jpg'
      }
    ]
  },
  banner: {
    eyebrow: 'More Than a Café',
    titleLine1: 'Coffee, Bakes',
    titleLine2: '& Green Vibes.',
    description: 'Slow mornings steeped in single-origin espresso, warm laminated pastry, and sunlit leaves.',
    buttonText: 'Explore Full Menu',
    image: 'assets/banner-latte.jpg'
  },
  menuHeader: {
    eyebrow: 'Seasonal Selections',
    titleRegular: 'Our',
    titleItalic: 'Menu',
    description: 'Small-batch roasted beans and pastries baked fresh every morning at 06:30.'
  },
  about: {
    eyebrow: 'Our Philosophy',
    titleRegular: 'A quiet sanctuary of',
    titleItalic: 'sunlight & craft',
    paragraph1: 'Born from a love for unhurried mornings and botanical living, Moss Café pairs thoughtfully sourced Arabica beans with laminated pastries and over forty varieties of indoor greenery.',
    paragraph2: 'Whether you drop in for a quick cortado by the window or settle into our arched reading nook for the afternoon, every corner is designed to let you breathe a little slower.',
    stats: [
      { value: '100%', label: 'Single-origin Arabica' },
      { value: '06:30', label: 'Baked fresh daily' },
      { value: '40+', label: 'Indoor plant varieties' }
    ]
  },
  contact: {
    eyebrow: 'Visit Moss Café',
    titleRegular: 'Find your',
    titleItalic: 'calm corner',
    description: 'Walk-ins are always welcome. For weekend brunch or group tables, reserve ahead so we can save your sunlit spot.',
    weekdayHours: '07:30 – 19:00',
    weekendHours: '08:00 – 20:00',
    lastOrderNote: 'Last kitchen & bakery order 30 minutes before closing.',
    addressLine1: 'Jl. Kemang Botanical No. 18',
    addressLine2: 'Jakarta Selatan, 12730',
    phone: '+62 21 5550 1842',
    email: 'hello@mosscafe.id',
    instagram: '@mosscafe.botanical'
  }
};

export const DEFAULT_MENU_ITEMS = [
  { category: 'coffee', name: 'Moss Signature Oat Latte', price: 'Rp 48k', desc: 'Double ristretto, velvety oat milk, subtle hint of toasted cardamom.', badge: 'House Favorite' },
  { category: 'coffee', name: 'Flat White', price: 'Rp 42k', desc: 'Silky micro-foam poured over our seasonal washed Arabica blend.', badge: '' },
  { category: 'coffee', name: 'Manual Pour-Over V60', price: 'Rp 52k', desc: 'Rotating single-origin beans — bright floral notes with honey finish.', badge: '' },
  { category: 'coffee', name: 'Iced Honey Espresso Tonic', price: 'Rp 49k', desc: 'Crisp botanical tonic, raw forest honey, and fresh rosemary sprig.', badge: '' },
  { category: 'coffee', name: 'Cappuccino', price: 'Rp 42k', desc: 'Balanced espresso, steamed fresh milk, rich creamy foam.', badge: '' },
  { category: 'coffee', name: 'Cold Brew Concentrate', price: 'Rp 45k', desc: 'Steeped 18 hours for smooth cocoa and roasted hazelnut clarity.', badge: '' },
  { category: 'matcha', name: 'Ceremonial Uji Matcha Latte', price: 'Rp 54k', desc: 'Stone-ground first-harvest Kyoto matcha whisked with creamy milk.', badge: 'Best Seller' },
  { category: 'matcha', name: 'Pistachio Cream Matcha', price: 'Rp 58k', desc: 'Iced ceremonial matcha crowned with whipped roasted pistachio foam.', badge: '' },
  { category: 'matcha', name: 'Hojicha Roasted Latte', price: 'Rp 48k', desc: 'Warm nutty roasted green tea with lightly caramelized cane sugar.', badge: '' },
  { category: 'matcha', name: 'Yuzu Chamomile Cooler', price: 'Rp 46k', desc: 'Cold-steeped chamomile blossoms, sparkling water, and Japanese yuzu.', badge: '' },
  { category: 'bakery', name: 'Pistachio Layer Cake', price: 'Rp 58k', desc: 'Light sponge layered with roasted pistachio cream and crushed nuts.', badge: "Today's Pick" },
  { category: 'bakery', name: 'Almond Croissant', price: 'Rp 46k', desc: 'French butter croissant filled with almond frangipane and toasted flakes.', badge: '' },
  { category: 'bakery', name: 'Blueberry Vanilla Tart', price: 'Rp 54k', desc: 'Crisp pâte sucrée shell, Madagascar vanilla custard, fresh blueberries.', badge: '' },
  { category: 'bakery', name: 'Cardamom Morning Bun', price: 'Rp 38k', desc: 'Soft brioche spiral brushed with browned butter and ground cardamom.', badge: '' },
  { category: 'bakery', name: 'Sea Salt Pain au Chocolat', price: 'Rp 44k', desc: 'Flaky laminated pastry folded around 70% dark Valrhona batons.', badge: '' },
  { category: 'bakery', name: 'Sourdough Country Toast', price: 'Rp 55k', desc: 'Whipped cultured butter, seasonal berry compote, or smashed avocado.', badge: '' }
];

export function mergeSiteConfig(remote = {}) {
  return {
    theme: { ...DEFAULT_SITE_CONFIG.theme, ...(remote.theme || {}) },
    brand: { ...DEFAULT_SITE_CONFIG.brand, ...(remote.brand || {}) },
    hero: { ...DEFAULT_SITE_CONFIG.hero, ...(remote.hero || {}) },
    features: Array.isArray(remote.features) && remote.features.length === 4
      ? remote.features
      : [...DEFAULT_SITE_CONFIG.features],
    bakery: {
      ...DEFAULT_SITE_CONFIG.bakery,
      ...(remote.bakery || {}),
      items: Array.isArray(remote.bakery?.items) && remote.bakery.items.length > 0
        ? remote.bakery.items
        : DEFAULT_SITE_CONFIG.bakery.items.map(i => ({ ...i }))
    },
    banner: { ...DEFAULT_SITE_CONFIG.banner, ...(remote.banner || {}) },
    menuHeader: { ...DEFAULT_SITE_CONFIG.menuHeader, ...(remote.menuHeader || {}) },
    about: {
      ...DEFAULT_SITE_CONFIG.about,
      ...(remote.about || {}),
      stats: Array.isArray(remote.about?.stats) && remote.about.stats.length === 3
        ? remote.about.stats
        : DEFAULT_SITE_CONFIG.about.stats.map(s => ({ ...s }))
    },
    contact: { ...DEFAULT_SITE_CONFIG.contact, ...(remote.contact || {}) }
  };
}

