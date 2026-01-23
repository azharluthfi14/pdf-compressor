import { PdfError } from './pdf.error';

export function mapPdfErrorToHttp(error: unknown) {
  if (error instanceof PdfError) {
    return {
      status: error.statusCode,
      body: {
        error: error.code,
        message: error.message,
      },
    };
  }

  console.error('Unhandled error:', error);

  return {
    status: 500,
    body: {
      error: 'INTERNAL_SERVER_ERROR',
      message: 'Unexpected server error',
    },
  };
}
