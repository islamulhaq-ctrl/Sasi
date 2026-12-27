import type { IllustrationId } from '../types/book';

export interface EcoZoneHotspot {
  id: string;
  label: string;
  sasiType: string;
  chapterRef: string;
  bookPage: number;
  x: number; // percentage on SVG map
  y: number;
  color: string;
  illustration: IllustrationId;
  summary: string;
  keySpecies: string[];
  rules: string[];
  fiqhNote: string;
}

export const ECO_ZONES: EcoZoneHotspot[] = [
  {
    id: 'hutan-hulu',
    label: 'Hutan Hulu & Mata Air',
    sasiType: 'Sasi Darat · Lindung',
    chapterRef: 'Bab 1 & Bab 3',
    bookPage: 15,
    x: 16,
    y: 34,
    color: '#14532D',
    illustration: 'darat',
    summary:
      'Kawasan berbukit di sisi atas Negeri Iha yang menyimpan cadangan air tanah dan menahan erosi lereng Huamual sebelum air mengalir ke lembah.',
    keySpecies: ['Pohon hutan peneduh', 'Rotan & pakis', 'Burung penyerbuk lokal'],
    rules: [
      'Menghindari penebangan pohon penyangga mata air.',
      'Menjaga serasah alami agar tanah vulkanik menyerap air hujan.',
    ],
    fiqhNote: 'Wujud al-mizan: menjaga keseimbangan hulu melindungi kehidupan di hilir.',
  },
  {
    id: 'kebun-rempah',
    label: 'Kebun Cengkeh & Pala',
    sasiType: 'Sasi Darat · Produksi',
    chapterRef: 'Bab 3',
    bookPage: 32,
    x: 34,
    y: 48,
    color: '#2D6A4F',
    illustration: 'darat',
    summary:
      'Kebun campuran (agroforestri) kelapa, cengkeh, pala, dan buah musiman yang diberi tanda anyaman janur selama masa pematangan.',
    keySpecies: ['Cengkeh (Syzygium aromaticum)', 'Pala (Myristica fragrans)', 'Kelapa'],
    rules: [
      'Tidak memetik buah atau kuncup bunga sebelum Buka Sasi diumumkan.',
      'Menghormati lilitan janur tanda sasi yang dipasang Kewang.',
    ],
    fiqhNote: 'Melatih sifat sabar dan amanah agar hasil panen matang sempurna dan berkah.',
  },
  {
    id: 'sungai-sagu',
    label: 'Hutan Sagu & Sungai',
    sasiType: 'Sasi Sungai · Air Tawar',
    chapterRef: 'Bab 5',
    bookPage: 50,
    x: 52,
    y: 59,
    color: '#1B6B73',
    illustration: 'sungai',
    summary:
      'Aliran sungai bening yang diapit rumpun sagu sebagai penyaring lumpur alami sekaligus habitat ikan dan udang air tawar.',
    keySpecies: ['Pohon Sagu (Metroxylon sagu)', 'Udang air tawar', 'Ikan sungai lokal'],
    rules: [
      'Dilarang menggunakan racun, bahan kimia, atau setrum ikan.',
      'Menjaga tepian sungai bebas dari sampah plastik rumah tangga.',
    ],
    fiqhNote: 'Prinsip la darar: tidak mencemari air bersih yang dipakai untuk hidup dan bersuci.',
  },
  {
    id: 'baileo-negeri',
    label: 'Baileo & Permukiman',
    sasiType: 'Sasi Dalam Negeri',
    chapterRef: 'Bab 5, 6 & 7',
    bookPage: 69,
    x: 68,
    y: 55,
    color: '#78350F',
    illustration: 'ceremony',
    summary:
      'Pusat musyawarah Raja, Saniri Negeri, Kewang, dan Marinyo sekaligus ruang sosial yang menumbuhkan kerukunan dan kebersihan kampung.',
    keySpecies: ['Halaman hijau & pohon peneduh', 'Fasilitas umum & rumah ibadah'],
    rules: [
      'Menjaga kebersihan jalan kampung, halaman, dan tempat ibadah.',
      'Menyelesaikan persoalan melalui musyawarah santun dan semangat masohi.',
    ],
    fiqhNote: 'Kebersihan dan ketertiban bertetangga merupakan bagian nyata dari iman.',
  },
  {
    id: 'pesisir-karang',
    label: 'Pesisir & Terumbu Karang',
    sasiType: 'Sasi Laut · Pesisir',
    chapterRef: 'Bab 4',
    bookPage: 41,
    x: 84,
    y: 72,
    color: '#1E3A5F',
    illustration: 'laut',
    summary:
      'Ekosistem bawah laut yang melindungi terumbu karang, padang lamun, kerang lola, teripang, dan ikan karang muda sebagai benteng pantai.',
    keySpecies: ['Kerang Lola (Trochus niloticus)', 'Teripang', 'Padang lamun & ikan karang'],
    rules: [
      'Hanya mengambil biota dewasa yang melewati ukuran minimum saat Buka Sasi.',
      'Tidak mematahkan karang atau membuang jangkar sembarangan.',
    ],
    fiqhNote: 'Keadilan antar-generasi: laut dipinjam dari anak cucu, bukan dihabiskan hari ini.',
  },
];

