import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  ImageRun,
  PageBreak,
  PageNumber,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  convertMillimetersToTwip,
} from 'docx';
import { saveAs } from 'file-saver';
import { BOOK_METADATA, ILLUSTRATIONS } from '../data/assets';
import { getKidsCommentary } from '../data/kidsCommentary';
import { getAutoIllustrationForPage } from '../data/pageIllustrations';
import type {
  BookPage,
  ExportOptions,
  IllustrationId,
  PageBlock,
  PaperSize,
} from '../types/book';
import { getChapterTheme, type ChapterTheme } from './bookThemes';
import { getDiagramArrayBuffer } from './diagrams';
import { getQrArrayBuffer } from './qr';

const COLOR = {
  ink: '1C1917',
  muted: '57534E',
  soft: '78716C',
  rule: 'D6CEBE',
  paper: 'FAF7F0',
  forest: '14532D',
  forestSoft: 'E9F2EC',
  lapis: '1E3A5F',
  lapisSoft: 'EAF0F6',
  bronze: '78350F',
  bronzeSoft: 'F7EFE6',
  white: 'FFFFFF',
};

const FONT_DISPLAY = 'Georgia';
const FONT_BODY = 'Cambria';
const FONT_UI = 'Calibri';

const PAPER_MM: Record<PaperSize, { width: number; height: number; margin: number; imgW: number }> = {
  A5: { width: 148, height: 210, margin: 14, imgW: 410 },
  B5: { width: 176, height: 250, margin: 18, imgW: 495 },
  A4: { width: 210, height: 297, margin: 22, imgW: 590 },
};

const illustrationCache = new Map<IllustrationId, { data: ArrayBuffer; width: number; height: number }>();

async function loadIllustrationBuffer(
  id: IllustrationId
): Promise<{ data: ArrayBuffer; width: number; height: number } | null> {
  const cached = illustrationCache.get(id);
  if (cached) return cached;

  try {
    const src = ILLUSTRATIONS[id].src;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error(`Gagal memuat gambar ${id}`));
      img.src = src;
    });

    const maxW = 1000;
    const scale = img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
    const w = Math.round(img.naturalWidth * scale);
    const h = Math.round(img.naturalHeight * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0, w, h);

    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/jpeg', 0.86));
    if (!blob) return null;
    const data = await blob.arrayBuffer();
    const result = { data, width: w, height: h };
    illustrationCache.set(id, result);
    return result;
  } catch {
    return null;
  }
}

function tonePalette(tone: 'forest' | 'lapis' | 'bronze' = 'forest') {
  if (tone === 'lapis') return { border: '0284C7', bg: 'F0F9FF', text: '0C4A6E' };
  if (tone === 'bronze') return { border: 'D97706', bg: 'FFFBEB', text: '78350F' };
  return { border: '16A34A', bg: 'F0FDF4', text: '14532D' };
}

function filterPages(pages: BookPage[], options: ExportOptions): BookPage[] {
  if (options.scope === 'sample') {
    return pages.slice(0, 22);
  }
  if (options.scope === 'chapter' && options.chapterCode) {
    return pages.filter((p) => p.chapterCode === options.chapterCode);
  }
  return pages;
}

