import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);

export type PdfCompressionPreset = '/screen' | '/ebook';

export class PdfProcessor {
  private async ensureFileExists(filePath: string) {
    if (!fs.existsSync(filePath)) {
      throw new Error(`File not found: ${path.basename(filePath)}`);
    }
  }

  async compressWithQpdf(input: string, output: string): Promise<void> {
    await this.ensureFileExists(input);

    try {
      await execFileAsync('qpdf', [
        '--stream-data=compress',
        '--object-streams=generate',
        input,
        output,
      ]);
    } catch {
      throw new Error('QPDF processing failed');
    }
  }

  async compressWithGhostscript(
    input: string,
    output: string,
    preset: PdfCompressionPreset
  ): Promise<void> {
    await this.ensureFileExists(input);

    try {
      await execFileAsync('gs', [
        '-sDEVICE=pdfwrite',
        '-dCompatibilityLevel=1.4',
        `-dPDFSETTINGS=${preset}`,
        '-dNOPAUSE',
        '-dQUIET',
        '-dBATCH',
        `-sOutputFile=${output}`,
        input,
      ]);
    } catch {
      throw new Error('Ghostscript processing failed');
    }
  }

  getFileSize(filePath: string): number {
    return fs.statSync(filePath).size;
  }

  cleanup(files: string[]): void {
    for (const file of files) {
      if (!file) continue;
      try {
        if (fs.existsSync(file)) {
          fs.unlinkSync(file);
        }
      } catch {}
    }
  }
}
