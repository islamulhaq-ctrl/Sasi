import type { DiagramId, IllustrationId } from '../types/book';

export interface IllustrationMeta {
  id: IllustrationId;
  src: string;
  title: string;
  subtitle: string;
  chapter: string;
  aspect: '3/4' | '4/3';
  kind: 'watercolor' | 'photo';
  pageRef: number;
}

export const ILLUSTRATIONS: Record<IllustrationId, IllustrationMeta> = {
  cover: {
    id: 'cover',
    src: '/src/assets/images/book_cover_sasi_iha_1798340999518.jpg',
    title: 'Bentang Ekologi Negeri Iha',
    subtitle: 'Hutan cengkeh, tanda sasi pada kelapa, dan teluk terumbu karang Pulau Seram.',
    chapter: 'Sampul Utama',
    aspect: '3/4',
    kind: 'watercolor',
    pageRef: 1,
  },
  darat: {
    id: 'darat',
    src: '/src/assets/images/sasi_darat_forest_1798341000965.jpg',
    title: 'Sasi Darat & Kebun Rempah',
    subtitle: 'Pohon pala, cengkeh, dan sagu yang dilindungi janur tanda sasi adat.',
    chapter: 'Bab 3 · Sasi Darat',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 32,
  },
  laut: {
    id: 'laut',
    src: '/src/assets/images/sasi_laut_reef_1798341001518.jpg',
    title: 'Penampang Ekosistem Sasi Laut',
    subtitle: 'Terumbu karang sehat, kerang lola, teripang, dan padang lamun di pesisir Negeri Iha.',
    chapter: 'Bab 4 · Sasi Laut',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 41,
  },
  sungai: {
    id: 'sungai',
    src: '/src/assets/images/sasi_sungai_watershed_1798341001826.jpg',
    title: 'Konservasi Sasi Sungai & Sagu',
    subtitle: 'Aliran sungai jernih di sela hutan sagu sebagai penyangga air tawar Huamual.',
    chapter: 'Bab 5 · Sasi Sungai',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 50,
  },
  ceremony: {
    id: 'ceremony',
    src: '/src/assets/images/titah_marinyo_ceremony_1798341002511.jpg',
    title: 'Prosesi Tutup Sasi & Titah Marinyo',
    subtitle: 'Musyawarah pemangku adat, Kewang, dan tiupan tahuri di pelataran Baileo.',
    chapter: 'Bab 7 · Prosesi & Titah',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 69,
  },
  fiqh: {
    id: 'fiqh',
    src: '/src/assets/images/fiqh_biah_ecology_1798341002722.jpg',
    title: 'Harmoni Fiqh al-Bi’ah & Sasi',
    subtitle: 'Refleksi etika lingkungan Islam yang berjumpa dengan kearifan bahari Maluku.',
    chapter: 'Bab 8 · Fiqh al-Bi’ah',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 77,
  },
  'photo-clove': {
    id: 'photo-clove',
    src: '/src/assets/images/photo_clove_harvest_1798342989102.jpg',
    title: 'Panen Rempah: Cengkeh & Pala Matang',
    subtitle: 'Kuncup cengkeh kering dan buah pala terbelah berfuli merah cerah di atas tikar pandan.',
    chapter: 'Galeri Foto · Sasi Darat',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 102,
  },
  'photo-coral': {
    id: 'photo-coral',
    src: '/src/assets/images/photo_coral_reef_live_1798342989944.jpg',
    title: 'Terumbu Karang & Kerang Lola Hidup',
    subtitle: 'Sinar matahari menembus perairan bening menyinari lola dan ikan karang muda.',
    chapter: 'Galeri Foto · Sasi Laut',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 103,
  },
  'photo-river': {
    id: 'photo-river',
    src: '/src/assets/images/photo_sago_river_live_1798342988689.jpg',
    title: 'Aliran Sungai Jernih di Hutan Sagu',
    subtitle: 'Kabut pagi keemasan menyelimuti rumpun sagu penjaga mata air Pulau Seram.',
    chapter: 'Galeri Foto · Sasi Sungai',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 104,
  },
  'photo-tahuri': {
    id: 'photo-tahuri',
    src: '/src/assets/images/photo_tahuri_shell_live_1798342990771.jpg',
    title: 'Kerang Tahuri & Anyaman Janur Sasi',
    subtitle: 'Dua penanda utama komunikasi adat: suara gema tahuri dan simpul daun kelapa muda.',
    chapter: 'Galeri Foto · Simbol Adat',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 105,
  },
  'photo-baileo': {
    id: 'photo-baileo',
    src: '/src/assets/images/photo_baileo_morning_1798342992095.jpg',
    title: 'Balai Musyawarah Baileo di Tepi Teluk',
    subtitle: 'Arsitektur kayu berukir beratap rumbia di bawah pohon beringin menjelang fajar.',
    chapter: 'Galeri Foto · Kelembagaan',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 106,
  },
  'photo-canoe': {
    id: 'photo-canoe',
    src: '/src/assets/images/photo_coastal_canoe_live_1798342992360.jpg',
    title: 'Perahu Semang di Atas Taman Karang',
    subtitle: 'Harmoni nelayan pesisir dengan perairan dangkal yang jernih di kaki perbukitan Huamual.',
    chapter: 'Galeri Foto · Pesisir',
    aspect: '4/3',
    kind: 'photo',
    pageRef: 107,
  },
  'kids-explore': {
    id: 'kids-explore',
    src: '/src/assets/images/kids_exploring_seram_1798345403277.jpg',
    title: 'Petualangan Ceria di Bukit Pulau Seram',
    subtitle: 'Dua sahabat kecil menjelajahi jalan setapak bunga sepatu menghadap teluk biru Negeri Iha.',
    chapter: 'Edisi Anak · Bab 1',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 13,
  },
  'kids-spice': {
    id: 'kids-spice',
    src: '/src/assets/images/kids_clove_nutmeg_1798345403205.jpg',
    title: 'Panen Rempah Ceria: Pala & Cengkeh',
    subtitle: 'Anak-anak Maluku tertawa membawa keranjang penuh buah pala berfuli merah dan cengkeh harum.',
    chapter: 'Edisi Anak · Bab 3',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 33,
  },
  'kids-coral': {
    id: 'kids-coral',
    src: '/src/assets/images/kids_coral_friends_1798345404620.jpg',
    title: 'Sahabat Lucu di Taman Karang Biru',
    subtitle: 'Penyu ramah, ikan badut, bintang laut, dan kerang lola bermandikan sinar matahari bawah laut.',
    chapter: 'Edisi Anak · Bab 4',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 40,
  },
  'kids-river': {
    id: 'kids-river',
    src: '/src/assets/images/kids_river_sago_1798345405129.jpg',
    title: 'Belajar di Tepi Sungai Sagu bersama Kewang',
    subtitle: 'Kewang yang ramah mengajak anak-anak mengamati ikan kecil di air zamrud dan capung biru.',
    chapter: 'Edisi Anak · Bab 5',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 49,
  },
  'kids-baileo': {
    id: 'kids-baileo',
    src: '/src/assets/images/kids_baileo_story_1798345405185.jpg',
    title: 'Cerita Hangat di Dalam Balai Baileo',
    subtitle: 'Anak-anak duduk rapi di tikar pandan mendengarkan kisah kerang tahuri saat senja tiba.',
    chapter: 'Edisi Anak · Bab 6',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 58,
  },
  'kids-janur': {
    id: 'kids-janur',
    src: '/src/assets/images/kids_janur_sasi_1798345423923.jpg',
    title: 'Pita Janur Sasi yang Berkibar Ramah',
    subtitle: 'Anyaman daun kelapa kuning cerah dikelilingi kupu-kupu dan kembang sepatu merah.',
    chapter: 'Edisi Anak · Bab 2 & 3',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 22,
  },
  'kids-planting': {
    id: 'kids-planting',
    src: '/src/assets/images/kids_planting_trees_1798345422884.jpg',
    title: 'Aksi Menanam Bibit Penjaga Bumi',
    subtitle: 'Anak-anak Muslim Maluku menanam bibit cengkeh dan bakau di dekat teluk dan masjid indah.',
    chapter: 'Edisi Anak · Bab 8 & 10',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 75,
  },
  'kids-tahuri': {
    id: 'kids-tahuri',
    src: '/src/assets/images/kids_marinyo_tahuri_1798345424776.jpg',
    title: 'Gema Merdu Tahuri di Langit Senja',
    subtitle: 'Marinyo meniup kerang tahuri memancarkan nada emas ke seluruh kampung pesisir.',
    chapter: 'Edisi Anak · Bab 7',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 67,
  },
  'kids-ar': {
    id: 'kids-ar',
    src: '/src/assets/images/kids_ar_book_magic_1798345425211.jpg',
    title: 'Keajaiban AR 3D di Atas Halaman Buku',
    subtitle: 'Dua anak kagum melihat miniatur Baileo, pohon kelapa, dan ikan karang melayang dari buku.',
    chapter: 'Edisi Anak · Bab 9 & 11',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 109,
  },
  'kids-harvest': {
    id: 'kids-harvest',
    src: '/src/assets/images/kids_harvest_feast_1798345424995.jpg',
    title: 'Pesta Syukur Buka Sasi Bersama Warga',
    subtitle: 'Keluarga dan anak-anak berbagi keranjang pala, cengkeh, buah, dan ikan penuh tawa.',
    chapter: 'Edisi Anak · Bab 7 & 12',
    aspect: '4/3',
    kind: 'watercolor',
    pageRef: 73,
  },
};

