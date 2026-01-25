import path from 'path';

import { PdfProcessingError } from '../errors/pdf-processing.error';
import type { PdfRepository } from '../repositories/pdf-repository';
import type { CompressionMode, CompressPdfInput, PdfResult } from '../types';
import type { PdfProcessor } from './pdf-processor';

export class PdfRepositoryImplementation implements PdfRepository {
  constructor(private readonly processor: PdfProcessor) {}

  async compress(input: CompressPdfInput): Promise<PdfResult> {
    const { inputPath, originalSize, mode, outputPath } = input;

    const qpdfOut =
      mode === 'balanced' ? this.buildIntermediatePath(outputPath) : undefined;

    try {
      await this.buildStrategies(mode, {
        inputPath,
        finalOut: outputPath,
        qpdfOut,
      });

      const compressedSize = this.processor.getFileSize(outputPath);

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
      if (qpdfOut) {
        this.processor.cleanup([qpdfOut]);
      }
    }
  }

  private calculateRatio(original: number, compressed: number): string {
    return ((1 - compressed / original) * 100).toFixed(1);
  }

  private buildIntermediatePath(outputPath: string): string {
    const dir = path.dirname(outputPath);
    const base = path.basename(outputPath, '.pdf');
    return path.join(dir, `${base}.qpdf.pdf`);
  }

  private async buildStrategies(
    mode: CompressionMode,
    paths: {
      inputPath: string;
      finalOut: string;
      qpdfOut?: string;
    }
  ): Promise<void> {
    const strategies: Record<CompressionMode, () => Promise<void>> = {
      safe: () =>
        this.processor.compressWithQpdf(paths.inputPath, paths.finalOut),

      balanced: async () => {
        if (!paths.qpdfOut) {
          throw new PdfProcessingError('Missing intermediate output path');
        }
        await this.processor.compressWithQpdf(paths.inputPath, paths.qpdfOut);
        await this.processor.compressWithGhostscript(
          paths.qpdfOut,
          paths.finalOut,
          '/ebook'
        );
      },

      max: () =>
        this.processor.compressWithGhostscript(
          paths.inputPath,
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
