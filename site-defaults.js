/**
 * Elsha78 Café — Default Content & Appearance Configuration
 * Konsep: Kuliner Khas Palembang (Pempek/Tekwan), Kopi & Softdrink, Live Band, & Pojok Service Centre.
 * Digunakan bersama oleh index.html dan admin.html.
 */
export const DEFAULT_SITE_CONFIG = {
  theme: {
    bgIvory: '#FDF8F3',
    bgCream: '#F5E8DC',
    bgMoss: '#8E442D',
    textInk: '#2B1D17',
    serifFont: 'DM Serif Display'
  },
  brand: {
    nameRegular: 'Elsha78',
    nameItalic: 'Café',
    pageTitle: 'Elsha78 Café — Pempek, Tekwan, Softdrink, Live Band & Service Centre',
    copyright: '© 2026 Elsha78 Café. All rights reserved.'
  },
  hero: {
    eyebrow: 'PEMPEK / TEKWAN • SOFTDRINK • LIVE BAND • SERVICE CENTRE',
    description: 'Tempat nongkrong yang asik buat ngumpul dan seru-seruan bareng teman, keluarga, maupun sejawat. Nikmati hidangan kuliner khas Palembang ditemani penampilan Live Band, plus pojok Service Centre profesional untuk HP, laptop, komputer, tablet & gadget lainnya.',
    primaryBtn: 'Lihat Menu',
    secondaryBtn: 'Ruang & Live Band',
    image: 'assets/elsha-hero.jpg'
  },
  features: [
    'Pempek & Tekwan',
    'Kopi & Softdrink',
    'Live Band',
    'Service Centre'
  ],
  bakery: {
    eyebrow: 'Favorit Pengunjung',
    titleRegular: 'Kuliner',
    titleItalic: 'Andalan',
    archImage: 'assets/elsha-interior.jpg',
    items: [
      {
        title: 'Pempek Kapal Selam',
        meta: 'Rp 28k • Ikan tenggiri asli, telur utuh & kuah cuko kental',
        image: 'assets/food-pempek.jpg'
      },
      {
        title: 'Es Kacang Merah',
        meta: 'Rp 20k • Kacang merah empuk, es serut, gula aren & santan segar',
        image: 'assets/food-es-kacang.jpg'
      },
      {
        title: 'Es Kopi Susu Elsha78',
        meta: 'Rp 24k • Espresso house blend, susu creamy & gula aren',
        image: 'assets/banner-latte.jpg'
      },
      {
        title: 'Pempek Mix Platter',
        meta: 'Rp 48k • Paket kapal selam, lenjer, adaan & kulit untuk sharing',
        image: 'assets/food-pempek.jpg'
      },
      {
        title: 'Es Kacang Merah Spesial',
        meta: 'Rp 24k • Tambahan susu kental manis & topping alpukat segar',
        image: 'assets/food-es-kacang.jpg'
      },
      {
        title: 'Live Band & Service Corner',
        meta: 'Nongkrong santai sambil tunggu gadget beres ditangani ahli',
        image: 'assets/elsha-interior.jpg'
      }
    ]
  },
  banner: {
    eyebrow: 'Lebih Dari Sekadar Kafe',
    titleLine1: 'Kuliner Palembang,',
    titleLine2: 'Live Band & Service.',
    description: 'Nongkrong santai sambil nikmati pempek hangat, dengar live musik akustik, dan tunggu gadget Anda beres ditangani teknisi profesional.',
    buttonText: 'Jelajahi Menu & Layanan',
    image: 'assets/banner-latte.jpg'
  },
  menuHeader: {
    eyebrow: 'Pilihan Spesial Elsha78',
    titleRegular: 'Menu &',
    titleItalic: 'Layanan',
    description: 'Hidangan khas Palembang autentik, minuman segar untuk nongkrong, hingga layanan perbaikan gadget profesional.'
  },
  about: {
    eyebrow: 'Tentang Elsha78 Café',
    titleRegular: 'Nongkrong asik,',
    titleItalic: 'musik & solusi gadget',
    paragraph1: 'Elsha78 Café hadir sebagai tempat kumpul yang hangat untuk teman, keluarga, dan rekan kerja. Kami menyajikan kuliner khas Palembang dari ikan tenggiri pilihan lengkap dengan cuko autentik, aneka kopi, dan softdrink segar.',
    paragraph2: 'Sambil melepas penat ditemani alunan Live Band, Anda juga bisa memanfaatkan pojok Service Centre kami untuk perbaikan HP, laptop, komputer, tablet, maupun perangkat lainnya — ditangani langsung oleh teknisi berpengalaman.',
    stats: [
      { value: '100%', label: 'Ikan Tenggiri Asli' },
      { value: 'Live', label: 'Band & Akustik Rutin' },
      { value: 'Pro', label: 'Teknisi Service Centre' }
    ]
  },
  contact: {
    eyebrow: 'Kunjungi Elsha78 Café',
    titleRegular: 'Booking meja atau',
    titleItalic: 'service gadget',
    description: 'Datang langsung untuk nongkrong, reservasi meja keluarga & grup, atau booking antrean pojok Service Centre biar tidak perlu menunggu lama.',
    weekdayHours: '10:00 – 22:00',
    weekendHours: '10:00 – 23:30',
    lastOrderNote: 'Live Band mulai pukul 19:30 WIB. Service Centre buka setiap hari s/d 21:00 WIB.',
    addressLine1: 'Jl. Elsha78 Utama No. 78',
    addressLine2: 'Indonesia',
    phone: '+62 812-7878-0078',
    email: 'hello@elsha78cafe.id',
    instagram: '@elsha78.cafe'
  }
};

