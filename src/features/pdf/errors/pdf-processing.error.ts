import { PdfError } from './pdf.error';

export class PdfProcessingError extends PdfError {
  readonly code = 'PDF_PROCESSING_FAILED';
  readonly statusCode = 500;

  constructor(message = 'PDF processing failed') {
    super(message);
  }
}
