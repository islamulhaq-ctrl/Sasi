import type { BookPage, IllustrationId } from '../types/book';

export interface PageAutoIllustration {
  id: IllustrationId;
  caption: string;
}

/**
 * Daftar rotasi gambar kontekstual per bab agar hampir setiap halaman buku
 * memiliki ilustrasi ceria tanpa pernah mengulang gambar yang sama secara berurutan.
 */
const CHAPTER_POOLS: Record<string, IllustrationId[]> = {
  AWAL: ['kids-explore', 'kids-ar', 'kids-baileo', 'kids-janur', 'kids-harvest'],
  'BAB 1': ['kids-explore', 'photo-canoe', 'darat', 'kids-coral', 'photo-river', 'kids-planting'],
  'BAB 2': ['kids-janur', 'kids-baileo', 'kids-harvest', 'photo-tahuri', 'kids-explore', 'kids-planting'],
  'BAB 3': ['kids-spice', 'photo-clove', 'kids-janur', 'darat', 'kids-harvest', 'kids-planting'],
  'BAB 4': ['kids-coral', 'photo-coral', 'photo-canoe', 'laut', 'kids-explore', 'kids-planting'],
  'BAB 5': ['kids-river', 'photo-river', 'sungai', 'kids-janur', 'kids-harvest', 'kids-planting'],
  'BAB 6': ['kids-baileo', 'photo-baileo', 'kids-tahuri', 'kids-river', 'ceremony', 'kids-harvest'],
  'BAB 7': ['kids-tahuri', 'kids-harvest', 'photo-tahuri', 'kids-janur', 'kids-baileo', 'ceremony'],
  'BAB 8': ['kids-planting', 'fiqh', 'kids-janur', 'kids-harvest', 'kids-explore', 'kids-river'],
  'BAB 9': ['kids-ar', 'kids-baileo', 'kids-coral', 'kids-tahuri', 'photo-tahuri', 'kids-explore'],
  'BAB 10': ['kids-planting', 'kids-explore', 'kids-baileo', 'kids-spice', 'kids-coral', 'kids-harvest'],
  GALERI: ['kids-explore', 'kids-harvest'],
  'BAB 11': ['kids-ar', 'kids-baileo', 'kids-coral', 'kids-river', 'kids-tahuri'],
  'BAB 12': ['kids-harvest', 'kids-river', 'kids-coral', 'kids-baileo', 'kids-ar', 'kids-planting'],
  LAMPIRAN: ['kids-explore', 'kids-planting'],
};

