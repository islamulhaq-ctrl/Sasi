import type { BookPart, BookPage, ChapterMeta } from '../types/book';
import { PART1_FRONT_MATTER } from './bookContent/part1_frontMatter';
import { PART2_CHAPTERS_1_TO_2 } from './bookContent/part2_chapters1to2';
import { PART3_CHAPTERS_3_TO_5 } from './bookContent/part3_chapters3to5';
import { PART4_CHAPTERS_6_TO_7 } from './bookContent/part4_chapters6to7';
import { PART5_CHAPTERS_8_TO_9 } from './bookContent/part5_chapters8to9';
import { PART6_BACK_MATTER } from './bookContent/part6_backMatter';
import { PART7_EXPANSION_120 } from './bookContent/part7_expansion120';

export const BOOK_PAGES: BookPage[] = [
  ...PART1_FRONT_MATTER,
  ...PART2_CHAPTERS_1_TO_2,
  ...PART3_CHAPTERS_3_TO_5,
  ...PART4_CHAPTERS_6_TO_7,
  ...PART5_CHAPTERS_8_TO_9,
  ...PART6_BACK_MATTER,
  ...PART7_EXPANSION_120,
];

export const CHAPTER_SUMMARIES: ChapterMeta[] = [
  {
    code: 'AWAL',
    title: 'Halaman Awal & Pengantar',
    part: 'awal',
    startPage: 1,
    endPage: 12,
    summary: 'Sampul, lembar pengesahan, pengantar penulis, prakata adat, petunjuk AR/QR, daftar isi, dan peta konsep.',
  },
  {
    code: 'BAB 1',
    title: 'Negeri Iha & Bentang Ekologi Pulau Seram',
    part: 'ekologi',
    startPage: 13,
    endPage: 21,
    summary: 'Geografi Jazirah Huamual, lima zona ekologi, kerentanan pulau kecil, dan refleksi lingkungan.',
  },
  {
    code: 'BAB 2',
    title: 'Mengenal Tradisi Sasi di Maluku & Negeri Iha',
    part: 'ekologi',
    startPage: 22,
    endPage: 30,
    summary: 'Filosofi tutup–buka sasi, akar historis, perbandingan Nusantara, empat pilar sasi, dan peran pemuda.',
  },
  {
    code: 'BAB 3',
    title: 'Sasi Darat: Penjaga Hutan Rempah & Pangan',
    part: 'ekologi',
    startPage: 31,
    endPage: 39,
    summary: 'Ilustrasi kebun rempah, cengkeh, pala, kelapa, sagu, anatomi tanda sasi, dan studi kasus kebun.',
  },
  {
    code: 'BAB 4',
    title: 'Sasi Laut: Konservasi Terumbu Karang & Pesisir',
    part: 'ekologi',
    startPage: 40,
    endPage: 48,
    summary: 'Penampang bawah laut, biota lola & teripang, padang lamun, jaring ekologi, dan etika pantai.',
  },
  {
    code: 'BAB 5',
    title: 'Sasi Sungai & Sasi Dalam Negeri',
    part: 'ekologi',
    startPage: 49,
    endPage: 57,
    summary: 'Hutan sagu, mata air tawar, ketertiban sosial kampung, kalender musim, dan matriks empat pilar.',
  },
  {
    code: 'BAB 6',
    title: 'Kelembagaan Adat: Raja, Saniri, Kewang & Marinyo',
    part: 'kelembagaan',
    startPage: 58,
    endPage: 66,
    summary: 'Struktur tata kelola adat, dialog musyawarah Baileo, dan skema sanksi edukatif-restoratif.',
  },
  {
    code: 'BAB 7',
    title: 'Prosesi Tutup Sasi, Buka Sasi & Titah Marinyo',
    part: 'kelembagaan',
    startPage: 67,
    endPage: 74,
    summary: 'Siklus 8 tahap, pelat prosesi adat, struktur Titah Marinyo, audio tahuri, dan panen raya bersama.',
  },
  {
    code: 'BAB 8',
    title: 'Fiqh al-Bi’ah: Etika Ekologi Islam & Kearifan Sasi',
    part: 'fiqh-digital',
    startPage: 75,
    endPage: 81,
    summary: 'Khalifah, al-mizan, la darar, amanah, perbandingan hima & sasi, serta etika melawan israf.',
  },
  {
    code: 'BAB 9',
    title: 'Panduan Media Digital “Sasi Interaktif” (QR & AR)',
    part: 'fiqh-digital',
    startPage: 82,
    endPage: 88,
    summary: 'Arsitektur cetak-digital, katalog kode QR, 7 tahap penciptaan karya, validasi adat, dan diseminasi.',
  },
  {
    code: 'BAB 10',
    title: 'Modul Pembelajaran, Lembar Kerja & Studi Kasus',
    part: 'lampiran',
    startPage: 89,
    endPage: 94,
    summary: 'Panduan guru, LKPD, simulasi sidang Saniri, kuis evaluasi, proyek Duta Sasi Muda, dan rubrik diri.',
  },
  {
    code: 'LAMPIRAN',
    title: 'Glosarium, Pustaka, Indeks & Lembar Validasi',
    part: 'lampiran',
    startPage: 95,
    endPage: 100,
    summary: 'Glosarium A–T, daftar pustaka, indeks istilah, catatan lapangan siswa, dan profil penulis.',
  },
  {
    code: 'GALERI',
    title: 'Galeri Foto Dokumenter Hidup Negeri Iha',
    part: 'ekologi',
    startPage: 101,
    endPage: 108,
    summary: 'Enam foto dokumenter hidup (cengkeh/pala, karang lola, sungai sagu, tahuri, Baileo, perahu semang) & lembar amati.',
  },
  {
    code: 'BAB 11',
    title: 'Realitas Tertambah (AR): Menghidupkan Halaman Buku',
    part: 'fiqh-digital',
    startPage: 109,
    endPage: 114,
    summary: 'Penjelasan AR vs VR, 3 langkah cara kerja AR, lembar marker cetak 3D, dan aktivitas eksperimen AR.',
  },
  {
    code: 'BAB 12',
    title: 'Panduan Game Edukasi “Sasi Interaktif”',
    part: 'lampiran',
    startPage: 115,
    endPage: 120,
    summary: 'Panduan Patroli Kewang, Penjaga Sasi, Kuis Cerdas, kartu rekor siswa, lembar validasi & sampul belakang.',
  },
];

export const PART_LABELS: Record<BookPart | 'all', string> = {
  all: 'Semua Bagian',
  awal: 'Halaman Awal',
  ekologi: 'Ekologi & Galeri',
  kelembagaan: 'Adat & Prosesi',
  'fiqh-digital': 'Fiqh, QR & AR',
  lampiran: 'LKPD, Game & Lampiran',
};
