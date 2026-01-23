import { describe, expect, it, vi } from 'vitest';

import { PdfRepositoryImplementation } from '../pdf-implementation';
import type { PdfProcessor } from '../pdf-processor';

describe('PDF Repo Implementation', () => {
  const baseInput = {
    filePath: '/tmp/input.pdf',
    originalSize: 1000,
  };

  const cases = [
    {
      name: 'safe mode',
      mode: 'safe',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).toHaveBeenCalledOnce();
        expect(processor.compressWithGhostscript).not.toHaveBeenCalled();
      },
    },
    {
      name: 'balanced mode',
      mode: 'balanced',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).toHaveBeenCalledOnce();
        expect(processor.compressWithGhostscript).toHaveBeenCalledOnce();
      },
    },
    {
      name: 'max mode',
      mode: 'max',
      expect: (processor: PdfProcessor) => {
        expect(processor.compressWithQpdf).not.toHaveBeenCalled();
        expect(processor.compressWithGhostscript).toHaveBeenCalledOnce();
      },
    },
  ] as const;

  it.each(cases)(
    'Compress PDF using $name',
    async ({ mode, expect: assert }) => {
      const mockProcessor = {
        compressWithQpdf: vi.fn(),
        compressWithGhostscript: vi.fn(),
        getFileSize: vi.fn().mockReturnValue(500),
        cleanup: vi.fn(),
      } as unknown as PdfProcessor;

      const repo = new PdfRepositoryImplementation(mockProcessor);

      const result = await repo.compress({
        ...baseInput,
        mode,
      });

      assert(mockProcessor);

      expect(result).toEqual({
        originalSize: 1000,
        compressedSize: 500,
        compressionRatio: '50.0',
      });

      expect(mockProcessor.cleanup).toHaveBeenCalledOnce();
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
        filePath: '/tmp/input.pdf',
        originalSize: 1000,
        mode: 'safe',
      })
    ).rejects.toThrow('QPDF error');

    expect(mockProcessor.cleanup).toHaveBeenCalledOnce();
  });
});
