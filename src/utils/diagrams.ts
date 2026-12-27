import type { DiagramId } from '../types/book';

const W = 960;
const H = 560;

const C = {
  paper: '#FAF7F0',
  paperDeep: '#EFE9DC',
  rule: '#D5CCBA',
  ink: '#1C1917',
  muted: '#57534E',
  soft: '#78716C',
  forest: '#14532D',
  forestMid: '#2D6A4F',
  forestSoft: '#E3EFE7',
  lapis: '#1E3A5F',
  lapisMid: '#2F6690',
  lapisSoft: '#E5EEF5',
  teal: '#1B6B73',
  bronze: '#78350F',
  bronzeMid: '#9A5B25',
  bronzeSoft: '#F5E9DC',
  gold: '#B48238',
};

function setupCanvas(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, W, H);

  // Subtle archival frame
  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, W - 36, H - 36);
  ctx.strokeStyle = '#E5DEC9';
  ctx.lineWidth = 1;
  ctx.strokeRect(24, 24, W - 48, H - 48);

  return ctx;
}

function drawTitleBar(ctx: CanvasRenderingContext2D, kicker: string, title: string) {
  ctx.fillStyle = C.soft;
  ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(kicker.toUpperCase(), 48, 58);

  ctx.fillStyle = C.ink;
  ctx.font = '600 26px "Fraunces", Georgia, serif';
  ctx.fillText(title, 48, 92);

  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(48, 108);
  ctx.lineTo(W - 48, 108);
  ctx.stroke();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
  stroke?: string,
  lineWidth = 1.5
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  align: CanvasTextAlign = 'center'
) {
  ctx.textAlign = align;
  const words = text.split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = words[i] + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, currY);
}

function drawArrow(ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number, color = C.muted) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 9 * Math.cos(angle - Math.PI / 6), y2 - 9 * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - 9 * Math.cos(angle + Math.PI / 6), y2 - 9 * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
}

