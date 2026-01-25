'use client';

import { CheckCircle2, Download, FileText, RefreshCcw, Scale, ShieldCheck, X, Zap, ZapIcon } from 'lucide-react';
import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

import { IcUpload } from '@/assets/icons/IcUpload';
import type { CompressionMode } from '@/features/pdf/types';
import { useCompressPdf } from '@/hooks/use-compress-pdf';

export const UploadPDF = () => {

  const { file, compress, mode, reset, setFile, setMode, status, download, progress } = useCompressPdf()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0] ?? null);
  }, [setFile]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    onDrop,
    onDropRejected: () => {
    },
  });

  const compressionModes = [
    {
      id: 'safe' as CompressionMode,
      name: 'Safe',
      icon: <ShieldCheck className="w-6 h-6" />,
      desc: 'Quality remains high',
      reduction: '~10%',
      color: 'text-teal-500',
      bg: 'bg-teal-50'
    },
    {
      id: 'balanced' as CompressionMode,
      name: 'Balanced',
      icon: <Scale className="w-6 h-6" />,
      desc: 'Best balance',
      reduction: '~40%',
      color: 'text-sky-600',
      bg: 'bg-sky-50'
    },
    {
      id: 'max' as CompressionMode,
      name: 'Max',
      icon: <Zap className="w-6 h-6" />,
      desc: 'Smallest file size',
      reduction: '~70%',
      color: 'text-orange-600',
      bg: 'bg-orange-50'
    }
  ];

  return (
    <div className="mx-auto w-full max-w-4xl rounded-4xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-200/60 md:p-4">
      <div className="p-6 md:p-8">
        {status === 'idle' && !file && (
          <div  {...getRootProps()} className="relative flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-16 text-center transition-all duration-300 hover:bg-teal-50 hover:border-teal-500">
            <input
              type="file"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              accept=".pdf"
              {...getInputProps()}
            />
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-500 shadow-xl shadow-teal-100">
              <IcUpload className="h-10 w-10 text-white" />
            </div>
            <h3 className="mb-2 text-xl font-bold text-slate-800">
              Select a file or drag it here
            </h3>
            <p className="text-slate-400">PDF maximum <span className='font-bold'>10MB</span></p>
          </div>
        )}
        {(file && status !== 'success') && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* File Preview Card */}
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 mb-8">
              <div className="flex items-center gap-4">
                <div className="bg-white p-3 rounded-xl border border-slate-200">
                  <FileText className="text-teal-500 w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-800 truncate max-w-50 md:max-w-sm">{file.name}</p>
                  <p className="text-sm text-slate-500">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                </div>
              </div>
              {status === 'idle' && (
                <button onClick={reset} className="p-2 hover:bg-white rounded-full text-slate-400 hover:text-red-500 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {status === 'idle' && (
              <>
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">Choose Mode Compression</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                  {compressionModes.map((modeType) => (
                    <button
                      key={modeType.id}
                      onClick={() => setMode(modeType.id)}
                      className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-200  ease-in-out 
                            ${mode === modeType.id ? 'border-teal-500 bg-teal-50/30' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                    >
                      <div className={`${modeType.color} mb-3`}>{modeType.icon}</div>
                      <p className="font-bold text-slate-800">{modeType.name}</p>
                      <p className="text-xs text-slate-500 mb-2">{modeType.desc}</p>
                      <div className={`inline-block px-2 py-1 rounded text-[10px] font-bold uppercase ${modeType.bg} ${modeType.color}`}>
                        {modeType.reduction}
                      </div>
                      {mode === modeType.id && (
                        <div className="absolute top-4 right-4 text-teal-500">
                          <CheckCircle2 className="w-5 h-5 fill-teal-500 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
                <button
                  onClick={compress}
                  className="w-full bg-teal-500 text-white font-bold py-5 rounded-2xl hover:bg-teal-600 transition-all shadow-lg shadow-teal-100 flex items-center justify-center gap-3 active:scale-[0.98]"
                >
                  <ZapIcon className="w-5 h-5 fill-current" />
                  Compress PDF now
                </button>
              </>
            )}

            {status === 'compressing' && (
              <div className="py-12 flex flex-col items-center">
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full bg-teal-500 transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-lg font-medium text-slate-700">
                  Optimizing your file… {progress}%
                </p>
              </div>
            )}
          </div>
        )}
        {status === 'success' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center">
              <div className="mb-4 flex justify-center">
                <CheckCircle2 className="h-12 w-12 text-teal-500" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-slate-800">
                Compression Complete
              </h3>
              <p className="mb-6 text-slate-500">
                Your PDF has been successfully compressed.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                <button
                  onClick={download}
                  className="rounded-2xl flex items-center gap-x-3 bg-teal-500 px-6 py-4 font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-600"
                >
                  <Download className='size-5 text-white' />
                  Download result
                </button>
                <button
                  onClick={reset}
                  className="rounded-2xl flex items-center gap-x-3 border border-slate-200 bg-white px-6 py-4 font-medium text-slate-600 hover:bg-slate-50"
                >
                  <RefreshCcw className='size-5' />
                  Compress another file
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
