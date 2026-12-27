import React, { useEffect, useState } from 'react';
import { ExternalLink, QrCode } from 'lucide-react';
import type { QrBlockData } from '../types/book';
import { getQrDataUrl } from '../utils/qr';

interface QrCompanionCardProps {
  data: QrBlockData;
  compact?: boolean;
  onOpenPreview?: (data: QrBlockData) => void;
}

export const QrCompanionCard: React.FC<QrCompanionCardProps> = ({
  data,
  compact = false,
  onOpenPreview,
}) => {
  const [src, setSrc] = useState<string>('');

  useEffect(() => {
    let active = true;
    getQrDataUrl(data.code).then((url) => {
      if (active) setSrc(url);
    });
    return () => {
      active = false;
    };
  }, [data.code]);

  return (
    <div className="flex items-start gap-4 rounded-sm border border-[#DDD6C7] bg-[#F5F1E8] p-3.5">
      <div className="shrink-0 overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] p-1">
        {src ? (
          <img
            src={src}
            alt={`Kode QR ${data.code}`}
            className={compact ? 'h-14 w-14' : 'h-16 w-16'}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className={`flex items-center justify-center text-[#78716C] ${compact ? 'h-14 w-14' : 'h-16 w-16'}`}>
            <QrCode className="h-6 w-6" aria-hidden="true" />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium tracking-wide text-[#1E3A5F]">
          Sasi Interaktif · {data.mediaType} · {data.code}
        </p>
        <h4 className="font-display mt-0.5 text-sm font-semibold text-[#1C1917]">{data.title}</h4>
        <p className="book-prose mt-1 text-[12.5px] leading-snug text-[#57534E]">{data.description}</p>
        {onOpenPreview && (
          <button
            type="button"
            onClick={() => onOpenPreview(data)}
            className="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
          >
            <span>Lihat Pratinjau Media</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
};