function renderPetaZona(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 1.1 · Ekologi Lanskap', 'Peta Skematis Zona Sasi Negeri Iha (Gunung hingga Laut)');

  // Sky background band
  ctx.fillStyle = '#F2EFE6';
  ctx.fillRect(48, 128, W - 96, 220);

  // Mountain & forest silhouette
  ctx.beginPath();
  ctx.moveTo(48, 348);
  ctx.lineTo(48, 190);
  ctx.lineTo(140, 150);
  ctx.lineTo(240, 210);
  ctx.lineTo(350, 260);
  ctx.lineTo(490, 295);
  ctx.lineTo(620, 315);
  ctx.lineTo(620, 348);
  ctx.closePath();
  ctx.fillStyle = '#2D6A4F';
  ctx.fill();

  // Gentle soil/shore slope
  ctx.beginPath();
  ctx.moveTo(48, 348);
  ctx.lineTo(260, 240);
  ctx.lineTo(470, 300);
  ctx.lineTo(640, 325);
  ctx.lineTo(740, 378);
  ctx.lineTo(912, 405);
  ctx.lineTo(912, 420);
  ctx.lineTo(48, 420);
  ctx.closePath();
  ctx.fillStyle = '#D9CBB0';
  ctx.fill();

  // Sea band
  ctx.fillStyle = '#1B6B73';
  ctx.beginPath();
  ctx.moveTo(625, 320);
  ctx.lineTo(912, 320);
  ctx.lineTo(912, 405);
  ctx.lineTo(740, 378);
  ctx.lineTo(625, 325);
  ctx.closePath();
  ctx.fill();

  // Water highlight line
  ctx.strokeStyle = '#9ED0D5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(625, 320);
  ctx.lineTo(912, 320);
  ctx.stroke();

  // Coral bumps
  ctx.fillStyle = '#C97B55';
  ctx.beginPath();
  ctx.arc(760, 380, 14, Math.PI, 0);
  ctx.arc(800, 388, 18, Math.PI, 0);
  ctx.arc(855, 396, 15, Math.PI, 0);
  ctx.fill();

  // River strip
  ctx.strokeStyle = '#5FA8D3';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(210, 232);
  ctx.quadraticCurveTo(370, 285, 420, 315);
  ctx.stroke();

  // Zone dividers & cards at bottom
  const zones = [
    { x: 48, w: 168, label: 'ZONA 1', name: 'Hutan Atas & Mata Air', tag: 'Sasi Darat · Lindung', color: C.forest, bg: C.forestSoft },
    { x: 222, w: 168, label: 'ZONA 2', name: 'Kebun Cengkeh & Pala', tag: 'Sasi Darat · Produksi', color: C.forestMid, bg: C.forestSoft },
    { x: 396, w: 168, label: 'ZONA 3', name: 'Hutan Sagu & Sungai', tag: 'Sasi Sungai · Air Tawar', color: C.teal, bg: '#E6F2F3' },
    { x: 570, w: 168, label: 'ZONA 4', name: 'Permukiman & Baileo', tag: 'Sasi Dalam Negeri', color: C.bronze, bg: C.bronzeSoft },
    { x: 744, w: 168, label: 'ZONA 5', name: 'Pesisir & Terumbu', tag: 'Sasi Laut · Lola/Teripang', color: C.lapis, bg: C.lapisSoft },
  ];

  zones.forEach((z, idx) => {
    const cx = z.x + z.w / 2;
    ctx.strokeStyle = C.rule;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, 355);
    ctx.lineTo(cx, 412);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = z.color;
    ctx.beginPath();
    ctx.arc(cx, idx === 0 ? 200 : idx === 1 ? 260 : idx === 2 ? 295 : idx === 3 ? 318 : 352, 6, 0, Math.PI * 2);
    ctx.fill();

    roundRect(ctx, z.x, 420, z.w, 92, 6, z.bg, z.color, 1.4);
    ctx.fillStyle = z.color;
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(z.label, cx, 444);

    ctx.fillStyle = C.ink;
    ctx.font = '600 13px "Source Serif 4", Georgia, serif';
    wrapText(ctx, z.name, cx, 466, z.w - 16, 16);

    ctx.fillStyle = C.muted;
    ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(z.tag, cx, 500);
  });

  // Altitude direction hint
  ctx.fillStyle = C.muted;
  ctx.font = '500 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('← Dataran Tinggi / Hulu', 56, 148);
  ctx.textAlign = 'right';
  ctx.fillText('Perairan Pesisir / Hilir →', W - 56, 148);
}

