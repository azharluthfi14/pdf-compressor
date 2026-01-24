import fs from 'fs';
import path from 'path';

export class TempFileManager {
  private readonly baseDir: string;
  private readonly createdFiles: string[] = [];

  constructor(baseDir?: string) {
    this.baseDir = baseDir ?? path.join(process.cwd(), 'tmp');
    this.ensureBaseDir();
  }

  //   Create unique temp filepath
  createTempFile(extension = '.pdf'): string {
    const fileName = `${crypto.randomUUID()}${extension}`;
    const filePath = path.join(this.baseDir, fileName);

    this.createdFiles.push(filePath);
    return filePath;
  }

  //   Register existing file for cleanup
  track(filePath: string) {
    this.createdFiles.push(filePath);
  }

  //   Cleanup all tracked temp files
  cleanup(): void {
    for (const file of this.createdFiles) {
      try {
        if (fs.existsSync(file)) {
          fs.unlinkSync(file);
        }
      } catch (error) {
        console.error(`[TEMP_FILE_MANAGER] Failed to delete ${file}`, error);
      }
    }

    this.createdFiles.length = 0;
  }

  private ensureBaseDir() {
    if (!fs.existsSync(this.baseDir)) {
      fs.mkdirSync(this.baseDir, { recursive: true });
    }
  }
}