export interface DiagramMeta {
  id: DiagramId;
  title: string;
  chapter: string;
  description: string;
}

export const DIAGRAMS: Record<DiagramId, DiagramMeta> = {
  'peta-zona': {
    id: 'peta-zona',
    title: 'Peta Skematis Zona Ekologi Sasi',
    chapter: 'Bab 1',
    description: 'Potongan lintang ruang hidup Negeri Iha dari pegunungan hingga terumbu karang.',
  },
  kelembagaan: {
    id: 'kelembagaan',
    title: 'Struktur Kelembagaan Adat Sasi',
    chapter: 'Bab 6',
    description: 'Relasi kerja Raja, Saniri Negeri, Kewang, Marinyo, dan masyarakat adat.',
  },
  'siklus-sasi': {
    id: 'siklus-sasi',
    title: 'Siklus Tutup Sasi & Buka Sasi',
    chapter: 'Bab 7',
    description: 'Delapan fase berulang dari musyawarah, penjagaan, hingga panen lestari.',
  },
  'fiqh-biah': {
    id: 'fiqh-biah',
    title: 'Kerangka Fiqh al-Bi’ah & Sasi',
    chapter: 'Bab 8',
    description: 'Pertemuan prinsip hukum lingkungan Islam dengan pranata adat Maluku.',
  },
  'rantai-ekologi': {
    id: 'rantai-ekologi',
    title: 'Jaring Ekologi Pesisir Sasi Laut',
    chapter: 'Bab 4',
    description: 'Keterkaitan terumbu karang, lola, teripang, lamun, dan ketahanan pangan.',
  },
  'alur-karya': {
    id: 'alur-karya',
    title: 'Alur 7 Tahap Penciptaan Karya',
    chapter: 'Bab 9',
    description: 'Metodologi lapangan hingga validasi adat dan diseminasi media edukasi.',
  },
  'tanda-sasi': {
    id: 'tanda-sasi',
    title: 'Anatomi Tanda Sasi Tradisional',
    chapter: 'Bab 3',
    description: 'Bagian anyaman janur kelapa, simbol batas, dan pesan moral larangan petik.',
  },
  'kalender-sasi': {
    id: 'kalender-sasi',
    title: 'Kalender Musim & Ritme Sasi',
    chapter: 'Bab 5',
    description: 'Perkiraan siklus tahunan panen rempah, angin timur-barat, dan masa jeda alam.',
  },
  'matriks-sanksi': {
    id: 'matriks-sanksi',
    title: 'Skema Sanksi Edukatif & Restoratif',
    chapter: 'Bab 6',
    description: 'Tingkatan penyelesaian pelanggaran dari teguran hingga pemulihan lingkungan.',
  },
  'peta-ar-qr': {
    id: 'peta-ar-qr',
    title: 'Arsitektur Ekosistem Sasi Interaktif',
    chapter: 'Bab 9',
    description: 'Koneksi buku cetak, kode QR, model 3D, audio Titah Marinyo, dan AR.',
  },
};