function renderKelembagaan(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 6.1 · Tata Kelola Adat', 'Struktur Kelembagaan Adat Pelaksana Sasi Negeri Iha');

  // Top: Raja
  roundRect(ctx, 355, 134, 250, 74, 8, C.bronzeSoft, C.bronze, 2);
  ctx.fillStyle = C.bronze;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OTORITAS TERTINGGI ADAT', 480, 156);
  ctx.fillStyle = C.ink;
  ctx.font = '600 18px "Fraunces", Georgia, serif';
  ctx.fillText('Raja Negeri Iha', 480, 180);
  ctx.fillStyle = C.muted;
  ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Pengesahan keputusan & pelindung adat', 480, 198);

  // Middle: Saniri Negeri
  drawArrow(ctx, 480, 208, 480, 240, C.bronze);
  roundRect(ctx, 290, 242, 380, 76, 8, C.paperDeep, C.ink, 1.5);
  ctx.fillStyle = C.ink;
  ctx.font = '600 17px "Fraunces", Georgia, serif';
  ctx.fillText('Saniri Negeri (Lembaga Musyawarah)', 480, 270);
  ctx.fillStyle = C.muted;
  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, 'Merumuskan aturan buka–tutup sasi, jenis komoditas, jadwal panen, dan besaran sanksi restoratif.', 480, 292, 350, 16);

  // Bottom branches: Kewang & Marinyo
  drawArrow(ctx, 390, 318, 250, 358, C.forest);
  drawArrow(ctx, 570, 318, 710, 358, C.lapis);

  roundRect(ctx, 88, 360, 324, 96, 8, C.forestSoft, C.forest, 1.6);
  ctx.fillStyle = C.forest;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PENGAWASAN & EKOLOGI', 250, 382);
  ctx.fillStyle = C.ink;
  ctx.font = '600 17px "Fraunces", Georgia, serif';
  ctx.fillText('Kewang (Darat & Laut)', 250, 405);
  ctx.fillStyle = C.muted;
  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, 'Memasang tanda janur sasi, berpatroli di kebun/pesisir, dan melaporkan kondisi ekosistem.', 250, 426, 294, 16);

  roundRect(ctx, 548, 360, 324, 96, 8, C.lapisSoft, C.lapis, 1.6);
  ctx.fillStyle = C.lapis;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('KOMUNIKASI & TITAH LISAN', 710, 382);
  ctx.fillStyle = C.ink;
  ctx.font = '600 17px "Fraunces", Georgia, serif';
  ctx.fillText('Marinyo (Pewarta Negeri)', 710, 405);
  ctx.fillStyle = C.muted;
  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, 'Meniup tahuri & menyampaikan Titah Marinyo agar seluruh warga memahami batas dan waktu sasi.', 710, 426, 294, 16);

  // Foundation bar: Masyarakat Adat
  drawArrow(ctx, 250, 456, 360, 480, C.forest);
  drawArrow(ctx, 710, 456, 600, 480, C.lapis);
  roundRect(ctx, 130, 482, 700, 42, 6, C.ink);
  ctx.fillStyle = '#FBF9F5';
  ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Masyarakat Adat Negeri Iha · Penjaga Kepatuhan, Pewaris Nilai, & Penerima Manfaat Lestari', 480, 508);
}

function renderSiklusSasi(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 7.1 · Mekanisme Konservasi', 'Siklus Delapan Tahap Tutup Sasi dan Buka Sasi');

  const cx = 480;
  const cy = 330;
  const R = 152;

  // Outer ring
  ctx.strokeStyle = C.rule;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.stroke();

  // Center emblem
  ctx.fillStyle = C.forestSoft;
  ctx.beginPath();
  ctx.arc(cx, cy, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = C.forest;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = C.forest;
  ctx.font = '600 16px "Fraunces", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Keseimbangan', cx, cy - 6);
  ctx.fillText('Ekologi Adat', cx, cy + 16);
  ctx.fillStyle = C.muted;
  ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Siklus Berkelanjutan', cx, cy + 36);

  const steps = [
    { label: '1. Pengamatan', sub: 'Cek kondisi alam', color: C.forest },
    { label: '2. Musyawarah', sub: 'Sidang Saniri', color: C.bronze },
    { label: '3. Doa Adat', sub: 'Restu bersama', color: C.bronze },
    { label: '4. Titah Marinyo', sub: 'Tahuri & maklumat', color: C.lapis },
    { label: '5. Tanda Sasi', sub: 'Pemasangan janur', color: C.forest },
    { label: '6. Masa Jeda', sub: 'Regenerasi biota', color: C.teal },
    { label: '7. Buka Sasi', sub: 'Panen terukur', color: C.bronze },
    { label: '8. Evaluasi', sub: 'Laporan Kewang', color: C.lapis },
  ];

  steps.forEach((s, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI * 2) / steps.length;
    const x = cx + Math.cos(angle) * R;
    const y = cy + Math.sin(angle) * R;

    const bw = 148;
    const bh = 48;
    roundRect(ctx, x - bw / 2, y - bh / 2, bw, bh, 6, C.paper, s.color, 1.8);
    ctx.fillStyle = s.color;
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(s.label, x, y - 3);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(s.sub, x, y + 14);
  });
}

