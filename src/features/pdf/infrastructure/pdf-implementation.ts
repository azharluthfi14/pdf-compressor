import path from 'path';

import { PdfProcessingError } from '../errors/pdf-processing.error';
import type { PdfRepository } from '../repositories/pdf-repository';
import type { CompressionMode, CompressPdfInput, PdfResult } from '../types';
import type { PdfProcessor } from './pdf-processor';

export class PdfRepositoryImplementation implements PdfRepository {
  constructor(private readonly processor: PdfProcessor) {}

  async compress(input: CompressPdfInput): Promise<PdfResult> {
    const { filePath, originalSize, mode } = input;

    const uid = crypto.randomUUID();

    const tmpDir = path.dirname(filePath);
    const qpdfOut = path.join(tmpDir, `${uid}-qpdf.pdf`);
    const finalOut = path.join(tmpDir, `${uid}-final.pdf`);

    try {
      await this.buildStrategies(mode, { filePath, qpdfOut, finalOut });
      const compressedSize = this.processor.getFileSize(finalOut);

      return {
        originalSize,
        compressedSize,
        compressionRatio: this.calculateRatio(originalSize, compressedSize),
      };
    } catch (error) {
      throw new PdfProcessingError(
        error instanceof Error ? error.message : undefined
      );
    } finally {
      this.processor.cleanup([qpdfOut, finalOut]);
    }
  }

  private calculateRatio(original: number, compressed: number): string {
    return ((1 - compressed / original) * 100).toFixed(1);
  }

  private async buildStrategies(
    mode: CompressionMode,
    paths: {
      filePath: string;
      finalOut: string;
      qpdfOut: string;
    }
  ): Promise<void> {
    const strategies: Record<CompressionMode, () => Promise<void>> = {
      safe: () =>
        this.processor.compressWithQpdf(paths.filePath, paths.finalOut),

      balanced: async () => {
        await this.processor.compressWithQpdf(paths.filePath, paths.qpdfOut);
        await this.processor.compressWithGhostscript(
          paths.qpdfOut,
          paths.finalOut,
          '/ebook'
        );
      },

      max: () =>
        this.processor.compressWithGhostscript(
          paths.filePath,
          paths.finalOut,
          '/screen'
        ),
    };

    const strategy = strategies[mode];
    if (!strategy) {
      throw new PdfProcessingError('Invalid compression strategy');
    }

    await strategy();
  }
}
