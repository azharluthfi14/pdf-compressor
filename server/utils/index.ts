import { execFile } from "child_process";
import fs from "fs";

export const runQpdf = (input: string, output: string): Promise<void> =>
  new Promise((resolve, reject) => {
    execFile(
      "qpdf",
      ["--stream-data=compress", "--object-streams=generate", input, output],
      (err, stdout, stderr) => {
        if (err) {
          console.error("QPDF Error:", stderr || err.message);
          reject(new Error(stderr || err.message));
        } else {
          resolve();
        }
      }
    );
  });

export const runGhostscript = (
  input: string,
  output: string,
  preset: string
): Promise<void> =>
  new Promise((resolve, reject) => {
    execFile(
      "gs",
      [
        "-sDEVICE=pdfwrite",
        "-dCompatibilityLevel=1.4",
        `-dPDFSETTINGS=${preset}`,
        "-dNOPAUSE",
        "-dQUIET",
        "-dBATCH",
        `-sOutputFile=${output}`,
        input,
      ],
      (err, stdout, stderr) => {
        if (err) {
          console.error("Ghostscript Error:", stderr || err.message);
          reject(new Error(stderr || err.message));
        } else {
          resolve();
        }
      }
    );
  });

export const cleanupFiles = (files: string[]): void => {
  files.forEach((file) => {
    try {
      if (file && fs.existsSync(file)) {
        fs.unlinkSync(file);
        console.log(`🗑️  Cleaned up: ${file}`);
      }
    } catch (err) {
      console.error(`Failed to delete ${file}:`, err);
    }
  });
};

export const calculateCompressionRatio = (
  originalSize: number,
  compressedSize: number
): string => {
  return ((1 - compressedSize / originalSize) * 100).toFixed(1);
};

export const formatFileSize = (bytes: number): string => {
  return (bytes / 1024 / 1024).toFixed(2);
};