function renderFiqhBiah(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 8.1 · Integrasi Nilai', 'Kerangka Temu Fiqh al-Bi’ah dan Pranata Adat Sasi');

  const leftItems = [
    { title: 'Khalifah fil Ard', desc: 'Manusia sebagai pemelihara, bukan perusak bumi' },
    { title: 'Al-Mizan (Keseimbangan)', desc: 'Menjaga proporsi dan daya pulih ekosistem' },
    { title: 'La Darar wa La Dirar', desc: 'Larangan menimbulkan kerusakan bagi sesama' },
    { title: 'Hifz al-Bi’ah & Amanah', desc: 'Menjaga lingkungan sebagai bagian maqasid' },
  ];

  const rightItems = [
    { title: 'Tutup Sasi Berjangka', desc: 'Memberi waktu tumbuh pohon dan biota laut' },
    { title: 'Pengawasan Kewang', desc: 'Akuntabilitas sosial menjaga batas kawasan' },
    { title: 'Musyawarah Saniri', desc: 'Keputusan kolektif yang adil & transparan' },
    { title: 'Distribusi Panen Adil', desc: 'Kemanfaatan bagi warga & generasi mendatang' },
  ];

  ctx.fillStyle = C.forest;
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PRINSIP FIQH AL-BI’AH', 200, 146);

  ctx.fillStyle = C.lapis;
  ctx.fillText('PRAKTIK ADAT SASI NEGERI IHA', 760, 146);

  leftItems.forEach((item, i) => {
    const y = 166 + i * 86;
    roundRect(ctx, 56, y, 288, 70, 6, C.forestSoft, C.forest, 1.4);
    ctx.fillStyle = C.ink;
    ctx.font = '600 14px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(item.title, 74, y + 28);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.desc, 74, y + 50);

    drawArrow(ctx, 344, y + 35, 405, 310, C.forest);
  });

  rightItems.forEach((item, i) => {
    const y = 166 + i * 86;
    roundRect(ctx, 616, y, 288, 70, 6, C.lapisSoft, C.lapis, 1.4);
    ctx.fillStyle = C.ink;
    ctx.font = '600 14px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(item.title, 634, y + 28);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(item.desc, 634, y + 50);

    drawArrow(ctx, 616, y + 35, 555, 310, C.lapis);
  });

  // Center bridge
  roundRect(ctx, 406, 250, 148, 120, 10, C.bronzeSoft, C.bronze, 2);
  ctx.fillStyle = C.bronze;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('TITIK TEMU', 480, 278);
  ctx.fillStyle = C.ink;
  ctx.font = '600 16px "Fraunces", Georgia, serif';
  wrapText(ctx, 'Etika Ekologi Pulau Kecil Berkelanjutan', 480, 304, 124, 20);
}

function renderRantaiEkologi(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 4.1 · Ekosistem Pesisir', 'Jaring Ekologi Sasi Laut dan Ketahanan Pangan Negeri');

  const nodes = [
    { x: 165, y: 205, w: 210, h: 78, title: 'Terumbu Karang', desc: 'Habitat & pemecah ombak alami', color: C.lapis, bg: C.lapisSoft },
    { x: 480, y: 175, w: 210, h: 78, title: 'Padang Lamun', desc: 'Penangkap sedimen & pakan ikan', color: C.teal, bg: '#E6F2F3' },
    { x: 795, y: 205, w: 210, h: 78, title: 'Lola & Teripang', desc: 'Pembersih alga & pasir pantai', color: C.bronze, bg: C.bronzeSoft },
    { x: 265, y: 390, w: 225, h: 80, title: 'Ikan Karang Muda', desc: 'Tumbuh aman saat masa tutup sasi', color: C.lapis, bg: C.lapisSoft },
    { x: 695, y: 390, w: 225, h: 80, title: 'Ekonomi & Pangan', desc: 'Panen terukur untuk kesejahteraan', color: C.forest, bg: C.forestSoft },
  ];

  // Connections
  drawArrow(ctx, 270, 200, 375, 180, C.muted);
  drawArrow(ctx, 585, 180, 690, 200, C.muted);
  drawArrow(ctx, 180, 245, 245, 348, C.lapis);
  drawArrow(ctx, 480, 215, 315, 348, C.teal);
  drawArrow(ctx, 780, 245, 720, 348, C.bronze);
  drawArrow(ctx, 378, 390, 582, 390, C.forest);

  nodes.forEach((n) => {
    roundRect(ctx, n.x - n.w / 2, n.y - n.h / 2, n.w, n.h, 8, n.bg, n.color, 1.6);
    ctx.fillStyle = n.color;
    ctx.font = '600 15px "Fraunces", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(n.title, n.x, n.y - 6);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, n.desc, n.x, n.y + 15, n.w - 22, 15);
  });

  // Footer note box
  roundRect(ctx, 64, 466, W - 128, 48, 6, C.paperDeep, C.rule, 1);
  ctx.fillStyle = C.ink;
  ctx.font = '500 12px "Source Serif 4", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Ketika sasi dibuka sebelum lola dan ikan dewasa berkembang biak, seluruh rantai ekologi pesisir ikut melemah.', W / 2, 495);
}

