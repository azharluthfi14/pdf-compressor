import { InvalidPdfModeError } from '../errors/invalid-pdf-mode.error';
import type { PdfRepository } from '../repositories/pdf-repository';
import { type CompressPdfInput, PDF_MODES, type PdfResult } from '../types';

export class CompressPdfUsecase {
  constructor(private readonly pdfRepository: PdfRepository) {}

  async execute(input: CompressPdfInput): Promise<PdfResult> {
    this.validate(input);
    return this.pdfRepository.compress(input);
  }

  private validate(input: CompressPdfInput) {
    if (!PDF_MODES.includes(input.mode)) {
      throw new InvalidPdfModeError(input.mode);
    }

    if (!input.filePath) {
      throw new Error(`File path is required`);
    }

    if (input.originalSize <= 0) {
      throw new Error(`Invalid original file size`);
    }
  }
}
