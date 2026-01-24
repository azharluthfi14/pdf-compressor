import fs from 'fs';
import { NextResponse } from 'next/server';

import { mapPdfErrorToHttp } from '@/features/pdf/errors/map-pdf-error-http';
import { PdfRepositoryImplementation } from '@/features/pdf/infrastructure/pdf-implementation';
import { PdfProcessor } from '@/features/pdf/infrastructure/pdf-processor';
import { PdfValidator } from '@/features/pdf/infrastructure/pdf-validator';
import { TempFileManager } from '@/features/pdf/infrastructure/temp-file-manager';
import type { CompressionMode } from '@/features/pdf/types';
import { CompressPdfUsecase } from '@/features/pdf/usecases/pdf.usecases';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const tempManager = new TempFileManager();

  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;
    const mode = (formData.get('mode') as CompressionMode) ?? 'balanced';

    if (!(file instanceof File)) {
      return NextResponse.json(
        { message: 'File is required' },
        { status: 400 }
      );
    }

    const inputPath = tempManager.createTempFile('.pdf');
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(inputPath, buffer);

    // Validate pdf file
    PdfValidator.validate(inputPath);

    // Prepare file temp output
    const outputPath = tempManager.createTempFile('.pdf');
    const intermediatePath = tempManager.createTempFile('.pdf');

    // Build use case
    const processor = new PdfProcessor();
    const repository = new PdfRepositoryImplementation(processor);
    const useCase = new CompressPdfUsecase(repository);

    const result = await useCase.execute({
      filePath: inputPath,
      originalSize: buffer.length,
      mode: mode as CompressionMode,
      outputPath,
      intermediatePath,
    });

    const compressedBuffer = fs.readFileSync(outputPath);

    return new NextResponse(compressedBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=compressed.pdf',
        'X-Compression-Ratio': result.compressionRatio,
      },
    });
  } catch (error) {
    const { status, body } = mapPdfErrorToHttp(error);
    return NextResponse.json(body, { status });
  }
}
