export type IllustrationId =
  | 'cover'
  | 'darat'
  | 'laut'
  | 'sungai'
  | 'ceremony'
  | 'fiqh'
  | 'photo-clove'
  | 'photo-coral'
  | 'photo-river'
  | 'photo-tahuri'
  | 'photo-baileo'
  | 'photo-canoe'
  | 'kids-explore'
  | 'kids-spice'
  | 'kids-coral'
  | 'kids-river'
  | 'kids-baileo'
  | 'kids-janur'
  | 'kids-planting'
  | 'kids-tahuri'
  | 'kids-ar'
  | 'kids-harvest';

export type DiagramId =
  | 'peta-zona'
  | 'kelembagaan'
  | 'siklus-sasi'
  | 'fiqh-biah'
  | 'rantai-ekologi'
  | 'alur-karya'
  | 'tanda-sasi'
  | 'kalender-sasi'
  | 'matriks-sanksi'
  | 'peta-ar-qr';

export type BookPart =
  | 'awal'
  | 'ekologi'
  | 'kelembagaan'
  | 'fiqh-digital'
  | 'lampiran';

export interface TableBlockData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface QrBlockData {
  code: string;
  title: string;
  description: string;
  mediaType: 'Audio' | 'AR 3D' | 'Video' | 'Peta Interaktif' | 'Dokumen';
  sampleTranscript?: string;
}

export type PageBlock =
  | { type: 'paragraph'; text: string; dropCap?: boolean }
  | { type: 'subheading'; text: string }
  | { type: 'quote'; text: string; attribution?: string }
  | { type: 'callout'; title: string; body: string; tone?: 'forest' | 'lapis' | 'bronze' }
  | { type: 'list'; ordered?: boolean; title?: string; items: string[] }
  | { type: 'table'; data: TableBlockData }
  | { type: 'illustration'; id: IllustrationId; figureLabel: string; caption: string }
  | { type: 'diagram'; id: DiagramId; figureLabel: string; caption: string }
  | { type: 'qr'; data: QrBlockData }
  | { type: 'kv'; items: { label: string; value: string }[] }
  | { type: 'worksheet'; prompt: string; fields: string[]; lines?: number }
  | { type: 'signature'; leftRole: string; leftName: string; rightRole: string; rightName: string; placeDate: string }
  | { type: 'spacer'; size?: 'sm' | 'md' | 'lg' }
  | { type: 'tocList'; entries: { label: string; chapter?: string; page: string }[] }
  | { type: 'glossary'; entries: { term: string; origin?: string; definition: string }[] }
  | { type: 'notesLines'; count: number; heading?: string };

export type PageVariant =
  | 'cover'
  | 'title'
  | 'back-cover'
  | 'chapter-opener'
  | 'standard'
  | 'toc'
  | 'plate';

export interface BookPage {
  pageNumber: number;
  part: BookPart;
  chapterCode: string; // e.g. 'AWAL', 'BAB 1', 'BAB 2', ..., 'LAMPIRAN'
  chapterTitle: string;
  runningHeader: string;
  variant: PageVariant;
  kicker?: string;
  heading?: string;
  subtitle?: string;
  blocks: PageBlock[];
}

export interface ChapterMeta {
  code: string;
  title: string;
  part: BookPart;
  startPage: number;
  endPage: number;
  summary: string;
}

export type ExportScope = 'all' | 'sample' | 'chapter';
export type PaperSize = 'A5' | 'B5' | 'A4';

export interface ExportOptions {
  scope: ExportScope;
  chapterCode?: string;
  paperSize: PaperSize;
  includeIllustrations: boolean;
  includeDiagrams: boolean;
  includeQrCodes: boolean;
  includeWorksheets: boolean;
}
