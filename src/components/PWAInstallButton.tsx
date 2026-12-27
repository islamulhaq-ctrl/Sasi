import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Share,
  Smartphone,
  WifiOff,
  X,
  PlusSquare,
  MoreVertical,
} from 'lucide-react';
import QRCode from 'qrcode';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
  isInstallable: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  onNativeInstall: () => Promise<boolean>;
}

function getCurrentAppUrl(): string {
  if (typeof window === 'undefined') return '';
  return window.location.origin;
}

export const InstallGuideModal: React.FC<InstallModalProps> = ({
  open,
  onClose,
  isInstallable,
  isIOS,
  isAndroid,
  onNativeInstall,
}) => {
  const [tab, setTab] = useState<'android' | 'ios'>(isIOS ? 'ios' : 'android');
  const [targetUrl, setTargetUrl] = useState<string>(getCurrentAppUrl);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const isPreviewHost =
    targetUrl.includes('ais-dev-') ||
    targetUrl.includes('ais-pre-') ||
    targetUrl.includes('localhost');

  useEffect(() => {
    if (!open) return;
    const origin = getCurrentAppUrl();
    setTargetUrl((prev) => prev || origin);
    setTab(isIOS ? 'ios' : 'android');
  }, [open, isIOS]);

  useEffect(() => {
    if (!open || !targetUrl) return;
    const safeUrl = targetUrl.startsWith('http') ? targetUrl : `https://${targetUrl}`;
    QRCode.toDataURL(safeUrl, {
      width: 280,
      margin: 3,
      errorCorrectionLevel: 'M',
      color: { dark: '#14532D', light: '#FFFFFF' },
    })
      .then(setQrDataUrl)
      .catch(() => {});
  }, [open, targetUrl]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      globalThis.setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors inside restricted iframe
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/60 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Panduan Pasang Aplikasi di HP"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-sm border border-[#DDD6C7] bg-[#FBF9F5] shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DEC9] bg-[#F5F1E8] px-5 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/pwa-192x192.png"
              alt="Ikon Aplikasi Sasi Iha"
              className="h-11 w-11 rounded-xl border border-[#DDD6C7]"
            />
            <div>
              <h3 className="font-display text-lg font-bold text-[#1C1917]">
                Pasang Sasi Iha di HP
              </h3>
              <p className="text-xs text-[#57534E]">
                Tampil layar penuh &amp; bisa dibuka offline (Android &amp; iPhone)
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan"
            className="cursor-pointer rounded p-1 text-[#57534E] hover:bg-[#EAE3D5] hover:text-[#1C1917]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Warning when running on a private AI Studio preview URL */}
          {isPreviewHost && (
            <div className="border border-[#D97706]/50 bg-[#FEF3C7] p-3.5 text-xs text-[#78350F] leading-relaxed">
              <p className="font-bold">Penting agar QR Code tidak error di HP:</p>
              <p className="mt-1">
                Tautan saat ini masih berupa <strong>pratinjau privat</strong> yang hanya bisa dibuka oleh akun Anda di browser komputer. Agar bisa dipindai dan dipasang di HP siapa pun tanpa error, klik tombol <strong>Publikasikan (Publish)</strong> terlebih dahulu, lalu buka tautan publik tersebut atau tempelkan di kolom alamat di bawah ini.
              </p>
            </div>
          )}

          {/* Direct 1-tap install button when Android/Chrome supports native prompt */}
          {isInstallable && (
            <div className="border border-[#C4DACB] bg-[#E9F2EC] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#14532D]">
                  Perangkat Anda siap memasang langsung!
                </p>
                <p className="text-[11.5px] text-[#292524]">
                  Klik tombol di samping untuk menambahkan ikon ke layar utama.
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  const ok = await onNativeInstall();
                  if (ok) onClose();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 shrink-0 rounded-md bg-[#14532D] px-4 py-2 text-xs font-semibold text-[#FBF9F5] hover:bg-[#196336]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Pasang Sekarang</span>
              </button>
            </div>
          )}

          {/* QR Code for scanning from a phone camera */}
          <div className="flex flex-col sm:flex-row items-center gap-4 border border-[#DDD6C7] bg-[#F5F1E8]/60 p-4">
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt="QR Code untuk membuka aplikasi Sasi Iha di HP"
                className="h-32 w-32 shrink-0 border border-[#DDD6C7] bg-white p-1"
              />
            )}
            <div className="text-center sm:text-left min-w-0 flex-1 w-full">
              <p className="text-xs font-semibold text-[#1C1917]">
                Pindai dengan Kamera HP
              </p>
              <p className="mt-1 text-[11.5px] text-[#57534E] leading-relaxed">
                Pastikan tautan di bawah adalah tautan publik aplikasi hasil <em>Publish</em> agar HP langsung terbuka tanpa halaman login error.
              </p>
              <input
                type="url"
                value={targetUrl}
                onChange={(e) => setTargetUrl(e.target.value)}
                aria-label="Tautan publik aplikasi untuk QR Code"
                className="mt-2 w-full rounded border border-[#CFC7B5] bg-white px-2.5 py-1.5 text-[11px] text-[#1C1917] focus:border-[#14532D] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopy}
                className="mt-2 inline-flex cursor-pointer items-center gap-1.5 border border-[#CFC7B5] bg-[#FBF9F5] px-3 py-1.5 text-[11.5px] font-semibold text-[#1C1917] hover:bg-[#ECE6DA]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#14532D]" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Tautan disalin!' : 'Salin Tautan Aplikasi'}</span>
              </button>
            </div>
          </div>

          {/* Android vs iPhone Tab Selector */}
          <div>
            <div className="grid grid-cols-2 border border-[#DDD6C7] bg-[#EFE9DC] p-0.5">
              <button
                type="button"
                onClick={() => setTab('android')}
                className={`cursor-pointer py-2 text-xs font-semibold transition-colors ${
                  tab === 'android'
                    ? 'bg-[#FBF9F5] text-[#14532D] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Android (Chrome)
              </button>
              <button
                type="button"
                onClick={() => setTab('ios')}
                className={`cursor-pointer py-2 text-xs font-semibold transition-colors ${
                  tab === 'ios'
                    ? 'bg-[#FBF9F5] text-[#1E3A5F] shadow-sm'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                Apple iPhone / iPad (Safari)
              </button>
            </div>

            {tab === 'android' ? (
              <ol className="mt-3 space-y-2.5 text-[13px] text-[#292524] font-serif leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14532D] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    1
                  </span>
                  <span>
                    Buka tautan aplikasi di browser <strong>Google Chrome</strong> (atau Microsoft Edge / Samsung Internet).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14532D] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    2
                  </span>
                  <span>
                    Ketuk ikon menu titik tiga{' '}
                    <MoreVertical className="inline h-3.5 w-3.5 align-text-bottom text-[#14532D]" />{' '}
                    di pojok kanan atas browser.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14532D] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    3
                  </span>
                  <span>
                    Pilih <strong>“Instal aplikasi”</strong> atau <strong>“Tambahkan ke Layar utama”</strong>, lalu konfirmasi <strong>Instal</strong>.
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-3 space-y-2.5 text-[13px] text-[#292524] font-serif leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E3A5F] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    1
                  </span>
                  <span>
                    Buka tautan aplikasi menggunakan browser bawaan <strong>Safari</strong> di iPhone atau iPad.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E3A5F] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    2
                  </span>
                  <span>
                    Ketuk tombol <strong>Bagikan (Share)</strong>{' '}
                    <Share className="inline h-3.5 w-3.5 align-text-bottom text-[#1E3A5F]" />{' '}
                    di bilah bawah Safari.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1E3A5F] font-sans text-[11px] font-bold text-[#FBF9F5]">
                    3
                  </span>
                  <span>
                    Gulir ke bawah lalu pilih <strong>“Tambah ke Layar Utama”</strong>{' '}
                    <PlusSquare className="inline h-3.5 w-3.5 align-text-bottom text-[#1E3A5F]" />{' '}
                    dan ketuk <strong>Tambah</strong>.
                  </span>
                </li>
              </ol>
            )}

            {isAndroid && !isInstallable && (
              <p className="mt-3 text-[11.5px] text-[#78716C]">
                Catatan: Pastikan tautan dibuka langsung di aplikasi Chrome (bukan di dalam pratinjau WhatsApp atau media sosial).
              </p>
            )}
          </div>

          <p className="text-[11px] text-[#78716C] border-t border-[#ECE6DA] pt-3">
            Setelah terpasang, ikon <strong>Sasi Iha</strong> akan muncul sejajar dengan aplikasi HP lainnya, berjalan tanpa bilah browser, dan dapat membaca buku 120 halaman serta bermain game secara offline.
          </p>
        </div>
      </div>
    </div>
  );
};

export const PWAInstallButton: React.FC<{
  variant?: 'hero' | 'footer';
}> = ({ variant = 'hero' }) => {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [open, setOpen] = useState(false);

  if (isInstalled) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setOpen(true);
  };

  return (
    <>
      {variant === 'hero' ? (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#1E3A5F]/40 bg-[#EAF0F6] px-4 py-3 text-sm font-semibold text-[#1E3A5F] transition-colors hover:bg-[#DCE7F2]"
        >
          <Smartphone className="h-4 w-4" aria-hidden="true" />
          <span>{isInstallable ? 'Pasang Aplikasi HP' : 'Pasang di Android & iPhone'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#14532D] hover:underline"
        >
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Pasang di HP (Android / iPhone)</span>
        </button>
      )}

      <InstallGuideModal
        open={open}
        onClose={() => setOpen(false)}
        isInstallable={isInstallable}
        isIOS={isIOS}
        isAndroid={isAndroid}
        onNativeInstall={install}
      />
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-md border border-[#B45309] bg-[#78350F] px-3.5 py-2 text-xs font-medium text-[#FBF9F5] shadow-lg">
      <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>Mode Offline — Membuka salinan lokal perangkat.</span>
    </div>
  );
};
