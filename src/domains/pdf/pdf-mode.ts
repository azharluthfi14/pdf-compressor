export const PDF_MODES = ["safe", "balanced", "max"] as const;

export type PdfMode = (typeof PDF_MODES)[number];

export function isPdfMode(value: string): value is PdfMode {
  return PDF_MODES.includes(value as PdfMode);
}
