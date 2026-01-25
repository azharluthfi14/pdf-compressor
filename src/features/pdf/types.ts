export type CompressionMode = 'safe' | 'balanced' | 'max';

export type CompressionStrategy = () => Promise<void>;

export interface CompressPdfInput {
  inputPath: string;
  outputPath: string;
  originalSize: number;
  mode: CompressionMode;
}

export interface PdfResult {
  originalSize: number;
  compressedSize: number;
  compressionRatio: string;
}

export const PDF_MODES = ['safe', 'balanced', 'max'] as const;

export type PdfMode = (typeof PDF_MODES)[number];

export function isPdfMode(value: string): value is PdfMode {
  return PDF_MODES.includes(value as PdfMode);
}
