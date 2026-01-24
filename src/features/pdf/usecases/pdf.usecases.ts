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
    const { filePath, mode, originalSize, outputPath, intermediatePath } =
      input;

    if (!PDF_MODES.includes(mode)) {
      throw new InvalidPdfModeError(mode);
    }

    if (!filePath) {
      throw new Error(`File path is required`);
    }

    if (!outputPath) {
      throw new Error('Output file path is required');
    }

    // Balanced mode needs intermediate file
    if (mode === 'balanced' && !intermediatePath) {
      throw new Error(
        'Intermediate file path is required for balanced compression mode'
      );
    }

    if (originalSize <= 0) {
      throw new Error(`Invalid original file size`);
    }
  }
}