function renderAlurKarya(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 9.1 · Metodologi Penciptaan', 'Tujuh Tahap Pengembangan Buku & Sasi Interaktif');

  const stages = [
    { no: '01', name: 'Pengumpulan Data', desc: '2x kunjungan lapangan, wawancara & observasi' },
    { no: '02', name: 'Pengolahan Data', desc: 'Transkripsi, terjemahan istilah & draf naskah' },
    { no: '03', name: 'Produksi Karya', desc: 'Buku, ilustrasi, video, 3D, QR Code & AR' },
    { no: '04', name: 'Validasi Adat', desc: 'Uji keaslian substansi & pengujian media' },
    { no: '05', name: 'Revisi Final', desc: 'Penyempurnaan layout & kesiapan cetak' },
    { no: '06', name: 'Diseminasi', desc: '170 buku cetak & sosialisasi 85 peserta' },
    { no: '07', name: 'Pelaporan', desc: 'Dokumentasi luaran & artikel ilmiah' },
  ];

  // Top row (01-04)
  stages.slice(0, 4).forEach((st, i) => {
    const x = 52 + i * 220;
    const y = 160;
    roundRect(ctx, x, y, 194, 122, 8, i === 3 ? C.bronzeSoft : C.forestSoft, i === 3 ? C.bronze : C.forest, 1.5);
    ctx.fillStyle = i === 3 ? C.bronze : C.forest;
    ctx.font = '700 22px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(st.no, x + 16, y + 34);
    ctx.fillStyle = C.ink;
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.name, x + 16, y + 60);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, st.desc, x + 16, y + 82, 162, 16, 'left');
    if (i < 3) drawArrow(ctx, x + 194, y + 61, x + 219, y + 61, C.muted);
  });

  // Connector down from 04 to 05
  drawArrow(ctx, 809, 282, 809, 326, C.bronze);
  ctx.strokeStyle = C.muted;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(809, 326);
  ctx.lineTo(160, 326);
  ctx.stroke();
  drawArrow(ctx, 160, 326, 160, 348, C.lapis);

  // Bottom row (05-07)
  stages.slice(4).forEach((st, i) => {
    const x = 160 + i * 228;
    const y = 350;
    roundRect(ctx, x, y, 200, 124, 8, C.lapisSoft, C.lapis, 1.5);
    ctx.fillStyle = C.lapis;
    ctx.font = '700 22px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(st.no, x + 16, y + 34);
    ctx.fillStyle = C.ink;
    ctx.font = '600 14px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(st.name, x + 16, y + 60);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, st.desc, x + 16, y + 82, 168, 16, 'left');
    if (i < 2) drawArrow(ctx, x + 200, y + 62, x + 227, y + 62, C.muted);
  });
}

