import { PdfError } from './pdf.error';

export class InvalidPdfModeError extends PdfError {
  readonly code = 'INVALID_PDF_MODE';
  readonly statusCode = 400;

  constructor(mode: string) {
    super(`Invalid compression mode: ${mode}`);
  }
}