export interface DecisionOption {
  label: string;
  effects: {
    darat: number;
    laut: number;
    sungai: number;
    sosial: number;
  };
  feedback: string;
  hikmah: string;
  isWise: boolean;
}

export interface DecisionScenario {
  id: string;
  season: string;
  roleSpeaker: string;
  title: string;
  situation: string;
  options: [DecisionOption, DecisionOption];
}

export const PENJAGA_SCENARIOS: DecisionScenario[] = [
  {
    id: 's1',
    season: 'Musim 1 · Awal Tahun',
    roleSpeaker: 'Laporan Kewang Laut',
    title: 'Harga Kerang Lola Naik Tinggi',
    situation:
      'Harga jual lola di pasar meningkat pesat, padahal sebagian besar kerang di teluk Negeri Iha masih berukuran kecil dan belum sempat bertelur.',
    options: [
      {
        label: 'Pertahankan Tutup Sasi hingga lola dewasa',
        effects: { darat: 0, laut: 18, sungai: 0, sosial: 8 },
        feedback: 'Lola berkembang biak melimpah! Populasi terumbu karang makin sehat dan panen nanti jauh lebih menguntungkan.',
        hikmah: 'Sasi melatih keberanian menahan diri demi keuntungan jangka panjang yang lebih adil.',
        isWise: true,
      },
      {
        label: 'Izinkan panen sekarang mumpung harga tinggi',
        effects: { darat: 0, laut: -22, sungai: -5, sosial: 5 },
        feedback: 'Warga mendapat uang cepat, tetapi stok lola di teluk menurun tajam dan alga mulai menutupi karang.',
        hikmah: 'Keuntungan sesaat tanpa jeda alam berisiko memutus rantai pangan pesisir (prinsip la darar).',
        isWise: false,
      },
    ],
  },
  {
    id: 's2',
    season: 'Musim 2 · Pancaroba',
    roleSpeaker: 'Laporan Kewang Darat',
    title: 'Buah Pala & Kelapa Mulai Menguning',
    situation:
      'Beberapa orang mulai memetik kelapa muda secara diam-diam di kebun yang belum diberi tanda janur pengingat.',
    options: [
      {
        label: 'Pasang tanda janur sasi & umumkan lewat Marinyo',
        effects: { darat: 16, laut: 0, sungai: 0, sosial: 10 },
        feedback: 'Warga langsung memahami batas kawasan yang dilindungi. Rasa saling percaya dan keamanan kebun terjaga.',
        hikmah: 'Transparansi informasi melalui Titah Marinyo mencegah salah paham di tengah masyarakat.',
        isWise: true,
      },
      {
        label: 'Biarkan saja karena hanya beberapa buah',
        effects: { darat: -14, laut: 0, sungai: 0, sosial: -14 },
        feedback: 'Kecurigaan antar-tetangga meningkat dan banyak kebun lain ikut dipetik sebelum matang.',
        hikmah: 'Aturan adat yang tidak dijaga bersama mudah kehilangan wibawa dan memicu perselisihan.',
        isWise: false,
      },
    ],
  },
  {
    id: 's3',
    season: 'Musim 3 · Hujan Lebat',
    roleSpeaker: 'Laporan Pemuda & Sekolah',
    title: 'Sampah Plastik Menuju Muara Sungai',
    situation:
      'Hujan deras membawa tumpukan plastik dari selokan kampung ke sungai di sela hutan sagu menuju pantai Negeri Iha.',
    options: [
      {
        label: 'Ajak kerja masohi bersihkan sungai & pasang tempat pilah',
        effects: { darat: 6, laut: 12, sungai: 18, sosial: 12 },
        feedback: 'Aliran sungai kembali jernih, ikan dan udang sungai aman, serta terumbu karang terhindar dari sampah.',
        hikmah: 'Sinergi Sasi Sungai dan Sasi Dalam Negeri menjaga prinsip ridge-to-reef dari hulu ke hilir.',
        isWise: true,
      },
      {
        label: 'Tunggu sampah hanyut terbawa arus ke laut',
        effects: { darat: 0, laut: -18, sungai: -18, sosial: -6 },
        feedback: 'Sampah tersangkut di akar sagu dan menutup terumbu karang dangkal di pesisir.',
        hikmah: 'Mengabaikan sampah di darat sama artinya dengan meracuni ruang hidup biota laut.',
        isWise: false,
      },
    ],
  },
  {
    id: 's4',
    season: 'Musim 4 · Musim Timur',
    roleSpeaker: 'Sidang Saniri Negeri',
    title: 'Pelanggaran Ringan oleh Anak Muda',
    situation:
      'Dua remaja yang baru pulang merantau kedapatan memancing di lubuk Sasi Sungai karena belum mengenal batas tanda adat.',
    options: [
      {
        label: 'Beri teguran edukatif & ajak ikut patroli Kewang Muda',
        effects: { darat: 4, laut: 4, sungai: 12, sosial: 16 },
        feedback: 'Keduanya paham makna sasi dan justru menjadi relawan muda yang rajin mendokumentasikan ekosistem.',
        hikmah: 'Hukum adat sasi mengutamakan keadilan restoratif: mendidik dan memulihkan, bukan sekadar menghukum.',
        isWise: true,
      },
      {
        label: 'Berikan sanksi berat tanpa menjelaskan alasannya',
        effects: { darat: 0, laut: 0, sungai: 4, sosial: -16 },
        feedback: 'Pelanggaran berhenti sementara, tetapi muncul rasa jauh dan salah paham generasi muda terhadap adat.',
        hikmah: 'Pewarisan nilai budaya membutuhkan dialog yang mendidik, bukan rasa takut.',
        isWise: false,
      },
    ],
  },
  {
    id: 's5',
    season: 'Musim 5 · Musim Kemarau',
    roleSpeaker: 'Warga Lereng Kebun',
    title: 'Usulan Menebang Pohon Sekitar Mata Air',
    situation:
      'Ada permintaan membuka lahan di tepi mata air hulu untuk menanam satu jenis tanaman cepat panen.',
    options: [
      {
        label: 'Tolak pembukaan tepi mata air & tanam ulang sagu/rempah',
        effects: { darat: 15, laut: 5, sungai: 16, sosial: 6 },
        feedback: 'Debit air bersih bertahan sepanjang kemarau dan tanah bukit tetap kokoh menahan erosi.',
        hikmah: 'Dalam Fiqh al-Bi’ah, menjaga sumber air bersama lebih utama daripada keuntungan segelintir pihak.',
        isWise: true,
      },
      {
        label: 'Izinkan tebang habis pohon penyangga mata air',
        effects: { darat: -20, laut: -8, sungai: -22, sosial: -8 },
        feedback: 'Mata air mengecil saat kemarau dan lumpur turun mengeruhkan pantai saat hujan tiba.',
        hikmah: 'Merusak penyangga air merugikan seluruh warga dari kebun sampai pesisir.',
        isWise: false,
      },
    ],
  },
  {
    id: 's6',
    season: 'Musim 6 · Panen Cengkeh',
    roleSpeaker: 'Kewang & Tokoh Agama',
    title: 'Hari Buka Sasi Darat & Pembagian Hasil',
    situation:
      'Kuncup bunga cengkeh dan buah pala telah matang sempurna. Saatnya membuka sasi kebun negeri bersama-sama.',
    options: [
      {
        label: 'Buka sasi dengan doa syukur & sisihkan sebagian untuk kas negeri',
        effects: { darat: 14, laut: 0, sungai: 0, sosial: 18 },
        feedback: 'Panen berlangsung tertib tanpa merusak dahan, dan kas sosial membantu sekolah serta rumah ibadah.',
        hikmah: 'Buka sasi menghadirkan keberkahan ekologis sekaligus solidaritas sosial (maslahah).',
        isWise: true,
      },
      {
        label: 'Bebaskan panen berebut siapa cepat dia dapat',
        effects: { darat: -15, laut: 0, sungai: 0, sosial: -15 },
        feedback: 'Banyak ranting pohon rempah patah dan warga lansia tidak kebagian hasil yang layak.',
        hikmah: 'Panen tanpa tata tertib menghilangkan nilai keadilan dan merusak tunas musim depan.',
        isWise: false,
      },
    ],
  },
  {
    id: 's7',
    season: 'Musim 7 · Musim Barat',
    roleSpeaker: 'Pengamat Pantai',
    title: 'Nelayan Luar Menggunakan Alat Rusak Karang',
    situation:
      'Terdengar perahu dari luar ingin menggunakan racun atau alat yang dapat menghancurkan karang di dekat zona sasi.',
    options: [
      {
        label: 'Tegur santun bersama Kewang Laut & jaga batas petuanan',
        effects: { darat: 0, laut: 20, sungai: 0, sosial: 12 },
        feedback: 'Terumbu karang terselamatkan dan warga semakin kompak menjaga keamanan laut petuanan.',
        hikmah: 'Kelembagaan adat yang solid menjadi benteng nyata bagi konservasi pulau kecil.',
        isWise: true,
      },
      {
        label: 'Abaikan karena dianggap urusan pihak luar',
        effects: { darat: 0, laut: -24, sungai: 0, sosial: -10 },
        feedback: 'Terumbu karang rusak parah dan ikan karang pergi meninggalkan teluk Negeri Iha.',
        hikmah: 'Terumbu karang membutuhkan puluhan tahun untuk pulih bila hancur satu malam.',
        isWise: false,
      },
    ],
  },
  {
    id: 's8',
    season: 'Musim 8 · Evaluasi Tahunan',
    roleSpeaker: 'Musyawarah di Baileo',
    title: 'Pewarisan Sasi ke Generasi Digital',
    situation:
      'Akhir tahun tiba. Saniri Negeri ingin memastikan aturan dan kisah sasi tetap hidup di hati pelajar sekolah dasar dan menengah.',
    options: [
      {
        label: 'Luncurkan Buku Panduan & media AR/QR Sasi Interaktif',
        effects: { darat: 10, laut: 10, sungai: 10, sosial: 20 },
        feedback: 'Anak-anak antusias mendengar Titah Marinyo, bermain edukasi, dan bangga menjaga tradisi Negeri Iha!',
        hikmah: 'Teknologi digital yang bijak memperkuat akar tradisi tanpa menghilangkan otoritas adat.',
        isWise: true,
      },
      {
        label: 'Simpan semua catatan hanya dalam arsip lama',
        effects: { darat: -6, laut: -6, sungai: -6, sosial: -12 },
        feedback: 'Minat pelajar terhadap kelembagaan Kewang dan Saniri perlahan berkurang.',
        hikmah: 'Warisan lisan perlu didokumentasikan dan diterjemahkan ke bahasa zaman agar tetap lestari.',
        isWise: false,
      },
    ],
  },
];

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  bookRef: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Di wilayah manakah Negeri Iha yang menjadi lokasi kajian buku ini berada?',
    options: [
      'Kecamatan Huamual, Pulau Seram, Maluku',
      'Kepulauan Banda, Maluku Tengah',
      'Pulau Ternate, Maluku Utara',
      'Pulau Rote, Nusa Tenggara Timur',
    ],
    correctIndex: 0,
    explanation: 'Negeri Iha berada di Jazirah Huamual, Kabupaten Seram Bagian Barat, Pulau Seram, Provinsi Maluku.',
    bookRef: 'Bab 1 · Hal. 13–14',
  },
  {
    id: 2,
    question: 'Apa makna utama dari masa “Tutup Sasi”?',
    options: [
      'Melarang warga masuk kampung selamanya',
      'Memberi waktu jeda bagi sumber daya alam untuk tumbuh dan berkembang biak',
      'Menjual seluruh hasil kebun secepat mungkin',
      'Menutup balai musyawarah Baileo',
    ],
    correctIndex: 1,
    explanation: 'Tutup sasi adalah kesepakatan bersama menahan diri agar pohon, ikan, lola, atau sungai pulih optimal sebelum dipanen.',
    bookRef: 'Bab 2 · Hal. 23',
  },
  {
    id: 3,
    question: 'Manakah yang termasuk empat pilar sasi di Negeri Iha?',
    options: [
      'Sasi Kota, Sasi Pasar, Sasi Jalan, Sasi Sekolah',
      'Sasi Darat, Sasi Laut, Sasi Sungai, dan Sasi Dalam Negeri',
      'Sasi Angin, Sasi Hujan, Sasi Gunung, Sasi Pasir',
      'Sasi Pagi, Sasi Siang, Sasi Sore, Sasi Malam',
    ],
    correctIndex: 1,
    explanation: 'Negeri Iha memiliki cakupan sasi menyeluruh: Darat, Laut, Sungai, dan Dalam Negeri.',
    bookRef: 'Bab 2 · Hal. 27',
  },
  {
    id: 4,
    question: 'Bahan alami apa yang tradisionalnya dianyam menjadi tanda sasi di batang pohon?',
    options: ['Tali plastik merah', 'Lembaran seng bekas', 'Daun kelapa muda (janur)', 'Kawat berduri'],
    correctIndex: 2,
    explanation: 'Janur atau daun kelapa muda mudah terlihat, ramah lingkungan, dan terurai alami kembali ke tanah.',
    bookRef: 'Bab 3 · Hal. 35',
  },
  {
    id: 5,
    question: 'Mengapa kerang lola (Trochus niloticus) sangat penting bagi terumbu karang?',
    options: [
      'Karena memakan alga berlebih sehingga karang mendapat sinar matahari cukup',
      'Karena memecah ombak besar seperti batu karang',
      'Karena menghasilkan air tawar di pantai',
      'Karena mengusir seluruh ikan dari teluk',
    ],
    correctIndex: 0,
    explanation: 'Lola adalah pembersih alami karang yang membantu menjaga keseimbangan antara alga dan pertumbuhan terumbu.',
    bookRef: 'Bab 4 · Hal. 42',
  },
  {
    id: 6,
    question: 'Ekosistem tumbuhan tepian sungai manakah yang berperan menjaga kejernihan air tawar dan cadangan pangan di Pulau Seram?',
    options: ['Hutan pinus', 'Hutan sagu', 'Kebun kaktus', 'Padang savana'],
    correctIndex: 1,
    explanation: 'Akar rumpun sagu menyaring lumpur, menahan erosi tebing sungai, sekaligus menyediakan pangan lokal.',
    bookRef: 'Bab 5 · Hal. 51',
  },
  {
    id: 7,
    question: 'Perangkat adat manakah yang bertugas mengawasi kawasan darat/laut dan memasang tanda sasi?',
    options: ['Kewang', 'Marinyo', 'Saniri Negeri', 'Raja'],
    correctIndex: 0,
    explanation: 'Kewang adalah penjaga ekologi adat yang memantau kondisi alam, memasang janur sasi, dan melapor kepada Saniri.',
    bookRef: 'Bab 6 · Hal. 62',
  },
  {
    id: 8,
    question: 'Alat tiup tradisional dari cangkang kerang yang ditiup Marinyo sebelum menyampaikan Titah disebut...',
    options: ['Tifa', 'Tahuri', 'Totobuang', 'Suling bambu'],
    correctIndex: 1,
    explanation: 'Tahuri menghasilkan gema nyaring agar seluruh warga dari bukit hingga pantai menyimak pengumuman resmi adat.',
    bookRef: 'Bab 6 & 7 · Hal. 63, 71',
  },
  {
    id: 9,
    question: 'Prinsip Fiqh al-Bi’ah yang berarti “dilarang menimbulkan kerusakan atau bahaya bagi sesama” adalah...',
    options: ['Israf', 'La Darar wa La Dirar', 'Tabzir', 'Riwayah'],
    correctIndex: 1,
    explanation: 'Kaidah la darar wa la dirar sejalan dengan larangan meracuni sungai, mengebom karang, atau mengambil hasil sebelum waktunya.',
    bookRef: 'Bab 8 · Hal. 76',
  },
  {
    id: 10,
    question: 'Tradisi perlindungan kawasan hijau dan sumber air dalam sejarah Islam klasik yang mirip dengan sasi adalah...',
    options: ['Hima', 'Bazaar', 'Rihlah', 'Qasidah'],
    correctIndex: 0,
    explanation: 'Hima adalah lahan atau sumber daya yang dilindungi demi kemaslahatan umum, mirip logika ruang-waktu pada sasi.',
    bookRef: 'Bab 8 · Hal. 78',
  },
  {
    id: 11,
    question: 'Apa fungsi utama kode QR yang tersebar di halaman buku panduan Sasi Negeri Iha?',
    options: [
      'Menghapus teks buku secara otomatis',
      'Menghubungkan halaman cetak ke audio Titah Marinyo, video, model 3D, dan AR',
      'Mengganti seluruh peran guru di kelas',
      'Mengunci buku agar tidak bisa dipinjam',
    ],
    correctIndex: 1,
    explanation: 'Kode QR menjembatani buku cetak dengan aset digital “Sasi Interaktif” sehingga pengalaman belajar lebih kaya.',
    bookRef: 'Bab 9 · Hal. 83–84',
  },
  {
    id: 12,
    question: 'Apa tujuan utama sanksi dalam hukum adat sasi di Maluku?',
    options: [
      'Membalas dendam kepada pelaku',
      'Edukasi dan pemulihan (keadilan restoratif) agar keseimbangan alam dan sosial terjaga',
      'Mengusir seluruh keluarga pelanggar',
      'Menghapus tradisi musyawarah Baileo',
    ],
    correctIndex: 1,
    explanation: 'Pembinaan bertingkat bertujuan menyadarkan pelaku, mengembalikan hak negeri, dan memulihkan lingkungan.',
    bookRef: 'Bab 6 · Hal. 65',
  },
];

