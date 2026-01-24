import { PdfError } from './pdf.error';

export class InvalidPdfFileError extends PdfError {
  readonly code = 'INVALID_PDF_FILE';
  readonly statusCode: number = 400;

  constructor(message = 'Invalid PDF file') {
    super(message);
  }
}