function renderTandaSasi(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 3.1 · Simbol Visual Adat', 'Anatomi dan Makna Tanda Sasi (Daun Kelapa Muda)');

  // Drawn coconut trunk in center-left
  roundRect(ctx, 210, 150, 110, 345, 10, '#C7B59B', '#8C7456', 2);
  // Trunk rings
  ctx.strokeStyle = '#9D8768';
  ctx.lineWidth = 1.5;
  for (let y = 185; y < 480; y += 34) {
    ctx.beginPath();
    ctx.moveTo(214, y);
    ctx.lineTo(316, y + 4);
    ctx.stroke();
  }

  // Woven janur sasi band
  roundRect(ctx, 196, 265, 138, 66, 8, '#D7DFA6', '#5F7135', 2);
  ctx.strokeStyle = '#7C8E46';
  for (let x = 208; x < 326; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 265);
    ctx.lineTo(x + 12, 331);
    ctx.moveTo(x + 12, 265);
    ctx.lineTo(x, 331);
    ctx.stroke();
  }

  // Fronds pointing upward
  ctx.fillStyle = '#9AB060';
  [-28, -14, 0, 14, 28].forEach((offset) => {
    ctx.beginPath();
    ctx.moveTo(265 + offset * 0.5, 265);
    ctx.quadraticCurveTo(265 + offset * 2.2, 210, 265 + offset * 3, 180 + Math.abs(offset));
    ctx.lineTo(265 + offset * 0.9, 265);
    ctx.fill();
  });

  // Annotations on right
  const notes = [
    { y: 185, targetY: 205, title: '1. Pucuk Janur Mengembang', text: 'Simbol kehidupan baru dan harapan kesuburan hasil kebun setelah masa jeda.' },
    { y: 278, targetY: 295, title: '2. Simpul Anyaman Pengikat', text: 'Melambangkan ikatan hukum adat serta kesepakatan bersama seluruh warga negeri.' },
    { y: 375, targetY: 365, title: '3. Posisi Setinggi Pandangan', text: 'Mudah terlihat dari jalur setapak agar menjadi pengingat etis sebelum memetik.' },
    { y: 455, targetY: 440, title: '4. Bahan Alami Terurai', text: 'Seluruh penanda berasal dari alam tanpa plastik atau limbah yang mencemari kebun.' },
  ];

  notes.forEach((n) => {
    drawArrow(ctx, 412, n.y + 18, 336, n.targetY, C.forest);
    roundRect(ctx, 416, n.y - 16, 480, 68, 6, C.forestSoft, C.forest, 1.2);
    ctx.fillStyle = C.forest;
    ctx.font = '600 14px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(n.title, 434, n.y + 8);
    ctx.fillStyle = C.muted;
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, n.text, 434, n.y + 28, 444, 15, 'left');
  });
}

function renderKalenderSasi(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 5.1 · Ritme Tahunan', 'Ilustrasi Kalender Musim, Angin, dan Pengaturan Sasi');

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const startX = 210;
  const colW = 58;

  // Month headers
  months.forEach((m, i) => {
    const x = startX + i * colW;
    ctx.fillStyle = i % 2 === 0 ? C.paperDeep : '#E6DFD0';
    ctx.fillRect(x, 146, colW, 34);
    ctx.fillStyle = C.ink;
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(m, x + colW / 2, 168);
  });

  const rows = [
    { name: 'Angin & Gelombang', spans: [{ s: 0, e: 3, label: 'Musim Barat', c: C.lapis }, { s: 4, e: 8, label: 'Musim Timur', c: C.teal }, { s: 9, e: 12, label: 'Pancaroba', c: C.bronze }] },
    { name: 'Sasi Kelapa', spans: [{ s: 0, e: 4, label: 'Tutup Sasi', c: C.forest }, { s: 4, e: 6, label: 'Buka', c: C.gold }, { s: 6, e: 10, label: 'Tutup Sasi', c: C.forest }, { s: 10, e: 12, label: 'Buka', c: C.gold }] },
    { name: 'Sasi Cengkeh/Pala', spans: [{ s: 0, e: 6, label: 'Pemeliharaan & Tutup', c: C.forestMid }, { s: 6, e: 10, label: 'Buka Panen', c: C.gold }, { s: 10, e: 12, label: 'Pemulihan', c: C.forestMid }] },
    { name: 'Sasi Laut (Lola)', spans: [{ s: 0, e: 10, label: 'Masa Jeda Regenerasi Laut', c: C.lapis }, { s: 10, e: 12, label: 'Panen Terukur', c: C.bronze }] },
    { name: 'Sasi Sungai', spans: [{ s: 0, e: 5, label: 'Perlindungan Hulu', c: C.teal }, { s: 5, e: 7, label: 'Panen', c: C.gold }, { s: 7, e: 12, label: 'Tutup & Bersih Sungai', c: C.teal }] },
  ];

  rows.forEach((r, ri) => {
    const y = 200 + ri * 60;
    ctx.fillStyle = C.ink;
    ctx.font = '600 13px "Source Serif 4", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(r.name, 52, y + 26);

    r.spans.forEach((sp) => {
      const sx = startX + sp.s * colW + 2;
      const sw = (sp.e - sp.s) * colW - 4;
      roundRect(ctx, sx, y + 4, sw, 36, 4, sp.c);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(sp.label, sx + sw / 2, y + 26);
    });
  });

  ctx.fillStyle = C.muted;
  ctx.font = 'italic 11.5px "Source Serif 4", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Catatan: Jadwal aktual buka dan tutup sasi ditetapkan melalui musyawarah Saniri Negeri sesuai kondisi iklim dan kematangan sumber daya.', 52, 514);
}

