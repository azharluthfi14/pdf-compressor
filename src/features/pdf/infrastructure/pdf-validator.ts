import fs from 'fs';

import { InvalidPdfFileError } from '../errors/invalid-pdf.error';

export class PdfValidator {
  // Check file is real PDF or not, pdf mus be start with %PDF-
  // On byte 25 50 44 46 2D
  static validate(filePath: string): void {
    if (!filePath) {
      throw new InvalidPdfFileError('File path is required for validation');
    }

    if (!fs.existsSync(filePath)) {
      throw new InvalidPdfFileError('File does not exist');
    }

    const fd = fs.openSync(filePath, '-r');
    try {
      const buffer = Buffer.alloc(5);
      fs.readSync(fd, buffer, 0, 5, 0);
      const signature = buffer.toString('ascii');
      if (signature !== '%PDF-') {
        throw new InvalidPdfFileError('File is not a valid PDF');
      }
    } finally {
      fs.closeSync(fd);
    }
  }
}
