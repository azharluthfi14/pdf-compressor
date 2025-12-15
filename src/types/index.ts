export type CompressionMode = "safe" | "balanced" | "max";

export interface ProcessingStatus {
  type: "idle" | "loading" | "success" | "error";
  message: string;
}

export interface CompressionResult {
  blob: Blob;
  filename: string;
}

export interface ModeOption {
  value: CompressionMode;
  icon: string;
  title: string;
  description: string;
}
