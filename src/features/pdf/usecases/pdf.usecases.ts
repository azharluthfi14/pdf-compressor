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
    const { inputPath, mode, originalSize, outputPath } = input;

    if (!PDF_MODES.includes(mode)) {
      throw new InvalidPdfModeError(mode);
    }

    if (!inputPath) {
      throw new Error(`Input path is required`);
    }

    if (!outputPath) {
      throw new Error('Output path path is required');
    }

    if (originalSize <= 0) {
      throw new Error(`Invalid original file size`);
    }
  }
}