const EXACT_PAGE_ART: Record<number, PageAutoIllustration> = {
  2: { id: 'kids-explore', caption: 'Selamat datang di Pulau Seram yang hijau dan penuh warna!' },
  3: { id: 'kids-janur', caption: 'Pita janur kuning sasi menjadi tanda sahabat alam Negeri Iha.' },
  5: { id: 'kids-baileo', caption: 'Salam hangat dari Negeri Iha untuk seluruh anak Indonesia.' },
  6: { id: 'photo-baileo', caption: 'Balai musyawarah Baileo tempat tetua adat berkumpul penuh damai.' },
  7: { id: 'kids-ar', caption: 'Arahkan kamera ke kotak QR untuk melihat buku ini menjadi hidup!' },
  12: { id: 'kids-explore', caption: 'Rute seru perjalanan belajar dari puncak bukit sampai dasar laut.' },
  13: { id: 'kids-explore', caption: 'Jalan setapak berbunga sepatu menuju teluk biru Negeri Iha.' },
  14: { id: 'photo-canoe', caption: 'Perbukitan hijau dan perairan jernih Jazirah Huamual saling terhubung.' },
  16: { id: 'kids-coral', caption: 'Pulau kecil bagaikan akuarium alami yang perlu kita rawat bersama.' },
  17: { id: 'kids-spice', caption: 'Ragam rempah dan satwa ceria menghuni kebun dan pesisir Pulau Seram.' },
  18: { id: 'kids-planting', caption: 'Menjaga iman, lingkungan, dan warisan rempah sejak usia dini.' },
  19: { id: 'kids-baileo', caption: 'Istilah lokal mempererat persaudaraan hangat antarwarga.' },
  20: { id: 'kids-ar', caption: 'Teknologi modern membantu kisah sasi tetap hidup bagi generasi muda.' },
  21: { id: 'kids-river', caption: 'Ayo amati sungai, kebun, dan halaman di sekitarmu seperti penjelajah!' },
  22: { id: 'kids-janur', caption: 'Anyaman janur kuning sasi berkibar lembut menjaga kebun dan pantai.' },
  23: { id: 'kids-harvest', caption: 'Sabar menunggu masa Tutup Sasi membuat panen nanti jauh lebih manis!' },
  24: { id: 'kids-planting', caption: 'Alam, kerukunan warga, dan doa berjalan seirama dalam tradisi sasi.' },
  25: { id: 'photo-tahuri', caption: 'Warisan konservasi adat tertua Maluku yang terus dijaga turun-temurun.' },
  26: { id: 'kids-explore', caption: 'Penjaga alam dari berbagai penjuru Nusantara memiliki misi yang sama.' },
  27: { id: 'darat', caption: 'Hutan rempah, laut, sungai, dan kampung adalah empat pilar sasi.' },
  28: { id: 'kids-harvest', caption: 'Menyisakan kekayaan alam untuk senyum adik-adik kita di masa depan.' },
  29: { id: 'kids-ar', caption: 'Generasi muda kreatif adalah pahlawan masa depan tradisi sasi!' },
  30: { id: 'kids-baileo', caption: 'Berbagi pendapat hangat seperti musyawarah anak di Balai Baileo.' },
  31: { id: 'kids-spice', caption: 'Wangi cengkeh dan pala menyambut kita di kebun darat Negeri Iha!' },
  33: { id: 'photo-clove', caption: 'Kuncup cengkeh dan buah pala matang penuh kilau fuli merah.' },
  34: { id: 'kids-spice', caption: 'Kesabaran merawat pohon membuahkan rempah harum kelas dunia.' },
  36: { id: 'darat', caption: 'Hutan campuran melindungi tanah, air hujan, dan burung penyanyi.' },
  37: { id: 'kids-janur', caption: 'Mengikuti irama alam sebelum menentukan jadwal tutup dan buka sasi.' },
  38: { id: 'kids-harvest', caption: 'Kebun yang dirawat sasi selalu rimbun dan melimpah saat panen tiba.' },
  39: { id: 'photo-clove', caption: 'Coba cari cengkeh dan pala wangi di dapur rumahmu hari ini!' },
  40: { id: 'kids-coral', caption: 'Penyu, ikan badut, dan kerang lola menari di taman karang biru!' },
  42: { id: 'photo-coral', caption: 'Kerang lola bercangkang cantik membantu menjaga kebersihan karang.' },
  43: { id: 'kids-coral', caption: 'Kerang lola butuh waktu tenang agar tumbuh besar dan kuat.' },
  44: { id: 'photo-canoe', caption: 'Benteng terumbu karang melindungi perahu dan pantai dari ombak besar.' },
  46: { id: 'kids-planting', caption: 'Yuk jaga pantai bebas sampah plastik demi penyu dan ikan lucu!' },
  47: { id: 'laut', caption: 'Wisatawan ramah selalu menjaga jarak aman dari terumbu karang.' },
  48: { id: 'kids-coral', caption: 'Surat cinta dari sahabat bawah laut untuk seluruh anak Negeri Iha.' },
  49: { id: 'kids-river', caption: 'Belajar di tepi sungai sagu yang jernih bersama Kewang ramah.' },
  51: { id: 'photo-river', caption: 'Hutan sagu rimbun menyimpan cadangan air bersih bagi seluruh kampung.' },
  52: { id: 'kids-river', caption: 'Ikan sungai mungil berenang aman di air zamrud yang bebas racun.' },
  53: { id: 'sungai', caption: 'Capung lincah dan air bening adalah tanda sungai sedang bahagia!' },
  54: { id: 'kids-baileo', caption: 'Hidup rukun dalam kampung menjaga harmoni seperti lagu yang merdu.' },
  55: { id: 'kids-planting', caption: 'Kebiasaan hemat air dan buang sampah rapi dimulai dari rumah.' },
  57: { id: 'kids-harvest', caption: 'Keempat pilar sasi bersatu menciptakan negeri yang makmur dan damai.' },
  58: { id: 'kids-baileo', caption: 'Mengenal Raja, Saniri, Kewang, dan Marinyo di dalam Balai Baileo.' },
  60: { id: 'photo-baileo', caption: 'Kepemimpinan adat menjadi payung pelindung bagi seluruh warga.' },
  61: { id: 'kids-baileo', caption: 'Di Saniri Negeri, semua suara didengarkan dengan penuh hormat.' },
  62: { id: 'kids-river', caption: 'Kewang berpatroli dengan ramah menjaga hutan, sungai, dan laut.' },
  63: { id: 'kids-tahuri', caption: 'Marinyo meniup kerang tahuri agar kabar adat sampai ke seluruh kampung.' },
  64: { id: 'ceremony', caption: 'Persiapan hangat para pemangku adat menjelang Tutup Sasi.' },
  66: { id: 'kids-harvest', caption: 'Setiap peran adat saling melengkapi demi kebahagiaan bersama.' },
  67: { id: 'kids-tahuri', caption: 'Gema merdu tahuri mengawali prosesi Tutup dan Buka Sasi!' },
  70: { id: 'kids-janur', caption: 'Doa tulus mengiringi pemasangan ikatan janur sasi pertama.' },
  71: { id: 'kids-tahuri', caption: 'Gelombang nada tahuri menyapa teluk dan bukit saat senja tiba.' },
  72: { id: 'photo-tahuri', caption: 'Warisan suara leluhur kini dapat didengarkan lewat kode QR.' },
  73: { id: 'kids-harvest', caption: 'Hari Buka Sasi disambut tawa riang dan syukur seluruh warga!' },
  74: { id: 'kids-spice', caption: 'Berbagi hasil panen membuat kebahagiaan berlipat ganda.' },
  75: { id: 'kids-planting', caption: 'Merawat alam adalah wujud iman dan kasih sayang kepada sesama.' },
  76: { id: 'fiqh', caption: 'Empat cahaya kebaikan: khalifah, keseimbangan, amanah, dan tidak merusak.' },
  78: { id: 'kids-janur', caption: 'Semangat hima dan sasi sama-sama memberi ruang alam beristirahat.' },
  80: { id: 'kids-harvest', caption: 'Mengambil secukupnya menghindarkan alam dari kerusakan dan israf.' },
  81: { id: 'kids-planting', caption: 'Aksi menanam dan menghemat air membawa kebaikan nyata setiap hari.' },
  82: { id: 'kids-ar', caption: 'Buku cetak penuh warna kini berpadu dengan keajaiban QR & AR!' },
  84: { id: 'photo-tahuri', caption: 'Berburu kotak QR seperti mengumpulkan stiker petualangan Pulau Seram.' },
  86: { id: 'kids-baileo', caption: 'Kolaborasi hangat penulis, seniman, guru, dan tokoh adat Negeri Iha.' },
  87: { id: 'kids-ar', caption: 'Gunakan AR 3D dengan pencahayaan terang bersama guru atau orang tua.' },
  88: { id: 'kids-explore', caption: 'Menebarkan kisah sasi Negeri Iha ke sekolah-sekolah di Indonesia.' },
  89: { id: 'kids-planting', caption: 'Saatnya belajar aktif lewat proyek, cerita, dan lembar karya!' },
  90: { id: 'kids-spice', caption: 'Jadilah Detektif Ekologi yang jeli mengenali empat pilar sasi!' },
  91: { id: 'kids-baileo', caption: 'Berlatih bermusyawarah adil dan sopan ala Sidang Saniri Negeri.' },
  92: { id: 'kids-coral', caption: 'Uji wawasan sasi sambil bersenang-senang bersama teman sekelas!' },
  93: { id: 'kids-planting', caption: 'Aksi kecil Duta Sasi Muda menyalakan harapan bagi bumi yang hijau.' },
  94: { id: 'kids-harvest', caption: 'Setiap usaha baikmu hari ini patut dirayakan dengan senyum bangga!' },
  100: { id: 'kids-explore', caption: 'Masih ada 20 halaman bonus foto hidup, AR 3D, dan panduan game!' },
  101: { id: 'kids-harvest', caption: 'Selamat datang di Galeri Foto Hidup penuh warna Pulau Seram!' },
  108: { id: 'kids-explore', caption: 'Catat warna dan makhluk alam paling seru dari keenam foto tadi!' },
  109: { id: 'kids-ar', caption: 'Ajaib! Miniatur Baileo, pohon kelapa, dan ikan berdiri di atas buku!' },
  110: { id: 'kids-ar', caption: 'Tiga langkah mudah menghidupkan halaman cetak dengan kamera AR.' },
  111: { id: 'kids-baileo', caption: 'Miniatur 3D Baileo lengkap dengan lentera hangat dan burung terbang.' },
  112: { id: 'kids-coral', caption: 'Taman rempah dan terumbu karang lola muncul hidup dalam bentuk 3D!' },
  113: { id: 'kids-river', caption: 'Aliran sungai sagu jernih lengkap dengan jembatan bambu dan capung.' },
  114: { id: 'kids-tahuri', caption: 'Bagikan pengalaman pertamamu bermain bersama miniatur AR 3D!' },
  115: { id: 'kids-harvest', caption: 'Belajar jadi makin seru lewat tiga game interaktif Sasi Negeri Iha!' },
  116: { id: 'kids-river', caption: 'Sigap berpatroli seperti Kewang menjaga musim Tutup & Buka Sasi!' },
  117: { id: 'kids-baileo', caption: 'Pimpin musyawarah bijak selama 8 musim di game Penjaga Sasi.' },
  118: { id: 'kids-coral', caption: 'Kumpulkan bintang dan rekor terbaikmu bersama teman-teman!' },
  120: { id: 'kids-harvest', caption: 'Sampai jumpa di petualangan menjaga alam berikutnya!' },
};

