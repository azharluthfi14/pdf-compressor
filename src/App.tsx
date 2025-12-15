import { DropZone } from "./components/drop-zone";
import { ModeSelector } from "./components/mode-selector";
import { ProcessButton } from "./components/process-button";
import { StatusMessage } from "./components/status-message";
import { usePDFCompressor } from "./hooks/use-pdf-compressor";

export default function App() {
  const {
    file,
    handleCompress,
    handleFileSelect,
    handleRemoveFile,
    mode,
    setMode,
    status,
  } = usePDFCompressor();

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="text-6xl mb-4 flex justify-center text-indigo-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-14"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M14 17h-2v-2h-2v-2h2v2h2m0-6h-2v2h2v2h-2v-2h-2V9h2V7h-2V5h2v2h2m5-4H5c-1.11 0-2 .89-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2"
                ></path>
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              PDF Compressor
            </h1>
            <p className="text-gray-600">
              Kompres PDF secara lokal tanpa upload ke cloud
            </p>
          </div>

          <div className="mb-6">
            <DropZone
              file={file}
              onFileSelect={handleFileSelect}
              onRemoveFile={handleRemoveFile}
            />
          </div>

          {file && (
            <div className="mb-6">
              <ModeSelector mode={mode} onModeChange={setMode} />
            </div>
          )}

          {file && (
            <ProcessButton
              isLoading={status.type === "loading"}
              onClick={handleCompress}
            />
          )}

          <StatusMessage status={status} />

          <div className="mt-8 p-4 bg-gray-50 rounded-lg text-sm text-gray-600">
            <div className="font-semibold mb-2 flex items-center gap-2">
              <span>ℹ️</span> Informasi
            </div>
            <ul className="space-y-1 ml-6 list-disc">
              <li>Semua proses dilakukan secara lokal di server Anda</li>
              <li>File akan dihapus otomatis setelah diproses</li>
              <li>Maksimal ukuran file: 50MB</li>
              <li>Hanya menerima file PDF</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
