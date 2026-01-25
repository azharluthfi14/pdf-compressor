import { beforeEach, describe, expect, it, vi } from 'vitest';

import { POST } from './route';

vi.mock('fs', () => {
  const mockFs = {
    readFileSync: vi.fn((path: string) => {
      if (path.includes('output.pdf')) {
        return Buffer.from('compressed-pdf');
      }
      if (path.includes('input.pdf')) {
        return Buffer.from('%PDF-1.4 fake pdf');
      }
      return Buffer.from('');
    }),
    writeFileSync: vi.fn(),
    existsSync: vi.fn().mockReturnValue(true),
    openSync: vi.fn().mockReturnValue(123),
    readSync: vi.fn((fd, buffer: Buffer) => {
      buffer.write('%PDF-');
      return 5;
    }),
    closeSync: vi.fn(),
    unlinkSync: vi.fn(),
    mkdirSync: vi.fn(),
    statSync: vi.fn().mockReturnValue({ size: 500_000 }),
    fstatSync: vi.fn().mockReturnValue({ size: 500_000 }),
    accessSync: vi.fn(),
  };
  return {
    default: mockFs,
    ...mockFs,
  };
});

vi.mock('@/features/pdf/infrastructure/pdf-processor', () => {
  class PdfProcessorMock {
    compressWithQpdf = vi.fn().mockResolvedValue(undefined);
    compressWithGhostscript = vi.fn().mockResolvedValue(undefined);
    getFileSize = vi.fn().mockReturnValue(500_000);
    cleanup = vi.fn();
  }

  return {
    PdfProcessor: PdfProcessorMock,
  };
});

vi.mock('@/features/pdf/infrastructure/temp-file-manager', () => {
  return {
    TempFileManager: class {
      create = vi
        .fn()
        .mockReturnValueOnce('/tmp/input.pdf')
        .mockReturnValueOnce('/tmp/output.pdf');
      cleanup = vi.fn();
    },
  };
});

vi.mock('@/features/pdf/infrastructure/pdf-validator', () => {
  return {
    PdfValidator: {
      validate: vi.fn(),
    },
  };
});

describe('POST /api/pdf/compress', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should compress pdf and return file', async () => {
    const formData = new FormData();
    formData.append(
      'file',
      new File([Buffer.from('%PDF-1.4 fake pdf')], 'test.pdf', {
        type: 'application/pdf',
      })
    );
    formData.append('mode', 'balanced');

    const request = new Request('http://localhost/api/pdf/compress', {
      method: 'POST',
      body: formData,
    });

    const response = await POST(request);

    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe('application/pdf');
    expect(response.headers.get('X-Compression-Ratio')).toBeTruthy();

    const buffer = await response.arrayBuffer();
    expect(Buffer.from(buffer).toString()).toBe('compressed-pdf');
  });
});