export const DEFAULT_MENU_ITEMS = [
  // Kategori 'bakery' = Kuliner Khas Palembang
  { category: 'bakery', name: 'Pempek Kapal Selam', price: 'Rp 28k', desc: 'Pempek ikan tenggiri isi telur ayam utuh, disajikan dengan cuko pedas-manis & timun segar.', badge: 'Best Seller' },
  { category: 'bakery', name: 'Pempek Lenjer Besar', price: 'Rp 24k', desc: 'Pempek lenjer renyah di luar, kenyal gurih di dalam, cocok untuk dimakan rame-rame.', badge: '' },
  { category: 'bakery', name: 'Pempek Adaan & Kulit (Isi 4)', price: 'Rp 26k', desc: 'Perpaduan pempek bulat gurih santan dan pempek kulit crispy khas Palembang.', badge: 'Favorit' },
  { category: 'bakery', name: 'Tekwan Udang Asli', price: 'Rp 25k', desc: 'Bakso ikan tenggiri lembut dengan kuah kaldu udang hangat, soun, bengkuang & jamur kuping.', badge: 'Andalan' },
  { category: 'bakery', name: 'Model Ikan Palembang', price: 'Rp 26k', desc: 'Adonan ikan tenggiri isi tahu putih goreng dengan kuah kaldu udang ebi yang harum.', badge: '' },
  { category: 'bakery', name: 'Lenggang Panggang', price: 'Rp 30k', desc: 'Potongan pempek dipanggang bersama kocokan telur di atas daun pisang, disiram cuko kental.', badge: '' },
  { category: 'bakery', name: 'Mie Celor 78', price: 'Rp 28k', desc: 'Mie kuning tebal disiram kuah santan kental kaldu udang, tauge, telur rebus & bawang goreng.', badge: '' },
  { category: 'bakery', name: 'Pempek Mix Sharing Platter', price: 'Rp 48k', desc: 'Paket komplit isi kapal selam, lenjer, adaan & kulit — pas buat ngumpul bareng teman.', badge: 'Sharing' },

  // Kategori 'coffee' = Kopi & Softdrink
  { category: 'coffee', name: 'Es Kacang Merah Palembang', price: 'Rp 20k', desc: 'Kacang merah manis empuk dengan es serut lembut, sirup gula aren & santan gurih.', badge: 'Khas Palembang' },
  { category: 'coffee', name: 'Es Kopi Susu Elsha78', price: 'Rp 24k', desc: 'Espresso house blend, susu segar creamy, dan gula aren pilihan.', badge: 'Signature' },
  { category: 'coffee', name: 'Iced Americano / Café Latte', price: 'Rp 22k', desc: 'Pilihan kopi hitam segar atau latte lembut untuk teman nongkrong & kerja.', badge: '' },
  { category: 'coffee', name: 'Lychee / Lemon Squash', price: 'Rp 18k', desc: 'Softdrink soda segar dengan perasan lemon atau buah leci dingin menyegarkan.', badge: '' },
  { category: 'coffee', name: 'Es Teh Tarik / Thai Tea', price: 'Rp 18k', desc: 'Teh tarik creamy atau Thai tea aromatik disajikan dingin dengan es batu.', badge: '' },
  { category: 'coffee', name: 'Soda Gembira / Softdrink Dingin', price: 'Rp 16k', desc: 'Pilihan soda gembira, cola, sprite, atau fanta dingin untuk seru-seruan bareng.', badge: '' },

  // Kategori 'matcha' = Layanan Pojok Service Centre
  { category: 'matcha', name: 'Cek & Diagnosa Kerusakan Gadget', price: 'Gratis', desc: 'Konsultasi langsung dengan teknisi profesional untuk HP, laptop, PC & tablet Anda.', badge: 'Free Check' },
  { category: 'matcha', name: 'Service HP (Ganti LCD / Baterai / Konektor)', price: 'Mulai Rp 150k', desc: 'Perbaikan layar retak, baterai drop, mati total, hingga ganti port charger bergaransi.', badge: 'Fast Service' },
  { category: 'matcha', name: 'Service Laptop & Upgrade SSD / RAM', price: 'Mulai Rp 120k', desc: 'Bikin laptop lemot jadi ngebut kembali, ganti keyboard, thermal paste & cleaning kipas.', badge: 'Populer' },
  { category: 'matcha', name: 'Instal Ulang Windows / MacOS & Software', price: 'Rp 100k', desc: 'Instalasi OS bersih, driver lengkap, dan aplikasi produktivitas siap pakai.', badge: '' },
  { category: 'matcha', name: 'Service Komputer / PC & Rakit Ulang', price: 'Mulai Rp 150k', desc: 'Troubleshooting PC kantor/gaming, ganti komponen, dan perawatan rutin.', badge: '' },
  { category: 'matcha', name: 'Service Tablet & Perangkat Lainnya', price: 'Mulai Rp 150k', desc: 'Penanganan iPad, tablet Android, dan device elektronik lain oleh tenaga ahli.', badge: '' }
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