export interface ArtifactCard {
  code: string;
  title: string;
  category: string;
  illustration: IllustrationId;
  pageRef: number;
  fact: string;
  ecologicalRole: string;
  interactionHint: string;
}

export const ARTIFACT_CARDS: ArtifactCard[] = [
  {
    code: 'SI-03-DARAT',
    title: 'Tanda Sasi & Buah Pala',
    category: 'Model 3D · Sasi Darat',
    illustration: 'darat',
    pageRef: 35,
    fact: 'Anyaman janur kelapa muda diikat setinggi pandangan sebagai pesan visual alami agar setiap orang menghormati kebun.',
    ecologicalRole: 'Bahan terurai alami tanpa meninggalkan plastik di tanah kebun rempah.',
    interactionHint: 'Arahkan kursor atau sentuh kartu untuk memutar tampilan inspeksi.',
  },
  {
    code: 'SI-04-LAUT',
    title: 'Kerang Lola & Terumbu Karang',
    category: 'Model 3D · Sasi Laut',
    illustration: 'laut',
    pageRef: 41,
    fact: 'Lola (Trochus niloticus) membutuhkan waktu 1–2 tahun untuk dewasa dan berkembang biak secara optimal.',
    ecologicalRole: 'Memakan alga berlebih sehingga karang tetap cerah dan menjadi rumah ikan muda.',
    interactionHint: 'Posisikan sebagai kartu observasi biota pesisir Negeri Iha.',
  },
  {
    code: 'SI-05-SUNGAI',
    title: 'Rumpun Sagu & Air Jernih',
    category: 'Audio · Sasi Sungai',
    illustration: 'sungai',
    pageRef: 50,
    fact: 'Hutan sagu tumbuh di lahan basah tepi sungai Pulau Seram dan menyimpan cadangan air sekaligus pangan.',
    ecologicalRole: 'Akarnya menahan erosi tebing dan menyaring lumpur sebelum mengalir ke laut.',
    interactionHint: 'Ideal dipakai bersama diskusi ridge-to-reef di kelas.',
  },
  {
    code: 'SI-07-TITAH',
    title: 'Tahuri & Titah Marinyo',
    category: 'Audio · Prosesi Adat',
    illustration: 'ceremony',
    pageRef: 71,
    fact: 'Tiga tiupan cangkang kerang tahuri menandakan adanya maklumat resmi dari Raja dan Saniri Negeri.',
    ecologicalRole: 'Menjamin transparansi hukum adat sehingga semua warga memahami batas waktu sasi.',
    interactionHint: 'Gunakan pemutar Tahuri di atas untuk mendengarkan gema panggilan adat.',
  },
];
