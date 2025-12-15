import type { CompressionMode, CompressionResult } from "../types";

class PDFService {
  private baseURL = "/api";

  async compressPDF(
    file: File,
    mode: CompressionMode
  ): Promise<CompressionResult> {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${this.baseURL}/pdf/process?mode=${mode}`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Processing failed");
    }

    const blob = await response.blob();

    return {
      blob,
      filename: `compressed-${file.name}`,
    };
  }

  async checkHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseURL}/health`);
      return response.ok;
    } catch {
      return false;
    }
  }
}

export const pdfService = new PDFService();
