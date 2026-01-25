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
