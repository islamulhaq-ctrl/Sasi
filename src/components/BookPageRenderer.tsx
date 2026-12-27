import React, { useState } from 'react';
import {
  Droplets,
  Flower2,
  Heart,
  Image as ImageIcon,
  Leaf,
  Music,
  Sparkles,
  Star,
  Sun,
  Waves,
} from 'lucide-react';
import { BOOK_METADATA, ILLUSTRATIONS } from '../data/assets';
import { getKidsCommentary } from '../data/kidsCommentary';
import { getAutoIllustrationForPage } from '../data/pageIllustrations';
import type { BookPage, IllustrationId, PageBlock, QrBlockData } from '../types/book';
import { getChapterTheme, type ChapterTheme } from '../utils/bookThemes';
import { DiagramCanvas } from './DiagramCanvas';
import { QrCompanionCard } from './QrCompanionCard';

interface BookPageRendererProps {
  page: BookPage;
  onOpenQr?: (data: QrBlockData) => void;
  onJumpPage?: (pageNum: number) => void;
}

const MotifIcon: React.FC<{ motif: ChapterTheme['motif']; className?: string }> = ({
  motif,
  className = 'h-4 w-4',
}) => {
  switch (motif) {
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'spice':
      return <Flower2 className={className} aria-hidden="true" />;
    case 'wave':
      return <Waves className={className} aria-hidden="true" />;
    case 'river':
      return <Droplets className={className} aria-hidden="true" />;
    case 'drum':
      return <Music className={className} aria-hidden="true" />;
    case 'sparkle':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'heart':
      return <Heart className={className} aria-hidden="true" />;
    case 'star':
    default:
      return <Star className={className} aria-hidden="true" />;
  }
};

const IllustrationPlate: React.FC<{
  id: IllustrationId;
  figureLabel: string;
  caption: string;
  theme: ChapterTheme;
  isCover?: boolean;
}> = ({ id, figureLabel, caption, theme, isCover = false }) => {
  const [failed, setFailed] = useState(false);
  const meta = ILLUSTRATIONS[id];

  return (
    <figure className={isCover ? 'mx-auto w-full max-w-[335px]' : 'my-3.5'}>
      <div
        className={`relative overflow-hidden rounded-2xl border-[3px] shadow-sm ${
          isCover ? 'aspect-[3/4]' : 'aspect-[4/3]'
        }`}
        style={{
          borderColor: theme.border,
          backgroundColor: theme.softBg,
        }}
      >
        {!failed ? (
          <img
            src={meta.src}
            alt={meta.title}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center"
            style={{ background: theme.coverGradient }}
          >
            <ImageIcon className="h-9 w-9" style={{ color: theme.primary }} aria-hidden="true" />
            <p className="font-display text-sm font-semibold text-[#1C1917]">{meta.title}</p>
            <p className="text-xs text-[#57534E]">{meta.subtitle}</p>
          </div>
        )}
      </div>
      {!isCover && (
        <figcaption
          className="mt-2.5 rounded-xl px-3 py-2 font-serif text-[12px] italic leading-snug text-[#44403C]"
          style={{ backgroundColor: theme.softBg, border: `1px solid ${theme.border}` }}
        >
          <span
            className="font-sans not-italic font-bold"
            style={{ color: theme.textDark }}
          >
            {figureLabel}
          </span>{' '}
          — {caption}
        </figcaption>
      )}
    </figure>
  );
};

const toneStyles = (tone: 'forest' | 'lapis' | 'bronze' = 'forest') => {
  if (tone === 'lapis') {
    return {
      container: 'border-[#7DD3FC] bg-[#F0F9FF]',
      accentBar: '#0284C7',
      title: 'text-[#0C4A6E]',
    };
  }
  if (tone === 'bronze') {
    return {
      container: 'border-[#FCD34D] bg-[#FFFBEB]',
      accentBar: '#D97706',
      title: 'text-[#78350F]',
    };
  }
  return {
    container: 'border-[#86EFAC] bg-[#F0FDF4]',
    accentBar: '#16A34A',
    title: 'text-[#14532D]',
  };
};

