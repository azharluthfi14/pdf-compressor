import fs from 'fs';
import { NextResponse } from 'next/server';

import { mapPdfErrorToHttp } from '@/features/pdf/errors/map-pdf-error-http';
import { PdfRepositoryImplementation } from '@/features/pdf/infrastructure/pdf-implementation';
import { PdfProcessor } from '@/features/pdf/infrastructure/pdf-processor';
import { PdfValidator } from '@/features/pdf/infrastructure/pdf-validator';
import { TempFileManager } from '@/features/pdf/infrastructure/temp-file-manager';
import type { CompressionMode } from '@/features/pdf/types';
import { CompressPdfUsecase } from '@/features/pdf/usecases/pdf.usecases';
import { buildCompressedFilename } from '@/utils/compressName';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const tempManager = new TempFileManager();

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const mode = (formData.get('mode') as CompressionMode) ?? 'balanced';

    if (
      !file ||
      typeof file !== 'object' ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      typeof (file as any).arrayBuffer !== 'function'
    ) {
      return NextResponse.json({ error: 'FILE_IS_REQUIRED' }, { status: 400 });
    }

    // Basic size protection
    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: 'FILE_TOO_LARGE' }, { status: 413 });
    }

    // create temp input

    const inputPath = tempManager.create('.pdf');
    const buffer = Buffer.from(await (file as File).arrayBuffer());
    fs.writeFileSync(inputPath, buffer);
    // Validate pdf file
    PdfValidator.validate(inputPath);

    // Prepare file temp output
    const outputPath = tempManager.create('.pdf');

    // Build use case
    const processor = new PdfProcessor();
    const repository = new PdfRepositoryImplementation(processor);
    const useCase = new CompressPdfUsecase(repository);

    const result = await useCase.execute({
      inputPath,
      originalSize: buffer.length,
      mode,
      outputPath,
    });

    // const compressedBuffer = fs.readFileSync(outputPath);

    const stream = fs.createReadStream(outputPath);
    const size = fs.statSync(outputPath).size;

    stream.on('close', () => {
      tempManager.cleanup();
    });

    stream.on('error', () => {
      tempManager.cleanup();
    });

    const outputName = buildCompressedFilename(file.name);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return new NextResponse(stream as any, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename=${outputName}`,
        'Content-Length': size.toString(),
        'X-Compression-Ratio': result.compressionRatio,
        'X-Original-Size': result.originalSize.toString(),
        'X-Compression-Size': result.compressedSize.toString(),
      },
    });
  } catch (error) {
    const { status, body } = mapPdfErrorToHttp(error);
    return NextResponse.json(body, { status });
  }
}