// Halaman yang sengaja dibiarkan bersih dari gambar otomatis agar tetap rapi
const SKIP_AUTO_IMAGE_PAGES = new Set<number>([
  1, // Sampul depan (sudah punya ilustrasi cover besar)
  4, // Lembar Pengesahan
  8, // Daftar Isi
  9, // Daftar Isi Lanjutan
  10, // Daftar Gambar
  11, // Daftar Diagram
  95, // Glosarium A-L
  96, // Glosarium M-T
  97, // Daftar Pustaka
  98, // Indeks Istilah
  99, // Catatan Lapangan Kosong
  119, // Lembar Catatan Validasi
]);

export function getAutoIllustrationForPage(page: BookPage): PageAutoIllustration | null {
  if (SKIP_AUTO_IMAGE_PAGES.has(page.pageNumber)) return null;

  // Lewati bila halaman sudah memiliki blok illustration atau diagram eksplisit
  const hasVisual = page.blocks.some(
    (b) => b.type === 'illustration' || b.type === 'diagram'
  );
  if (hasVisual) return null;

  const exact = EXACT_PAGE_ART[page.pageNumber];
  if (exact) return exact;

  const pool = CHAPTER_POOLS[page.chapterCode] ?? CHAPTER_POOLS.AWAL;
  const pick = pool[page.pageNumber % pool.length];
  return {
    id: pick,
    caption: `Ilustrasi ceria ${page.chapterCode} · ${page.heading || page.chapterTitle}`,
  };
}