const parseFirstPageNumber = (pageText: string): number | null => {
  const match = pageText.match(/\d+/);
  if (!match) return null;
  const num = parseInt(match[0], 10);
  return num >= 1 && num <= BOOK_METADATA.totalPages ? num : null;
};

export const BookPageRenderer: React.FC<BookPageRendererProps> = ({
  page,
  onOpenQr,
  onJumpPage,
}) => {
  const theme = getChapterTheme(page.chapterCode);
  const commentary = getKidsCommentary(page.pageNumber, page.chapterCode);
  const autoArt = getAutoIllustrationForPage(page);

  const renderBlock = (block: PageBlock, idx: number) => {
    switch (block.type) {
      case 'paragraph':
        return (
          <div key={idx} className="space-y-2.5">
            {block.text.split('\n').map((line, li) => (
              <p
                key={li}
                className={`book-prose text-justify text-[13.5px] leading-[1.75] text-[#292524] ${
                  block.dropCap && li === 0 ? 'font-medium' : ''
                }`}
              >
                {block.dropCap && li === 0 ? (
                  <>
                    <span
                      className="font-display float-left mr-2.5 mt-0.5 flex h-11 w-11 items-center justify-center rounded-xl text-[26px] font-bold leading-none text-white shadow-sm"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {line.charAt(0)}
                    </span>
                    {line.slice(1)}
                  </>
                ) : (
                  line
                )}
              </p>
            ))}
          </div>
        );

      case 'subheading':
        return (
          <div key={idx} className="flex items-center gap-2 pt-2">
            <span
              className="inline-block h-4 w-1.5 shrink-0 rounded-full"
              style={{ backgroundColor: theme.secondary }}
            />
            <h3
              className="font-display text-[15.5px] font-bold tracking-tight"
              style={{ color: theme.textDark }}
            >
              {block.text}
            </h3>
          </div>
        );

      case 'quote':
        return (
          <blockquote
            key={idx}
            className="my-3 rounded-2xl border-2 px-5 py-4 text-center shadow-xs"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.border,
            }}
          >
            <div
              className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: theme.secondary }}
            >
              <MotifIcon motif={theme.motif} className="h-3.5 w-3.5" />
            </div>
            <p
              className="font-display text-[14.5px] italic font-medium leading-relaxed"
              style={{ color: theme.textDark }}
            >
              {block.text}
            </p>
            {block.attribution && (
              <footer className="mt-2 text-[11px] font-semibold text-[#57534E]">
                — {block.attribution}
              </footer>
            )}
          </blockquote>
        );

      case 'callout': {
        const s = toneStyles(block.tone);
        return (
          <div
            key={idx}
            className={`my-2.5 overflow-hidden rounded-2xl border-2 ${s.container}`}
          >
            <div className="flex items-center gap-2 px-4 py-2 text-white" style={{ backgroundColor: s.accentBar }}>
              <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <p className="text-[12px] font-bold tracking-wide">{block.title}</p>
            </div>
            <div className="space-y-1.5 p-3.5">
              {block.body.split('\n').map((line, li) => (
                <p key={li} className="book-prose text-[12.8px] leading-relaxed text-[#292524]">
                  {line}
                </p>
              ))}
            </div>
          </div>
        );
      }

      case 'list':
        return (
          <div
            key={idx}
            className="my-2.5 rounded-2xl border p-3.5"
            style={{ backgroundColor: `${theme.softBg}CC`, borderColor: theme.border }}
          >
            {block.title && (
              <p
                className="mb-2 text-[12.5px] font-bold"
                style={{ color: theme.textDark }}
              >
                {block.title}
              </p>
            )}
            {block.ordered ? (
              <ol className="book-prose space-y-2 text-[13px] leading-[1.6]">
                {block.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-sans text-[10.5px] font-bold text-white"
                      style={{ backgroundColor: theme.primary }}
                    >
                      {i + 1}
                    </span>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="book-prose space-y-2 text-[13px] leading-[1.6]">
                {block.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: i % 2 === 0 ? theme.primary : theme.secondary }}
                    />
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );

      case 'table':
        return (
          <div key={idx} className="my-3 overflow-x-auto">
            {block.data.caption && (
              <p
                className="mb-1.5 text-[12px] font-bold"
                style={{ color: theme.textDark }}
              >
                {block.data.caption}
              </p>
            )}
            <div
              className="overflow-hidden rounded-xl border-2"
              style={{ borderColor: theme.border }}
            >
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="text-white" style={{ backgroundColor: theme.primary }}>
                    {block.data.headers.map((h, i) => (
                      <th
                        key={i}
                        className="px-2.5 py-2 text-[11.5px] font-bold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.data.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      style={{
                        backgroundColor:
                          ri % 2 === 1 ? theme.softBg : 'rgba(255, 251, 242, 0.80)',
                      }}
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className="book-prose tabular-nums border-t px-2.5 py-1.5 align-top text-[12px] leading-snug text-[#292524]"
                          style={{ borderColor: theme.border }}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'illustration':
        return (
          <IllustrationPlate
            key={idx}
            id={block.id}
            figureLabel={block.figureLabel}
            caption={block.caption}
            theme={theme}
            isCover={page.variant === 'cover'}
          />
        );

      case 'diagram':
        return (
          <figure key={idx} className="my-3">
            <div
              className="overflow-hidden rounded-2xl border-[3px] p-1.5 shadow-xs"
              style={{ borderColor: theme.border, backgroundColor: 'rgba(255, 251, 243, 0.85)' }}
            >
              <DiagramCanvas id={block.id} />
            </div>
            <figcaption
              className="mt-2 rounded-xl px-3 py-1.5 font-serif text-[12px] italic leading-snug text-[#44403C]"
              style={{ backgroundColor: theme.softBg, border: `1px solid ${theme.border}` }}
            >
              <span className="font-sans not-italic font-bold" style={{ color: theme.textDark }}>
                {block.figureLabel}
              </span>{' '}
              — {block.caption}
            </figcaption>
          </figure>
        );

      case 'qr':
        return <QrCompanionCard key={idx} data={block.data} compact onOpenPreview={onOpenQr} />;

      case 'kv':
        return (
          <dl
            key={idx}
            className="my-2.5 overflow-hidden rounded-2xl border-2 divide-y"
            style={{ borderColor: theme.border, backgroundColor: 'rgba(255, 251, 243, 0.75)' }}
          >
            {block.items.map((item, i) => (
              <div
                key={i}
                className="grid grid-cols-1 gap-1 px-3.5 py-2 sm:grid-cols-12 sm:gap-3"
                style={{
                  backgroundColor:
                    i % 2 === 1 ? `${theme.softBg}CC` : 'rgba(255, 252, 244, 0.65)',
                  borderColor: theme.border,
                }}
              >
                <dt
                  className="text-[11.5px] font-bold sm:col-span-4"
                  style={{ color: theme.textDark }}
                >
                  {item.label}
                </dt>
                <dd className="book-prose text-[12.5px] leading-snug text-[#1C1917] sm:col-span-8">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        );

      case 'worksheet':
        return (
          <div
            key={idx}
            className="my-3 space-y-3 rounded-2xl border-2 border-dashed p-4"
            style={{ borderColor: theme.primary, backgroundColor: theme.cardBg }}
          >
            <div className="space-y-1">
              {block.prompt.split('\n').map((line, i) => (
                <p
                  key={i}
                  className="text-[12.5px] font-bold"
                  style={{ color: theme.textDark }}
                >
                  {line}
                </p>
              ))}
            </div>
            <div className="space-y-4">
              {block.fields.map((field, fi) => (
                <div key={fi}>
                  <p className="book-prose text-[12.5px] font-medium text-[#1C1917]">{field}</p>
                  <div
                    className="mt-4 border-b-2 border-dotted"
                    style={{ borderColor: theme.border }}
                  />
                  <div
                    className="mt-4 border-b-2 border-dotted"
                    style={{ borderColor: theme.border }}
                  />
                </div>
              ))}
            </div>
          </div>
        );

      case 'signature':
        return (
          <div
            key={idx}
            className="mt-5 rounded-2xl border p-4 text-center"
            style={{ backgroundColor: theme.softBg, borderColor: theme.border }}
          >
            <p className="book-prose text-[12.5px] text-[#292524]">{block.placeDate}</p>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div>
                <p className="whitespace-pre-line text-[11.5px] text-[#57534E]">{block.leftRole}</p>
                <div className="h-14" />
                <p className="font-display text-[12.5px] font-semibold text-[#1C1917]">
                  {block.leftName}
                </p>
              </div>
              <div>
                <p className="whitespace-pre-line text-[11.5px] text-[#57534E]">{block.rightRole}</p>
                <div className="h-14" />
                <p className="font-display text-[12.5px] font-semibold text-[#1C1917]">
                  {block.rightName}
                </p>
              </div>
            </div>
          </div>
        );

      case 'tocList':
        return (
          <ul
            key={idx}
            className="divide-y divide-dotted rounded-2xl border px-3 py-1"
            style={{ borderColor: theme.border, backgroundColor: 'rgba(255, 251, 243, 0.76)' }}
          >
            {block.entries.map((e, i) => {
              const target = parseFirstPageNumber(e.page);
              const entryTheme = e.chapter ? getChapterTheme(e.chapter) : theme;
              return (
                <li
                  key={i}
                  className="flex items-baseline justify-between gap-2 py-1.5"
                  style={{ borderColor: theme.border }}
                >
                  <button
                    type="button"
                    disabled={!target || !onJumpPage}
                    onClick={() => target && onJumpPage?.(target)}
                    className={`min-w-0 flex-1 text-left transition-colors ${
                      target && onJumpPage ? 'cursor-pointer hover:opacity-80' : 'cursor-default'
                    } ${
                      e.chapter
                        ? 'font-display text-[12.5px] font-bold text-[#1C1917]'
                        : 'book-prose whitespace-pre text-[12px] text-[#44403C]'
                    }`}
                  >
                    {e.chapter && (
                      <span
                        className="mr-2 inline-block rounded px-1.5 py-0.5 font-sans text-[10px] font-bold tracking-wide text-white"
                        style={{ backgroundColor: entryTheme.primary }}
                      >
                        {e.chapter}
                      </span>
                    )}
                    <span>{e.label}</span>
                  </button>
                  <span
                    className="tabular-nums shrink-0 rounded px-1.5 py-0.5 text-[11px] font-bold"
                    style={{
                      color: e.chapter ? entryTheme.textDark : '#57534E',
                      backgroundColor: e.chapter ? entryTheme.softBg : 'transparent',
                    }}
                  >
                    {e.page}
                  </span>
                </li>
              );
            })}
          </ul>
        );

      case 'glossary':
        return (
          <dl key={idx} className="space-y-2">
            {block.entries.map((g, i) => (
              <div
                key={i}
                className="rounded-xl border px-3 py-2"
                style={{
                  borderColor: theme.border,
                  backgroundColor:
                    i % 2 === 1 ? `${theme.softBg}D8` : 'rgba(255, 252, 245, 0.76)',
                }}
              >
                <dt
                  className="inline font-display text-[13px] font-bold"
                  style={{ color: theme.textDark }}
                >
                  {g.term}
                </dt>
                {g.origin && (
                  <span className="ml-1.5 text-[11px] italic text-[#78716C]">({g.origin})</span>
                )}
                <dd className="mt-0.5 inline book-prose text-[12.5px] text-[#292524]">
                  {' '}
                  — {g.definition}
                </dd>
              </div>
            ))}
          </dl>
        );

      case 'notesLines':
        return (
          <div
            key={idx}
            className="mt-3 rounded-2xl border-2 border-dashed p-4"
            style={{ borderColor: theme.border, backgroundColor: 'rgba(255, 251, 243, 0.74)' }}
          >
            {block.heading && (
              <p className="mb-2 text-xs font-bold" style={{ color: theme.textDark }}>
                {block.heading}
              </p>
            )}
            <div className="space-y-6">
              {Array.from({ length: block.count }).map((_, i) => (
                <div
                  key={i}
                  className="border-b-2 border-dotted"
                  style={{ borderColor: theme.border }}
                />
              ))}
            </div>
          </div>
        );

      case 'spacer':
        return (
          <div
            key={idx}
            className={block.size === 'lg' ? 'h-6' : block.size === 'md' ? 'h-4' : 'h-2'}
          />
        );

      default:
        return null;
    }
  };

  /* =================== COVER PAGE (Hal. 1) =================== */
  if (page.variant === 'cover') {
    return (
      <article
        className="print-page-break boardbook-page relative flex min-h-[720px] flex-col justify-between overflow-hidden rounded-[24px] border-[3px] p-7 md:p-9"
        style={{
          background: theme.coverGradient,
          borderColor: theme.border,
        }}
      >
        {/* Rainbow top ribbon */}
        <div
          className="absolute inset-x-0 top-0 h-3"
          style={{ background: theme.ribbonGradient }}
        />

        {/* Decorative subtle color orbs */}
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-25"
          style={{ backgroundColor: '#F59E0B' }}
        />
        <div
          className="pointer-events-none absolute -left-12 bottom-10 h-40 w-40 rounded-full opacity-20"
          style={{ backgroundColor: '#0EA5E9' }}
        />

        <div className="relative z-10 text-center pt-2">
          <div
            className="mx-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10.5px] font-bold tracking-[0.12em] uppercase text-white shadow-sm"
            style={{ backgroundColor: theme.primary }}
          >
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{page.kicker}</span>
          </div>
          <h1
            className="font-display mt-3 text-[31px] font-bold leading-tight md:text-[36px]"
            style={{ color: '#0F172A' }}
          >
            {page.heading}
          </h1>
          <p className="book-prose mx-auto mt-2 max-w-sm text-[13.5px] font-medium italic text-[#475569]">
            {page.subtitle}
          </p>
        </div>

        <div className="relative z-10 my-4">{page.blocks.map(renderBlock)}</div>

        <div
          className="relative z-10 rounded-2xl border-2 bg-white/85 px-4 py-3.5 text-center shadow-xs"
          style={{ borderColor: theme.border }}
        >
          <p
            className="mb-1 text-[10.5px] font-bold uppercase tracking-wider"
            style={{ color: theme.primary }}
          >
            Edisi Anak Penuh Warna · Kertas Tebal Anti-Robek
          </p>
          <p className="font-display text-base font-bold text-[#1C1917]">
            {BOOK_METADATA.author}
          </p>
          <p className="mt-0.5 text-[11px] font-medium text-[#57534E]">
            Negeri Iha · Kecamatan Huamual · Seram Bagian Barat · Maluku · {BOOK_METADATA.year}
          </p>
        </div>
      </article>
    );
  }

  /* =================== BACK COVER (Hal. 120) =================== */
  if (page.variant === 'back-cover') {
    return (
      <article
        className="print-page-break boardbook-page relative flex min-h-[720px] flex-col justify-between overflow-hidden rounded-[24px] border-[3px] p-7 md:p-9"
        style={{
          background: theme.coverGradient,
          borderColor: theme.border,
        }}
      >
        <div
          className="absolute inset-x-0 top-0 h-3"
          style={{ background: theme.ribbonGradient }}
        />

        <div className="relative z-10 pt-2">
          <div className="mb-4 flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-bold tracking-wider uppercase text-white"
              style={{ backgroundColor: theme.primary }}
            >
              <MotifIcon motif={theme.motif} className="h-3.5 w-3.5" />
              <span>{page.kicker || 'Sampul Belakang'}</span>
            </span>
            <span className="text-[11px] font-bold" style={{ color: theme.textDark }}>
              Hal. {page.pageNumber}
            </span>
          </div>

          {page.heading && (
            <h2
              className="font-display mb-3 text-[24px] font-bold leading-snug md:text-[27px]"
              style={{ color: theme.textDark }}
            >
              {page.heading}
            </h2>
          )}
          {page.subtitle && (
            <p className="book-prose mb-4 text-[13.5px] italic text-[#44403C]">
              {page.subtitle}
            </p>
          )}

          <div className="space-y-3">{page.blocks.map(renderBlock)}</div>

          {autoArt && (
            <div className="mt-4">
              <IllustrationPlate
                id={autoArt.id}
                figureLabel="Ilustrasi Ceria"
                caption={autoArt.caption}
                theme={theme}
              />
            </div>
          )}
        </div>

        <div
          className="relative z-10 mt-6 rounded-2xl border-2 bg-white/85 px-4 py-3 text-center"
          style={{ borderColor: theme.border }}
        >
          <p className="text-[11px] font-bold" style={{ color: theme.primary }}>
            Terima Kasih Sudah Membaca &amp; Menjaga Alam Pulau Seram!
          </p>
          <p className="mt-0.5 text-[10.5px] text-[#57534E]">
            Ekologi Budaya Sasi · Edisi Anak Kertas Tebal · {BOOK_METADATA.year}
          </p>
        </div>
      </article>
    );
  }

  /* =================== STANDARD, OPENER, TITLE, PLATE, TOC =================== */
  return (
    <article
      className="print-page-break boardbook-page boardbook-page-pattern relative flex min-h-[720px] flex-col justify-between overflow-hidden rounded-[24px] border-[3px] p-6 md:p-7"
      style={{
        background: theme.pageGradient,
        borderColor: theme.border,
      }}
    >
      {/* Colorful top ribbon bar */}
      <div
        className="absolute inset-x-0 top-0 h-3"
        style={{ background: theme.ribbonGradient }}
      />

      {/* Soft decorative watercolor corner blooms */}
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-35"
        style={{ backgroundColor: theme.border }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full opacity-25"
        style={{ backgroundColor: theme.secondary }}
      />
      <div
        className="pointer-events-none absolute right-6 bottom-24 h-24 w-24 rounded-full opacity-15"
        style={{ backgroundColor: theme.primary }}
      />

      <div className="relative z-10 pt-1">
        {/* Playful Running Header */}
        <div
          className="mb-4 flex items-center justify-between border-b-2 pb-2.5"
          style={{ borderColor: `${theme.border}AA` }}
        >
          <span
            className="truncate pr-2 text-[10.5px] font-bold tracking-wide"
            style={{ color: theme.textDark }}
          >
            {page.runningHeader || BOOK_METADATA.title}
          </span>
          <span
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-white shadow-xs"
            style={{ backgroundColor: theme.primary }}
          >
            <MotifIcon motif={theme.motif} className="h-3 w-3" />
            <span>{page.chapterCode}</span>
          </span>
        </div>

        {/* Page Title Banner */}
        {page.variant === 'chapter-opener' ? (
          <div
            className="mb-4 rounded-2xl border-2 p-4 shadow-xs"
            style={{
              background: theme.coverGradient,
              borderColor: theme.border,
            }}
          >
            {page.kicker && (
              <p
                className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider"
                style={{ color: theme.primary }}
              >
                <MotifIcon motif={theme.motif} className="h-3 w-3" />
                <span>{page.kicker}</span>
              </p>
            )}
            {page.heading && (
              <h2
                className="font-display mt-2 text-[23px] font-bold leading-snug md:text-[26px]"
                style={{ color: theme.textDark }}
              >
                {page.heading}
              </h2>
            )}
            {page.subtitle && (
              <p className="book-prose mt-2 text-[13px] italic leading-relaxed text-[#44403C]">
                {page.subtitle}
              </p>
            )}
          </div>
        ) : (
          <div className={page.variant === 'title' ? 'my-4 text-center' : 'mb-3.5'}>
            {page.kicker && (
              <p
                className="text-[11px] font-bold uppercase tracking-wider"
                style={{ color: theme.primary }}
              >
                {page.kicker}
              </p>
            )}
            {page.heading && (
              <h2
                className={`font-display mt-1 font-bold leading-snug ${
                  page.variant === 'title'
                    ? 'border-b-2 pb-3 text-[24px] md:text-[26px]'
                    : 'text-[19px] md:text-[20.5px]'
                }`}
                style={{
                  color: theme.textDark,
                  borderColor: page.variant === 'title' ? theme.border : undefined,
                }}
              >
                {page.heading}
              </h2>
            )}
            {page.subtitle && (
              <p className="book-prose mt-2 text-[13px] italic leading-relaxed text-[#57534E]">
                {page.subtitle}
              </p>
            )}
          </div>
        )}

        {/* Auto Storybook Illustration on Content Pages */}
        {autoArt && (
          <div className="mb-3">
            <div
              className="overflow-hidden rounded-2xl border-[3px] shadow-xs"
              style={{
                borderColor: theme.border,
                backgroundColor: theme.softBg,
              }}
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={ILLUSTRATIONS[autoArt.id].src}
                  alt={ILLUSTRATIONS[autoArt.id].title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p
                className="px-3 py-1.5 font-serif text-[11.5px] italic leading-snug text-[#44403C]"
                style={{ backgroundColor: theme.softBg }}
              >
                <span className="font-sans not-italic font-bold" style={{ color: theme.textDark }}>
                  {ILLUSTRATIONS[autoArt.id].title}
                </span>{' '}
                — {autoArt.caption}
              </p>
            </div>
          </div>
        )}

        {/* Content Blocks */}
        <div className="space-y-3">{page.blocks.map(renderBlock)}</div>

        {/* Engaging Kids Commentary Paragraph Box */}
        {commentary && (
          <aside
            className="mt-4 overflow-hidden rounded-2xl border-2 shadow-xs"
            style={{
              backgroundColor: theme.cardBg,
              borderColor: theme.border,
              borderLeftWidth: '6px',
              borderLeftColor: theme.secondary,
            }}
          >
            <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-1">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-xs"
                  style={{ backgroundColor: theme.secondary }}
                >
                  <MotifIcon motif={theme.motif} className="h-3.5 w-3.5" />
                </span>
                <p
                  className="truncate text-[12px] font-bold"
                  style={{ color: theme.textDark }}
                >
                  {commentary.title}
                </p>
              </div>
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider"
                style={{
                  backgroundColor: theme.softBg,
                  color: theme.primary,
                }}
              >
                {theme.commentaryBadge}
              </span>
            </div>
            <p className="book-prose px-3.5 pb-3.5 pt-1 text-justify text-[12.6px] leading-[1.68] text-[#292524]">
              {commentary.text}
            </p>
          </aside>
        )}
      </div>

      {/* Playful Rounded Running Footer */}
      <div
        className="relative z-10 mt-5 flex items-center justify-between border-t-2 pt-2.5 text-[11px]"
        style={{ borderColor: `${theme.border}AA` }}
      >
        <span className="font-semibold text-[#57534E]">
          Ekologi Budaya Sasi · Edisi Anak
        </span>
        <span
          className="tabular-nums inline-flex items-center gap-1 rounded-full px-3 py-0.5 font-bold text-white shadow-xs"
          style={{ backgroundColor: theme.primary }}
        >
          <span>Hal. {page.pageNumber}</span>
          <span className="opacity-75">/ {BOOK_METADATA.totalPages}</span>
        </span>
      </div>
    </article>
  );
};
