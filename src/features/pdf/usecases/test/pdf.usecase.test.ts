/* eslint-disable @typescript-eslint/no-explicit-any */
import { describe, expect, it, vi } from 'vitest';

import { InvalidPdfModeError } from '../../errors/invalid-pdf-mode.error';
import type { PdfRepository } from '../../repositories/pdf-repository';
import type { PdfResult } from '../../types';
import { CompressPdfUsecase } from '../pdf.usecases';

describe('Compress PDF Usecase', () => {
  const mockResult: PdfResult = {
    originalSize: 1000,
    compressedSize: 500,
    compressionRatio: '50.0',
  };

  const createRepo = () =>
    ({
      compress: vi.fn().mockReturnValue(mockResult),
    }) satisfies PdfRepository;

  const baseInput = {
    inputPath: '/tmp/test.pdf',
    originalSize: 1000,
  };

  const cases = [
    {
      name: 'safe mode',
      mode: 'safe',
    },
    {
      name: 'balanced mode',
      mode: 'balanced',
    },
    {
      name: 'max mode',
      mode: 'max',
    },
  ] as const;

  it.each(cases)('$name should call repository.compress', async ({ mode }) => {
    const repo = createRepo();
    const useCase = new CompressPdfUsecase(repo);

    const result = await useCase.execute({
      ...baseInput,
      mode,
      outputPath: '/tmp/output.pdf',
    });

    expect(repo.compress).toHaveBeenCalledOnce();
    expect(repo.compress).toHaveBeenCalledWith(
      expect.objectContaining({ mode })
    );
    expect(result).toEqual(mockResult);
  });

  const errorCases = [
    {
      name: 'invalid compression mode',
      input: {
        ...baseInput,
        mode: 'ultra',
      },
      error: InvalidPdfModeError,
    },
  ];

  it.each(errorCases)('$name', async ({ input, error }) => {
    const repo = createRepo();
    const useCase = new CompressPdfUsecase(repo);

    await expect(useCase.execute(input as any)).rejects.toBeInstanceOf(error);
  });
});
