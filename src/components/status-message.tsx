import type { ProcessingStatus } from "../types";

interface StatusMessageProps {
  status: ProcessingStatus;
}

export const StatusMessage = ({ status }: StatusMessageProps) => {
  if (status.type === "idle") return null;

  const getStatusIcon = () => {
    switch (status.type) {
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "loading":
        return "⏳";
      default:
        return "";
    }
  };

  const getStatusClass = () => {
    switch (status.type) {
      case "success":
        return "bg-green-50 text-green-800 border-green-200";
      case "error":
        return "bg-red-50 text-red-800 border-red-200";
      case "loading":
        return "bg-blue-50 text-blue-800 border-blue-200";
      default:
        return "";
    }
  };

  return (
    <div
      className={`mt-6 p-4 rounded-lg border animate-fadeIn ${getStatusClass()}`}
    >
      <div className="flex items-start gap-2">
        <span className="text-xl">{getStatusIcon()}</span>
        <p className="flex-1">{status.message}</p>
      </div>
    </div>
  );
};
