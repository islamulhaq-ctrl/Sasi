import QRCode from 'qrcode';

const qrCache = new Map<string, string>();

export function buildQrTargetUrl(code: string): string {
  const base =
    typeof window !== 'undefined' ? window.location.origin : 'https://sasi-negeri-iha.id';
  return `${base}/#qr-${encodeURIComponent(code)}`;
}

export async function getQrDataUrl(code: string): Promise<string> {
  const cached = qrCache.get(code);
  if (cached) return cached;
  const url = await QRCode.toDataURL(buildQrTargetUrl(code), {
    width: 240,
    margin: 1,
    color: {
      dark: '#1C1917',
      light: '#FBF9F5',
    },
    errorCorrectionLevel: 'M',
  });
  qrCache.set(code, url);
  return url;
}

export async function getQrArrayBuffer(code: string): Promise<ArrayBuffer> {
  const url = await getQrDataUrl(code);
  const res = await fetch(url);
  return res.arrayBuffer();
}
