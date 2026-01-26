export function buildCompressedFilename(originalName: string) {
  const ext = '.pdf';

  if (originalName.toLowerCase().endsWith(ext)) {
    return originalName.replace(/\.pdf$/i, '.compressed.pdf');
  }

  return `${originalName}.compressed.pdf`;
}

export function getFilenameFromHeader(res: Response): string | null {
  const disposition = res.headers.get('content-disposition');
  if (!disposition) return null;

  const match = disposition.match(/filename="?(.+)"?/);
  return match?.[1] ?? null;
}

export function getNumberHeader(res: Response, key: string): number | null {
  const value = res.headers.get(key);
  if (!value) return null;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
}

export function bytesToMB(bytes: number, fixed: number | undefined = 2) {
  return (bytes / 1024 / 1024).toFixed(fixed);
}

export function formatBytes(bytes: number) {
  if (bytes === 0) return '0 B';

  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}