export const ILLUSTRATION_LIST = Object.values(ILLUSTRATIONS);
export const WATERCOLOR_LIST = ILLUSTRATION_LIST.filter((i) => i.kind === 'watercolor');
export const PHOTO_LIST = ILLUSTRATION_LIST.filter((i) => i.kind === 'photo');
export const DIAGRAM_LIST = Object.values(DIAGRAMS);

export const BOOK_METADATA = {
  title: 'Ekologi Budaya Sasi',
  subtitle: 'Panduan Edukasi Interaktif Negeri Iha, Pulau Seram',
  fullTitle: 'Ekologi Budaya Sasi: Panduan Edukasi Interaktif Negeri Iha, Pulau Seram',
  author: 'Dr. H. Islamul Haq, Lc., MA.',
  year: '2026',
  location: 'Negeri Iha, Kecamatan Huamual, Kabupaten Seram Bagian Barat, Maluku',
  program: 'Program Layanan Lainnya — Kategori Penciptaan Karya Kreatif Inovatif',
  edition: 'Edisi Lengkap Bergambar · 120 Halaman · AR & Game Interaktif',
  isbnPlaceholder: 'ISBN 978-623-XXXX-XX-X (Dalam Proses Registrasi)',
  totalPages: 120,
  printTarget: 170,
  disseminationParticipants: 85,
};
