/* eslint-disable @typescript-eslint/no-explicit-any */
import * as childProcess from 'child_process';
import fs from 'fs';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { PdfProcessor } from '../pdf-processor';

vi.mock('child_process');
vi.mock('fs');

describe('PDF Compressor', () => {
  const processor = new PdfProcessor();

  beforeEach(() => {
    vi.resetAllMocks();
    vi.spyOn(fs, 'existsSync').mockReturnValue(true);
    vi.spyOn(fs, 'statSync').mockReturnValue({ size: 1000 } as any);
  });

  const successCase = [
    {
      name: 'qpdf success',
      method: 'compressWithQpdf',
      args: ['input.pdf', 'out.pdf'],
    },
    {
      name: 'ghostscript success (/screen)',
      method: 'compressWithGhostscript',
      args: ['input.pdf', 'out.pdf', '/screen'],
    },
    {
      name: 'ghostscript success (/ebook)',
      method: 'compressWithGhostscript',
      args: ['input.pdf', 'out.pdf', '/ebook'],
    },
  ] as const;

  it.each(successCase)('$name', async ({ method, args }) => {
    vi.spyOn(childProcess, 'execFile').mockImplementation(
      (_, __, callback: any) => callback(null)
    );

    // @ts-expect-error dynamic call
    await expect(processor[method](...args)).resolves.not.toThrow();
  });

  it('Throws if input file does not exists', async () => {
    vi.spyOn(fs, 'existsSync').mockReturnValue(false);

    await expect(
      processor.compressWithQpdf('missing.pdf', 'out.pdf')
    ).rejects.toThrow('File not found');
  });
});
