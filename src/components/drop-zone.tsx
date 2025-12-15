import { useState, useRef } from "react";
import { formatFileSize } from "../utils/file-validations";

interface DropZoneProps {
  file: File | null;
  onFileSelect: (file: File) => void;
  onRemoveFile: () => void;
}

export const DropZone = ({
  file,
  onFileSelect,
  onRemoveFile,
}: DropZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      onFileSelect(droppedFile);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      onFileSelect(selectedFile);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Upload PDF
      </label>
      <div
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`relative border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-indigo-500 bg-indigo-50 scale-[1.02]"
            : file
            ? "border-green-400 bg-green-50"
            : "border-gray-300 hover:border-indigo-400 hover:bg-gray-50"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="hidden"
        />

        {!file ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center">
              {isDragging ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-14 text-indigo-400"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M12 15.575q-.2 0-.375-.062T11.3 15.3l-3.6-3.6q-.3-.3-.288-.7t.288-.7q.3-.3.713-.312t.712.287L11 12.15V5q0-.425.288-.712T12 4t.713.288T13 5v7.15l1.875-1.875q.3-.3.713-.288t.712.313q.275.3.288.7t-.288.7l-3.6 3.6q-.15.15-.325.213t-.375.062M6 20q-.825 0-1.412-.587T4 18v-2q0-.425.288-.712T5 15t.713.288T6 16v2h12v-2q0-.425.288-.712T19 15t.713.288T20 16v2q0 .825-.587 1.413T18 20z"
                  ></path>
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-14 text-indigo-400"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="currentColor"
                    d="M8.885 12.308h6.23q.213 0 .357-.144t.144-.357t-.144-.356t-.356-.143H8.885q-.213 0-.357.144q-.143.144-.143.356q0 .213.143.357t.357.143m0 2.769h6.23q.213 0 .357-.144t.144-.357t-.144-.356t-.356-.143H8.885q-.213 0-.357.144q-.143.144-.143.357t.143.356t.357.143m0 2.77h3.23q.213 0 .357-.145t.144-.356t-.144-.356t-.356-.144H8.885q-.213 0-.357.144q-.143.144-.143.357t.143.356t.357.143M6.615 21q-.69 0-1.152-.462T5 19.385V4.615q0-.69.463-1.152T6.616 3h7.213q.331 0 .632.13t.518.349L18.52 7.02q.217.218.348.518t.131.632v11.214q0 .69-.463 1.153T17.385 21zM18 8h-2.788q-.505 0-.859-.353Q14 7.293 14 6.789V4H6.616q-.231 0-.424.192T6 4.615v14.77q0 .23.192.423t.423.192h10.77q.23 0 .423-.192t.192-.424zM6 4v4zv16z"
                  ></path>
                </svg>
              )}
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-700">
                {isDragging ? "Drop file di sini" : "Drag & drop file PDF"}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                atau klik untuk browse
              </p>
            </div>
            <div className="text-xs text-gray-400">Max 50MB • PDF only</div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-14 text-green-500"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="m9.55 15.15l8.475-8.475q.3-.3.7-.3t.7.3t.3.713t-.3.712l-9.175 9.2q-.3.3-.7.3t-.7-.3L4.55 13q-.3-.3-.288-.712t.313-.713t.713-.3t.712.3z"
                ></path>
              </svg>
            </div>
            <div>
              <p className="text-lg font-semibold text-gray-800">{file.name}</p>
              <p className="text-sm text-gray-600 mt-1">
                {formatFileSize(file.size)} MB
              </p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFile();
              }}
              className="mt-3 text-sm text-red-600 hover:text-red-800 font-medium underline"
            >
              Hapus file
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
