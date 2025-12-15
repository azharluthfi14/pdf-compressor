export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export const validateFile = (file: File): string | null => {
  if (file.type !== "application/pdf") {
    return "Hanya file PDF yang diterima";
  }

  if (file.size > MAX_FILE_SIZE) {
    return "File terlalu besar (max 50MB)";
  }

  return null;
};

export const formatFileSize = (bytes: number): string => {
  return (bytes / 1024 / 1024).toFixed(2);
};
