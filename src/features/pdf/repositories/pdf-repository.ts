import type { CompressPdfInput, PdfResult } from '../types';

export interface PdfRepository {
  compress(input: CompressPdfInput): Promise<PdfResult>;
}
