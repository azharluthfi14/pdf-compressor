import { describe, expect, it, vi } from 'vitest';

import { PdfRepositoryImplementation } from '../pdf-implementation';
import type { PdfProcessor } from '../pdf-processor';

describe('PDF Repo Implementation', () => {
  const baseInput = {
    inputPath: '/tmp/input.pdf',
    outputPath: '/tmp/output.pdf',
    originalSize: 1000,
  };

  const createProcessor = () =>
    ({
      compressWithQpdf: vi.fn().mockResolvedValue(undefined),
      compressWithGhostscript: vi.fn().mockResolvedValue(undefined),
      getFileSize: vi.fn().mockReturnValue(500),
      cleanup: vi.fn(),
    }) as unknown as PdfProcessor;

  const cases = [
    {
      name: 'safe mode',
      mode: 'safe',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).toHaveBeenCalledWith(
          '/tmp/input.pdf',
          '/tmp/output.pdf'
        );
        expect(processor.compressWithGhostscript).not.toHaveBeenCalled();
      },
    },
    {
      name: 'balanced mode',
      mode: 'balanced',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).toHaveBeenCalledWith(
          '/tmp/input.pdf',
          expect.stringContaining('.qpdf.pdf')
        );
        expect(processor.compressWithGhostscript).toHaveBeenCalledWith(
          expect.stringContaining('.qpdf.pdf'),
          '/tmp/output.pdf',
          '/ebook'
        );
      },
    },
    {
      name: 'max mode',
      mode: 'max',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).not.toHaveBeenCalled();
        expect(processor.compressWithGhostscript).toHaveBeenCalledWith(
          '/tmp/input.pdf',
          '/tmp/output.pdf',
          '/screen'
        );
      },
    },
  ] as const;

  it.each(cases)(
    'Compress PDF using $name',
    async ({ mode, expect: assert }) => {
      const processor = createProcessor();
      const repo = new PdfRepositoryImplementation(processor);

      const result = await repo.compress({
        ...baseInput,
        mode,
      });

      assert(processor);

      expect(result).toEqual({
        originalSize: 1000,
        compressedSize: 500,
        compressionRatio: '50.0',
      });

      if (mode === 'balanced') {
        expect(processor.cleanup).toHaveBeenCalledOnce();
        expect(processor.cleanup).toHaveBeenCalledWith(
          expect.arrayContaining([expect.stringContaining('.qpdf.pdf')])
        );
      } else {
        expect(processor.cleanup).not.toHaveBeenCalled();
      }
    }
  );

  it('cleanup still runs when compression fails', async () => {
    const mockProcessor = {
      compressWithQpdf: vi.fn().mockRejectedValue(new Error('QPDF error')),
      compressWithGhostscript: vi.fn(),
      getFileSize: vi.fn(),
      cleanup: vi.fn(),
    } as unknown as PdfProcessor;

    const repo = new PdfRepositoryImplementation(mockProcessor);

    await expect(
      repo.compress({
        ...baseInput,
        mode: 'balanced',
      })
    ).rejects.toThrow('QPDF error');
    expect(mockProcessor.cleanup).toHaveBeenCalledOnce();
  });
});