function renderMatriksSanksi(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 6.2 · Keadilan Restoratif', 'Tingkatan Pembinaan dan Sanksi Pelanggaran Sasi');

  const levels = [
    { step: 'Tingkat 1', title: 'Teguran Lisan & Edukasi', desc: 'Pelanggaran ringan pertama karena ketidaktahuan batas tanda sasi. Kewang menjelaskan makna larangan.', color: C.forest, bg: C.forestSoft },
    { step: 'Tingkat 2', title: 'Pengembalian & Peringatan Adat', desc: 'Hasil yang dipetik dikembalikan untuk kepentingan negeri disertai peringatan tertulis di hadapan Saniri.', color: C.teal, bg: '#E6F2F3' },
    { step: 'Tingkat 3', title: 'Denda Adat & Kerja Pemulihan', desc: 'Kewajiban menanam kembali bibit, membersihkan pantai/sungai, atau kontribusi fasilitas umum negeri.', color: C.bronze, bg: C.bronzeSoft },
    { step: 'Tingkat 4', title: 'Sanksi Berat Musyawarah Besar', desc: 'Untuk pelanggaran berulang atau merusak ekosistem secara disengaja, diputuskan Raja & Saniri Negeri.', color: C.lapis, bg: C.lapisSoft },
  ];

  levels.forEach((lv, i) => {
    const x = 60 + i * 36;
    const y = 148 + i * 92;
    const w = W - 120 - i * 36;
    roundRect(ctx, x, y, w, 76, 6, lv.bg, lv.color, 1.5);
    ctx.fillStyle = lv.color;
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(lv.step.toUpperCase(), x + 20, y + 24);
    ctx.fillStyle = C.ink;
    ctx.font = '600 16px "Fraunces", Georgia, serif';
    ctx.fillText(lv.title, x + 20, y + 46);
    ctx.fillStyle = C.muted;
    ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(lv.desc, x + 20, y + 65);
  });
}

