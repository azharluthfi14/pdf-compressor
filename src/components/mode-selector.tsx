import type { CompressionMode, ModeOption } from "../types";

interface ModeSelectorProps {
  mode: CompressionMode;
  onModeChange: (mode: CompressionMode) => void;
}

const modeOptions: ModeOption[] = [
  {
    value: "safe",
    icon: "🛡️",
    title: "Safe - Lossless",
    description: "Kompresi minimal tanpa kehilangan kualitas",
  },
  {
    value: "balanced",
    icon: "⚖️",
    title: "Balanced - Rekomendasi",
    description: "Balance antara ukuran dan kualitas",
  },
  {
    value: "max",
    icon: "🚀",
    title: "Max - Kompresi Maksimal",
    description: "Ukuran terkecil, kualitas rendah",
  },
];

export const ModeSelector = ({ mode, onModeChange }: ModeSelectorProps) => {
  return (
    <div className="animate-fadeIn">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Mode Kompresi
      </label>
      <div className="space-y-3">
        {modeOptions.map((option) => (
          <label
            key={option.value}
            className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all ${
              mode === option.value
                ? "border-indigo-500 bg-indigo-50 shadow-sm"
                : "border-gray-200 hover:border-indigo-300 hover:bg-indigo-50"
            }`}
          >
            <input
              type="radio"
              name="mode"
              value={option.value}
              checked={mode === option.value}
              onChange={(e) => onModeChange(e.target.value as CompressionMode)}
              className="mt-1 mr-3"
            />
            <div className="flex-1">
              <div className="font-semibold text-gray-800">
                {option.icon} {option.title}
              </div>
              <div className="text-sm text-gray-600">{option.description}</div>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};
