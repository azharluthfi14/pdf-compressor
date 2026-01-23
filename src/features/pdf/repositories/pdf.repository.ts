import type { PdfResult } from '@/features/pdf/domain/pdf-result';

export interface CompressPdfParams {
  inputBuffer: Buffer;
}

export interface PdfRepository {
  compress(params: CompressPdfParams): Promise<PdfResult>;
}