function renderPetaArQr(ctx: CanvasRenderingContext2D) {
  drawTitleBar(ctx, 'Diagram 9.2 · Arsitektur Media', 'Ekosistem Terpadu Buku Cetak & "Sasi Interaktif" (AR/QR)');

  // Left: Printed book
  roundRect(ctx, 70, 178, 220, 260, 8, C.paperDeep, C.bronze, 2);
  ctx.fillStyle = C.bronze;
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MEDIA UTAMA', 180, 212);
  ctx.fillStyle = C.ink;
  ctx.font = '600 20px "Fraunces", Georgia, serif';
  wrapText(ctx, 'Buku Panduan Ekologi Sasi', 180, 250, 176, 26);
  ctx.fillStyle = C.muted;
  ctx.font = '400 12px "Plus Jakarta Sans", sans-serif';
  wrapText(ctx, '120 Halaman · Foto · Ilustrasi · Infografis · AR/QR', 180, 326, 176, 18);
  roundRect(ctx, 134, 378, 92, 36, 4, C.ink);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('PINDAI QR', 180, 401);

  drawArrow(ctx, 290, 308, 372, 308, C.ink);

  // Center: Mobile companion
  roundRect(ctx, 378, 162, 188, 292, 18, C.ink);
  roundRect(ctx, 392, 184, 160, 248, 8, C.paper);
  ctx.fillStyle = C.forest;
  ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('SASI INTERAKTIF', 472, 212);
  ctx.fillStyle = C.ink;
  ctx.font = '600 16px "Fraunces", Georgia, serif';
  wrapText(ctx, 'Pendamping Digital & AR', 472, 240, 132, 22);
  roundRect(ctx, 412, 286, 120, 48, 6, C.forestSoft, C.forest, 1);
  ctx.fillStyle = C.forest;
  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Audio & Video', 472, 315);
  roundRect(ctx, 412, 348, 120, 48, 6, C.lapisSoft, C.lapis, 1);
  ctx.fillStyle = C.lapis;
  ctx.fillText('Model 3D & AR', 472, 377);

  // Right: 4 outputs
  const modules = [
    { y: 158, title: 'Audio Titah Marinyo', desc: 'Rekaman asli narasi lisan & transkripsi', color: C.bronze, bg: C.bronzeSoft },
    { y: 244, title: 'Model 3D Tanda Sasi', desc: 'Visualisasi objek budaya & terumbu karang', color: C.forest, bg: C.forestSoft },
    { y: 330, title: 'Video Praktik Lapangan', desc: 'Dokumentasi prosesi tutup & buka sasi', color: C.lapis, bg: C.lapisSoft },
    { y: 416, title: 'Peta & Kuis Edukasi', desc: 'Refleksi siswa & diskusi muatan lokal', color: C.teal, bg: '#E6F2F3' },
  ];

  modules.forEach((m) => {
    drawArrow(ctx, 566, 308, 622, m.y + 32, m.color);
    roundRect(ctx, 626, m.y, 274, 66, 6, m.bg, m.color, 1.4);
    ctx.fillStyle = m.color;
    ctx.font = '600 13.5px "Fraunces", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(m.title, 644, m.y + 26);
    ctx.fillStyle = C.muted;
    ctx.font = '400 11.5px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(m.desc, 644, m.y + 47);
  });
}

const RENDERERS: Record<DiagramId, (ctx: CanvasRenderingContext2D) => void> = {
  'peta-zona': renderPetaZona,
  kelembagaan: renderKelembagaan,
  'siklus-sasi': renderSiklusSasi,
  'fiqh-biah': renderFiqhBiah,
  'rantai-ekologi': renderRantaiEkologi,
  'alur-karya': renderAlurKarya,
  'tanda-sasi': renderTandaSasi,
  'kalender-sasi': renderKalenderSasi,
  'matriks-sanksi': renderMatriksSanksi,
  'peta-ar-qr': renderPetaArQr,
};

const dataUrlCache = new Map<DiagramId, string>();

export function renderDiagramToCanvas(canvas: HTMLCanvasElement, id: DiagramId): void {
  const ctx = setupCanvas(canvas);
  RENDERERS[id](ctx);
}

export function getDiagramDataUrl(id: DiagramId): string {
  const cached = dataUrlCache.get(id);
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  renderDiagramToCanvas(canvas, id);
  const url = canvas.toDataURL('image/png');
  dataUrlCache.set(id, url);
  return url;
}

export async function getDiagramArrayBuffer(id: DiagramId): Promise<ArrayBuffer> {
  const url = getDiagramDataUrl(id);
  const res = await fetch(url);
  return res.arrayBuffer();
}
