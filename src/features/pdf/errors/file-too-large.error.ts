import { PdfError } from './pdf.error';

export class FileTooLargeError extends PdfError {
  readonly code = 'FILE_TOO_LARGE';
  readonly statusCode = 413;

  constructor(maxSizeMb: number) {
    super(`File exceeds maximum size of ${maxSizeMb}MB`);
  }
}