export async function exportBookToDocx(
  allPages: BookPage[],
  options: ExportOptions,
  onProgress?: (percent: number, stage: string) => void
): Promise<{ filename: string; pageCount: number }> {
  const pages = filterPages(allPages, options);
  const paper = PAPER_MM[options.paperSize];
  const imgMaxWidth = paper.imgW;

  onProgress?.(5, 'Menyiapkan ilustrasi cat air & foto dokumenter...');

  // Preload required illustrations
  const illIds = new Set<IllustrationId>();
  if (options.includeIllustrations) {
    pages.forEach((p) => {
      p.blocks.forEach((b) => {
        if (b.type === 'illustration') illIds.add(b.id);
      });
      const auto = getAutoIllustrationForPage(p);
      if (auto) illIds.add(auto.id);
    });
  }
  for (const id of illIds) {
    await loadIllustrationBuffer(id);
  }

  onProgress?.(25, 'Merender diagram infografis vektor...');

  // Preload diagrams
  const diagramBuffers = new Map<string, ArrayBuffer>();
  if (options.includeDiagrams) {
    const dIds = new Set<string>();
    pages.forEach((p) =>
      p.blocks.forEach((b) => {
        if (b.type === 'diagram') dIds.add(b.id);
      })
    );
    for (const id of dIds) {
      const buf = await getDiagramArrayBuffer(id as Parameters<typeof getDiagramArrayBuffer>[0]);
      diagramBuffers.set(id, buf);
    }
  }

  onProgress?.(45, 'Membuat kode QR interaktif...');

  // Preload QR codes
  const qrBuffers = new Map<string, ArrayBuffer>();
  if (options.includeQrCodes) {
    const qCodes = new Set<string>();
    pages.forEach((p) =>
      p.blocks.forEach((b) => {
        if (b.type === 'qr') qCodes.add(b.data.code);
      })
    );
    for (const code of qCodes) {
      const buf = await getQrArrayBuffer(code);
      qrBuffers.set(code, buf);
    }
  }

  onProgress?.(60, `Menyusun ${pages.length} halaman dokumen Word...`);

  const children: (Paragraph | Table)[] = [];

  for (let pIdx = 0; pIdx < pages.length; pIdx++) {
    const page = pages[pIdx];
    const theme = getChapterTheme(page.chapterCode);

    if (pIdx > 0) {
      children.push(
        new Paragraph({
          children: [new PageBreak()],
          spacing: { before: 0, after: 0 },
        })
      );
    }

    // Cover page special layout
    if (page.variant === 'cover') {
      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 120, after: 100 },
          children: [
            new TextRun({
              text: 'BUKU PANDUAN EKOLOGI BUDAYA  ·  TAHUN 2026',
              font: FONT_UI,
              size: 16,
              bold: true,
              color: COLOR.forest,
              characterSpacing: 40,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 40, after: 80 },
          children: [
            new TextRun({
              text: BOOK_METADATA.title,
              font: FONT_DISPLAY,
              size: 46,
              bold: true,
              color: COLOR.ink,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 180 },
          children: [
            new TextRun({
              text: page.subtitle ?? BOOK_METADATA.subtitle,
              font: FONT_BODY,
              size: 22,
              italics: true,
              color: COLOR.muted,
            }),
          ],
        })
      );

      if (options.includeIllustrations) {
        const cov = illustrationCache.get('cover');
        if (cov) {
          const targetW = Math.round(imgMaxWidth * 0.78);
          const targetH = Math.round((targetW * cov.height) / cov.width);
          children.push(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 40, after: 160 },
              children: [
                new ImageRun({
                  data: cov.data,
                  type: 'jpg',
                  transformation: { width: targetW, height: targetH },
                }),
              ],
            })
          );
        }
      }

      children.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 140, after: 40 },
          shading: { fill: theme.softBgHex, type: ShadingType.CLEAR },
          border: {
            top: { style: BorderStyle.SINGLE, size: 12, color: theme.primaryHex, space: 8 },
          },
          children: [
            new TextRun({
              text: 'EDISI ANAK PENUH WARNA  ·  REKOMENDASI KERTAS TEBAL ANTI-ROBEK',
              font: FONT_UI,
              size: 14,
              bold: true,
              color: theme.primaryHex,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 20, after: 40 },
          shading: { fill: theme.softBgHex, type: ShadingType.CLEAR },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 6, color: theme.borderHex, space: 8 },
          },
          children: [
            new TextRun({
              text: BOOK_METADATA.author,
              font: FONT_DISPLAY,
              size: 24,
              bold: true,
              color: COLOR.ink,
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 20, after: 0 },
          children: [
            new TextRun({
              text: 'Negeri Iha · Kecamatan Huamual · Kabupaten Seram Bagian Barat · Maluku',
              font: FONT_UI,
              size: 16,
              color: COLOR.muted,
            }),
          ],
        })
      );
      continue;
    }

    // Colorful top ribbon bar per chapter
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              new TableCell({
                width: { size: 75, type: WidthType.PERCENTAGE },
                shading: { fill: theme.primaryHex, type: ShadingType.CLEAR },
                margins: { top: 45, bottom: 45, left: 100, right: 80 },
                borders: {
                  top: { style: BorderStyle.NONE },
                  bottom: { style: BorderStyle.NONE },
                  left: { style: BorderStyle.NONE },
                  right: { style: BorderStyle.NONE },
                },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: (page.runningHeader || BOOK_METADATA.title).toUpperCase(),
                        font: FONT_UI,
                        size: 13,
                        bold: true,
                        color: COLOR.white,
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 25, type: WidthType.PERCENTAGE },
                shading: { fill: theme.secondaryHex, type: ShadingType.CLEAR },
                margins: { top: 45, bottom: 45, left: 80, right: 100 },
                borders: {
                  top: { style: BorderStyle.NONE },
                  bottom: { style: BorderStyle.NONE },
                  left: { style: BorderStyle.NONE },
                  right: { style: BorderStyle.NONE },
                },
                children: [
                  new Paragraph({
                    alignment: AlignmentType.RIGHT,
                    children: [
                      new TextRun({
                        text: page.chapterCode,
                        font: FONT_UI,
                        size: 13,
                        bold: true,
                        color: COLOR.white,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      new Paragraph({ spacing: { after: 60 } })
    );

    // Standard page kicker & heading
    if (page.kicker) {
      children.push(
        new Paragraph({
          alignment: page.variant === 'title' ? AlignmentType.CENTER : AlignmentType.LEFT,
          spacing: { before: page.variant === 'chapter-opener' ? 160 : 20, after: 40 },
          children: [
            new TextRun({
              text: page.kicker.toUpperCase(),
              font: FONT_UI,
              size: 15,
              bold: true,
              color: theme.primaryHex,
              characterSpacing: 30,
            }),
          ],
        })
      );
    }

    if (page.heading) {
      children.push(
        new Paragraph({
          heading: page.variant === 'chapter-opener' ? HeadingLevel.HEADING_1 : HeadingLevel.HEADING_2,
          alignment: page.variant === 'title' ? AlignmentType.CENTER : AlignmentType.LEFT,
          spacing: { before: 0, after: page.subtitle ? 70 : 120 },
          shading:
            page.variant === 'chapter-opener'
              ? { fill: theme.softBgHex, type: ShadingType.CLEAR }
              : undefined,
          border:
            page.variant === 'chapter-opener' || page.variant === 'title'
              ? { bottom: { style: BorderStyle.SINGLE, size: 12, color: theme.borderHex, space: 6 } }
              : undefined,
          children: [
            new TextRun({
              text: page.heading,
              font: FONT_DISPLAY,
              size: page.variant === 'chapter-opener' || page.variant === 'title' ? 30 : 23,
              bold: true,
              color: theme.textDarkHex,
            }),
          ],
        })
      );
    }

    if (page.subtitle) {
      children.push(
        new Paragraph({
          alignment: page.variant === 'title' ? AlignmentType.CENTER : AlignmentType.LEFT,
          spacing: { before: 20, after: 140 },
          children: [
            new TextRun({
              text: page.subtitle,
              font: FONT_BODY,
              size: 18,
              italics: true,
              color: COLOR.muted,
            }),
          ],
        })
      );
    }

    // Auto Storybook Illustration for almost every content page
    if (options.includeIllustrations) {
      const autoArt = getAutoIllustrationForPage(page);
      if (autoArt) {
        const cachedAuto = illustrationCache.get(autoArt.id);
        if (cachedAuto) {
          const targetW = Math.round(imgMaxWidth * 0.86);
          const targetH = Math.round((targetW * cachedAuto.height) / cachedAuto.width);
          children.push(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 40, after: 25 },
              children: [
                new ImageRun({
                  data: cachedAuto.data,
                  type: 'jpg',
                  transformation: { width: targetW, height: targetH },
                }),
              ],
            }),
            new Paragraph({
              alignment: AlignmentType.CENTER,
              spacing: { before: 0, after: 90 },
              children: [
                new TextRun({
                  text: `${ILLUSTRATIONS[autoArt.id].title} — `,
                  font: FONT_UI,
                  size: 14,
                  bold: true,
                  color: theme.textDarkHex,
                }),
                new TextRun({
                  text: autoArt.caption,
                  font: FONT_BODY,
                  size: 14,
                  italics: true,
                  color: COLOR.muted,
                }),
              ],
            })
          );
        }
      }
    }

    // Blocks
    for (const block of page.blocks) {
      if (block.type === 'worksheet' && !options.includeWorksheets) continue;
      const converted = buildWordBlock(
        block,
        options,
        imgMaxWidth,
        diagramBuffers,
        qrBuffers,
        theme
      );
      children.push(...converted);
    }

    // Engaging Kids Commentary Paragraph Box
    const commentary = getKidsCommentary(page.pageNumber, page.chapterCode);
    if (commentary) {
      children.push(
        new Paragraph({ spacing: { before: 80, after: 0 } }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { fill: theme.cardBgHex, type: ShadingType.CLEAR },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: theme.borderHex },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: theme.borderHex },
                    left: { style: BorderStyle.SINGLE, size: 24, color: theme.secondaryHex },
                    right: { style: BorderStyle.SINGLE, size: 6, color: theme.borderHex },
                  },
                  margins: { top: 110, bottom: 110, left: 160, right: 150 },
                  children: [
                    new Paragraph({
                      spacing: { after: 40 },
                      children: [
                        new TextRun({
                          text: `[${theme.commentaryBadge.toUpperCase()}]  `,
                          font: FONT_UI,
                          size: 14,
                          bold: true,
                          color: theme.secondaryHex,
                        }),
                        new TextRun({
                          text: commentary.title,
                          font: FONT_DISPLAY,
                          size: 17,
                          bold: true,
                          color: theme.textDarkHex,
                        }),
                      ],
                    }),
                    new Paragraph({
                      alignment: AlignmentType.JUSTIFIED,
                      spacing: { line: 270, after: 0 },
                      children: [
                        new TextRun({
                          text: commentary.text,
                          font: FONT_BODY,
                          size: 16.5,
                          color: COLOR.ink,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        })
      );
    }

    // Explicit page footer stamp inside body for exact visual match
    children.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { before: 100, after: 0 },
        children: [
          new TextRun({
            text: `Halaman ${page.pageNumber} dari ${allPages.length} · Edisi Anak`,
            font: FONT_UI,
            size: 14,
            bold: true,
            color: theme.primaryHex,
          }),
        ],
      })
    );
  }

  onProgress?.(85, 'Mengemas berkas Microsoft Word (.docx)...');

  const doc = new Document({
    background: {
      color: 'FEF5E4',
    },
    creator: BOOK_METADATA.author,
    title: BOOK_METADATA.fullTitle,
    description: `Buku Panduan Ekologi Budaya Sasi Negeri Iha Pulau Seram (Edisi Lengkap ${allPages.length} Halaman).`,
    sections: [
      {
        properties: {
          page: {
            size: {
              width: convertMillimetersToTwip(paper.width),
              height: convertMillimetersToTwip(paper.height),
            },
            margin: {
              top: convertMillimetersToTwip(paper.margin),
              bottom: convertMillimetersToTwip(paper.margin),
              left: convertMillimetersToTwip(paper.margin),
              right: convertMillimetersToTwip(paper.margin),
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: {
                  bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule, space: 4 },
                },
                children: [
                  new TextRun({
                    text: 'EKOLOGI BUDAYA SASI  ·  NEGERI IHA, PULAU SERAM',
                    font: FONT_UI,
                    size: 13,
                    color: COLOR.soft,
                    characterSpacing: 20,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: {
                  top: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule, space: 4 },
                },
                children: [
                  new TextRun({
                    text: 'Dr. H. Islamul Haq, Lc., MA.  ·  2026   |   Hal. ',
                    font: FONT_UI,
                    size: 14,
                    color: COLOR.soft,
                  }),
                  new TextRun({
                    children: [PageNumber.CURRENT],
                    font: FONT_UI,
                    size: 14,
                    bold: true,
                    color: COLOR.ink,
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const scopeSuffix =
    options.scope === 'all'
      ? `${allPages.length}_Halaman`
      : options.scope === 'sample'
      ? 'Sampel_Hal_1-22'
      : (options.chapterCode ?? 'Bab').replace(/\s+/g, '_');

  const filename = `Buku_Ekologi_Budaya_Sasi_Negeri_Iha_${scopeSuffix}_${options.paperSize}.docx`;
  saveAs(blob, filename);

  onProgress?.(100, 'Berkas Word berhasil diunduh.');
  return { filename, pageCount: pages.length };
}

function buildWordBlock(
  block: PageBlock,
  options: ExportOptions,
  imgMaxWidth: number,
  diagramBuffers: Map<string, ArrayBuffer>,
  qrBuffers: Map<string, ArrayBuffer>,
  theme: ChapterTheme
): (Paragraph | Table)[] {
  switch (block.type) {
    case 'paragraph':
      return block.text.split('\n').map(
        (line) =>
          new Paragraph({
            alignment: AlignmentType.JUSTIFIED,
            spacing: { before: 40, after: 100, line: 310 },
            children: [
              new TextRun({
                text: line,
                font: FONT_BODY,
                size: 19,
                color: COLOR.ink,
              }),
            ],
          })
      );

    case 'subheading':
      return [
        new Paragraph({
          spacing: { before: 140, after: 60 },
          children: [
            new TextRun({
              text: block.text,
              font: FONT_DISPLAY,
              size: 20,
              bold: true,
              color: theme.textDarkHex,
            }),
          ],
        }),
      ];

    case 'quote':
      return [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { fill: COLOR.paper, type: ShadingType.CLEAR },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: COLOR.rule },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: COLOR.rule },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE },
                  },
                  margins: { top: 140, bottom: 140, left: 200, right: 200 },
                  children: [
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      spacing: { after: block.attribution ? 60 : 0 },
                      children: [
                        new TextRun({
                          text: block.text,
                          font: FONT_DISPLAY,
                          size: 20,
                          italics: true,
                          color: COLOR.ink,
                        }),
                      ],
                    }),
                    ...(block.attribution
                      ? [
                          new Paragraph({
                            alignment: AlignmentType.CENTER,
                            children: [
                              new TextRun({
                                text: `— ${block.attribution}`,
                                font: FONT_UI,
                                size: 15,
                                color: COLOR.muted,
                              }),
                            ],
                          }),
                        ]
                      : []),
                  ],
                }),
              ],
            }),
          ],
        }),
        new Paragraph({ spacing: { after: 80 } }),
      ];

    case 'callout': {
      const p = tonePalette(block.tone);
      return [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  shading: { fill: p.bg, type: ShadingType.CLEAR },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: p.border },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: p.border },
                    left: { style: BorderStyle.SINGLE, size: 4, color: p.border },
                    right: { style: BorderStyle.SINGLE, size: 4, color: p.border },
                  },
                  margins: { top: 120, bottom: 120, left: 160, right: 160 },
                  children: [
                    new Paragraph({
                      spacing: { after: 40 },
                      children: [
                        new TextRun({
                          text: block.title,
                          font: FONT_UI,
                          size: 17,
                          bold: true,
                          color: p.text,
                        }),
                      ],
                    }),
                    ...block.body.split('\n').map(
                      (line) =>
                        new Paragraph({
                          spacing: { after: 30, line: 270 },
                          children: [
                            new TextRun({
                              text: line,
                              font: FONT_BODY,
                              size: 17,
                              color: COLOR.ink,
                            }),
                          ],
                        })
                    ),
                  ],
                }),
              ],
            }),
          ],
        }),
        new Paragraph({ spacing: { after: 100 } }),
      ];
    }

    case 'list': {
      const out: Paragraph[] = [];
      if (block.title) {
        out.push(
          new Paragraph({
            spacing: { before: 80, after: 40 },
            children: [
              new TextRun({
                text: block.title,
                font: FONT_UI,
                size: 17,
                bold: true,
                color: COLOR.ink,
              }),
            ],
          })
        );
      }
      block.items.forEach((item, idx) => {
        out.push(
          new Paragraph({
            spacing: { before: 20, after: 55, line: 280 },
            indent: { left: 320, hanging: 200 },
            children: [
              new TextRun({
                text: block.ordered ? `${idx + 1}. ` : '• ',
                font: FONT_UI,
                size: 17,
                bold: true,
                color: COLOR.forest,
              }),
              new TextRun({
                text: item,
                font: FONT_BODY,
                size: 18,
                color: COLOR.ink,
              }),
            ],
          })
        );
      });
      return out;
    }

    case 'table': {
      const out: (Paragraph | Table)[] = [];
      if (block.data.caption) {
        out.push(
          new Paragraph({
            spacing: { before: 80, after: 50 },
            children: [
              new TextRun({
                text: block.data.caption,
                font: FONT_UI,
                size: 16,
                bold: true,
                color: COLOR.muted,
              }),
            ],
          })
        );
      }

      const headerRow = new TableRow({
        tableHeader: true,
        children: block.data.headers.map(
          (h) =>
            new TableCell({
              shading: { fill: theme.primaryHex, type: ShadingType.CLEAR },
              margins: { top: 80, bottom: 80, left: 100, right: 100 },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: theme.primaryHex },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: theme.primaryHex },
                left: { style: BorderStyle.SINGLE, size: 4, color: theme.primaryHex },
                right: { style: BorderStyle.SINGLE, size: 4, color: theme.primaryHex },
              },
              children: [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: h,
                      font: FONT_UI,
                      size: 16,
                      bold: true,
                      color: COLOR.white,
                    }),
                  ],
                }),
              ],
            })
        ),
      });

      const bodyRows = block.data.rows.map(
        (row, rIdx) =>
          new TableRow({
            children: row.map(
              (cell) =>
                new TableCell({
                  shading: { fill: rIdx % 2 === 1 ? theme.softBgHex : 'FFFDF5', type: ShadingType.CLEAR },
                  margins: { top: 70, bottom: 70, left: 100, right: 100 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: theme.borderHex },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: theme.borderHex },
                    left: { style: BorderStyle.SINGLE, size: 4, color: theme.borderHex },
                    right: { style: BorderStyle.SINGLE, size: 4, color: theme.borderHex },
                  },
                  children: [
                    new Paragraph({
                      spacing: { line: 240 },
                      children: [
                        new TextRun({
                          text: cell,
                          font: FONT_BODY,
                          size: 16,
                          color: COLOR.ink,
                        }),
                      ],
                    }),
                  ],
                })
            ),
          })
      );

      out.push(
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [headerRow, ...bodyRows],
        }),
        new Paragraph({ spacing: { after: 100 } })
      );
      return out;
    }

    case 'illustration': {
      if (!options.includeIllustrations) return [];
      const cached = illustrationCache.get(block.id);
      if (!cached) {
        return [
          new Paragraph({
            spacing: { before: 80, after: 80 },
            children: [
              new TextRun({
                text: `[${block.figureLabel}: ${block.caption}]`,
                font: FONT_UI,
                size: 16,
                italics: true,
                color: COLOR.muted,
              }),
            ],
          }),
        ];
      }
      const targetW = imgMaxWidth;
      const targetH = Math.round((targetW * cached.height) / cached.width);
      return [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 40 },
          children: [
            new ImageRun({
              data: cached.data,
              type: 'jpg',
              transformation: { width: targetW, height: targetH },
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 120 },
          children: [
            new TextRun({
              text: `${block.figureLabel} — `,
              font: FONT_UI,
              size: 15,
              bold: true,
              color: COLOR.ink,
            }),
            new TextRun({
              text: block.caption,
              font: FONT_BODY,
              size: 15,
              italics: true,
              color: COLOR.muted,
            }),
          ],
        }),
      ];
    }

    case 'diagram': {
      if (!options.includeDiagrams) return [];
      const buf = diagramBuffers.get(block.id);
      if (!buf) return [];
      const targetW = imgMaxWidth;
      const targetH = Math.round((targetW * 560) / 960);
      return [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 80, after: 40 },
          children: [
            new ImageRun({
              data: buf,
              type: 'png',
              transformation: { width: targetW, height: targetH },
            }),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 0, after: 110 },
          children: [
            new TextRun({
              text: `${block.figureLabel} — `,
              font: FONT_UI,
              size: 15,
              bold: true,
              color: COLOR.ink,
            }),
            new TextRun({
              text: block.caption,
              font: FONT_BODY,
              size: 15,
              italics: true,
              color: COLOR.muted,
            }),
          ],
        }),
      ];
    }

    case 'qr': {
      if (!options.includeQrCodes) return [];
      const buf = qrBuffers.get(block.data.code);
      return [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [
                new TableCell({
                  width: { size: 22, type: WidthType.PERCENTAGE },
                  shading: { fill: COLOR.paper, type: ShadingType.CLEAR },
                  margins: { top: 80, bottom: 80, left: 80, right: 80 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                    left: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                    right: { style: BorderStyle.NONE },
                  },
                  children: buf
                    ? [
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          children: [
                            new ImageRun({
                              data: buf,
                              type: 'png',
                              transformation: { width: 76, height: 76 },
                            }),
                          ],
                        }),
                      ]
                    : [
                        new Paragraph({
                          children: [new TextRun({ text: 'QR', font: FONT_UI, bold: true })],
                        }),
                      ],
                }),
                new TableCell({
                  width: { size: 78, type: WidthType.PERCENTAGE },
                  shading: { fill: COLOR.paper, type: ShadingType.CLEAR },
                  margins: { top: 90, bottom: 90, left: 100, right: 120 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                    bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                  },
                  children: [
                    new Paragraph({
                      spacing: { after: 30 },
                      children: [
                        new TextRun({
                          text: `SASI INTERAKTIF  ·  ${block.data.mediaType.toUpperCase()}  ·  ${block.data.code}`,
                          font: FONT_UI,
                          size: 13,
                          bold: true,
                          color: COLOR.lapis,
                        }),
                      ],
                    }),
                    new Paragraph({
                      spacing: { after: 30 },
                      children: [
                        new TextRun({
                          text: block.data.title,
                          font: FONT_DISPLAY,
                          size: 18,
                          bold: true,
                          color: COLOR.ink,
                        }),
                      ],
                    }),
                    new Paragraph({
                      children: [
                        new TextRun({
                          text: block.data.description,
                          font: FONT_BODY,
                          size: 16,
                          color: COLOR.muted,
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
        new Paragraph({ spacing: { after: 90 } }),
      ];
    }

    case 'kv':
      return [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: block.items.map(
            (item) =>
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 32, type: WidthType.PERCENTAGE },
                    shading: { fill: COLOR.paper, type: ShadingType.CLEAR },
                    margins: { top: 60, bottom: 60, left: 90, right: 90 },
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                      left: { style: BorderStyle.NONE },
                      right: { style: BorderStyle.NONE },
                    },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: item.label,
                            font: FONT_UI,
                            size: 15,
                            bold: true,
                            color: COLOR.muted,
                          }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 68, type: WidthType.PERCENTAGE },
                    margins: { top: 60, bottom: 60, left: 90, right: 90 },
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLOR.rule },
                      left: { style: BorderStyle.NONE },
                      right: { style: BorderStyle.NONE },
                    },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: item.value,
                            font: FONT_BODY,
                            size: 17,
                            color: COLOR.ink,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              })
          ),
        }),
        new Paragraph({ spacing: { after: 100 } }),
      ];

    case 'worksheet': {
      const out: Paragraph[] = [
        new Paragraph({
          spacing: { before: 80, after: 60 },
          children: [
            new TextRun({
              text: block.prompt,
              font: FONT_UI,
              size: 16,
              bold: true,
              color: COLOR.forest,
            }),
          ],
        }),
      ];
      block.fields.forEach((f) => {
        out.push(
          new Paragraph({
            spacing: { before: 60, after: 40 },
            children: [
              new TextRun({
                text: f,
                font: FONT_BODY,
                size: 17,
                color: COLOR.ink,
              }),
            ],
          }),
          new Paragraph({
            spacing: { before: 120, after: 60 },
            border: { bottom: { style: BorderStyle.DOTTED, size: 4, color: COLOR.soft } },
            children: [new TextRun({ text: ' ', size: 16 })],
          })
        );
      });
      return out;
    }

    case 'signature':
      return [
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 120, after: 100 },
          children: [
            new TextRun({
              text: block.placeDate,
              font: FONT_BODY,
              size: 17,
              color: COLOR.ink,
            }),
          ],
        }),
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: [
            new TableRow({
              children: [block.leftRole, block.rightRole].map((role, idx) => {
                const name = idx === 0 ? block.leftName : block.rightName;
                return new TableCell({
                  width: { size: 50, type: WidthType.PERCENTAGE },
                  borders: {
                    top: { style: BorderStyle.NONE },
                    bottom: { style: BorderStyle.NONE },
                    left: { style: BorderStyle.NONE },
                    right: { style: BorderStyle.NONE },
                  },
                  children: [
                    ...role.split('\n').map(
                      (rLine) =>
                        new Paragraph({
                          alignment: AlignmentType.CENTER,
                          children: [
                            new TextRun({
                              text: rLine,
                              font: FONT_UI,
                              size: 16,
                              color: COLOR.muted,
                            }),
                          ],
                        })
                    ),
                    new Paragraph({ spacing: { before: 520, after: 0 } }),
                    new Paragraph({
                      alignment: AlignmentType.CENTER,
                      children: [
                        new TextRun({
                          text: name,
                          font: FONT_DISPLAY,
                          size: 17,
                          bold: true,
                          color: COLOR.ink,
                        }),
                      ],
                    }),
                  ],
                });
              }),
            }),
          ],
        }),
      ];

    case 'tocList':
      return [
        new Table({
          width: { size: 100, type: WidthType.PERCENTAGE },
          rows: block.entries.map(
            (e) =>
              new TableRow({
                children: [
                  new TableCell({
                    width: { size: 84, type: WidthType.PERCENTAGE },
                    margins: { top: 30, bottom: 30, left: 40, right: 40 },
                    borders: {
                      top: { style: BorderStyle.NONE },
                      bottom: { style: BorderStyle.DOTTED, size: 2, color: COLOR.rule },
                      left: { style: BorderStyle.NONE },
                      right: { style: BorderStyle.NONE },
                    },
                    children: [
                      new Paragraph({
                        children: [
                          ...(e.chapter
                            ? [
                                new TextRun({
                                  text: `${e.chapter}  `,
                                  font: FONT_UI,
                                  size: 15,
                                  bold: true,
                                  color: COLOR.forest,
                                }),
                              ]
                            : []),
                          new TextRun({
                            text: e.label,
                            font: e.chapter ? FONT_DISPLAY : FONT_BODY,
                            size: e.chapter ? 17 : 16,
                            bold: Boolean(e.chapter),
                            color: COLOR.ink,
                          }),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    width: { size: 16, type: WidthType.PERCENTAGE },
                    margins: { top: 30, bottom: 30, left: 40, right: 40 },
                    borders: {
                      top: { style: BorderStyle.NONE },
                      bottom: { style: BorderStyle.DOTTED, size: 2, color: COLOR.rule },
                      left: { style: BorderStyle.NONE },
                      right: { style: BorderStyle.NONE },
                    },
                    children: [
                      new Paragraph({
                        alignment: AlignmentType.RIGHT,
                        children: [
                          new TextRun({
                            text: e.page,
                            font: FONT_UI,
                            size: 15,
                            bold: Boolean(e.chapter),
                            color: COLOR.muted,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              })
          ),
        }),
      ];

    case 'glossary':
      return block.entries.map(
        (g) =>
          new Paragraph({
            spacing: { before: 35, after: 45, line: 260 },
            children: [
              new TextRun({
                text: g.term,
                font: FONT_DISPLAY,
                size: 17,
                bold: true,
                color: COLOR.forest,
              }),
              ...(g.origin
                ? [
                    new TextRun({
                      text: ` (${g.origin})`,
                      font: FONT_UI,
                      size: 14,
                      italics: true,
                      color: COLOR.soft,
                    }),
                  ]
                : []),
              new TextRun({
                text: ` — ${g.definition}`,
                font: FONT_BODY,
                size: 16,
                color: COLOR.ink,
              }),
            ],
          })
      );

    case 'notesLines': {
      const out: Paragraph[] = [];
      if (block.heading) {
        out.push(
          new Paragraph({
            spacing: { before: 80, after: 60 },
            children: [
              new TextRun({
                text: block.heading,
                font: FONT_UI,
                size: 16,
                bold: true,
                color: COLOR.muted,
              }),
            ],
          })
        );
      }
      for (let i = 0; i < block.count; i++) {
        out.push(
          new Paragraph({
            spacing: { before: 160, after: 20 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 3, color: COLOR.rule } },
            children: [new TextRun({ text: ' ', size: 12 })],
          })
        );
      }
      return out;
    }

    case 'spacer':
      return [
        new Paragraph({
          spacing: {
            before: block.size === 'lg' ? 320 : block.size === 'md' ? 180 : 80,
            after: 0,
          },
          children: [new TextRun({ text: '' })],
        }),
      ];

    default:
      return [];
  }
}
