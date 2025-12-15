import { useState } from "react";
import { pdfService } from "../services/pdf-service";
import { validateFile } from "../utils/file-validations";
import type { CompressionMode, ProcessingStatus } from "../types";

export const usePDFCompressor = () => {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<CompressionMode>("balanced");
  const [status, setStatus] = useState<ProcessingStatus>({
    type: "idle",
    message: "",
  });

  const handleFileSelect = (selectedFile: File) => {
    const error = validateFile(selectedFile);

    if (error) {
      setStatus({ type: "error", message: error });
      setFile(null);
      return false;
    }

    setFile(selectedFile);
    setStatus({ type: "idle", message: "" });
    return true;
  };

  const handleRemoveFile = () => {
    setFile(null);
    setStatus({ type: "idle", message: "" });
  };

  const handleCompress = async () => {
    if (!file) return;

    setStatus({
      type: "loading",
      message: "Memproses PDF...",
    });

    try {
      const result = await pdfService.compressPDF(file, mode);

      // Auto download
      const url = window.URL.createObjectURL(result.blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      setStatus({
        type: "success",
        message: "✅ PDF berhasil dikompres dan didownload!",
      });

      // Reset after success
      setFile(null);
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Terjadi kesalahan",
      });
    }
  };

  return {
    file,
    mode,
    status,
    setMode,
    handleFileSelect,
    handleRemoveFile,
    handleCompress,
  };
};
