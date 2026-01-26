'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Download,
  FileText,
  RefreshCcw,
  Scale,
  ShieldCheck,
  TrendingDown,
  X,
  Zap,
  ZapIcon,
} from 'lucide-react';
import { useCallback, useMemo } from 'react';
import { useDropzone } from 'react-dropzone';

import { IcUpload } from '@/assets/icons/IcUpload';
import type { CompressionMode } from '@/features/pdf/types';
import { useCompressPdf } from '@/hooks/use-compress-pdf';
import { bytesToMB, formatBytes } from '@/utils/compressName';

export const UploadPDF = () => {
  const {
    file,
    compress,
    mode,
    reset,
    setFile,
    setMode,
    status,
    download,
    progress,
    compressionInfo,
  } = useCompressPdf();

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      setFile(acceptedFiles[0] ?? null);
    },
    [setFile]
  );

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    onDrop,
    onDropRejected: () => {},
  });

  const compresionStats = useMemo(() => {
    if (!compressionInfo) return null;

    const originalSize = compressionInfo.originalSize;
    const compressedSize = compressionInfo.compressedSize;
    const savedBytes = originalSize - compressedSize;
    const savingPercentage = (savedBytes / originalSize) * 100;

    return {
      originalSizeMB: bytesToMB(originalSize),
      compressedSizeMB: bytesToMB(compressedSize),
      savedFormatted: formatBytes(savedBytes),
      savingPercentage: Math.round(savingPercentage),
    };
  }, [compressionInfo]);

  const compressionModes = [
    {
      id: 'safe' as CompressionMode,
      name: 'Safe',
      icon: <ShieldCheck className="h-6 w-6" />,
      desc: 'Quality remains high',
      reduction: '~10%',
      color: 'text-teal-500',
      bg: 'bg-teal-50',
    },
    {
      id: 'balanced' as CompressionMode,
      name: 'Balanced',
      icon: <Scale className="h-6 w-6" />,
      desc: 'Best balance',
      reduction: '~40%',
      color: 'text-sky-600',
      bg: 'bg-sky-50',
    },
    {
      id: 'max' as CompressionMode,
      name: 'Max',
      icon: <Zap className="h-6 w-6" />,
      desc: 'Smallest file size',
      reduction: '~70%',
      color: 'text-orange-600',
      bg: 'bg-orange-50',
    },
  ];

  return (
    <div className="mx-auto w-full max-w-4xl rounded-4xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-200/60 md:p-4">
      <div className="p-6 md:p-8">
        {status === 'idle' && !file && (
          <div
            {...getRootProps()}
            className="relative flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-16 text-center transition-all duration-300 hover:border-teal-500 hover:bg-teal-50">
            <input
              type="file"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              accept=".pdf"
              {...getInputProps()}
            />
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-500 shadow-xl shadow-teal-100">
              <IcUpload className="h-10 w-10 text-white" />
            </motion.div>
            <h3 className="mb-2 text-xl font-bold text-slate-800">
              Select a file or drag it here
            </h3>
            <p className="text-slate-400">
              PDF maximum <span className="font-bold">10MB</span>
            </p>
          </div>
        )}
        {file && status !== 'success' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* File Preview Card */}
            <div className="mb-8 flex items-center justify-between rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <div className="flex items-center gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-3">
                  <FileText className="h-6 w-6 text-teal-500" />
                </div>
                <div>
                  <p className="max-w-50 truncate font-bold text-slate-800 md:max-w-sm">
                    {file.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>
              </div>
              {status === 'idle' && (
                <button
                  onClick={reset}
                  className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white hover:text-red-500">
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {status === 'idle' && (
              <>
                <h4 className="mb-4 text-sm font-bold tracking-wider text-slate-400 uppercase">
                  Choose Mode Compression
                </h4>
                <motion.div
                  className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3"
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.1,
                        ease: 'easeInOut',
                      },
                    },
                  }}
                  initial="hidden"
                  animate="show">
                  {compressionModes.map((modeType) => (
                    <motion.button
                      key={modeType.id}
                      onClick={() => setMode(modeType.id)}
                      className={`relative rounded-2xl border-2 p-5 text-left transition-all duration-200 ease-in-out ${mode === modeType.id ? 'border-teal-500 bg-teal-50/30' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        show: { opacity: 1, y: 0 },
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}>
                      <div className={`${modeType.color} mb-3`}>
                        {modeType.icon}
                      </div>
                      <p className="font-bold text-slate-800">
                        {modeType.name}
                      </p>
                      <p className="mb-2 text-xs text-slate-500">
                        {modeType.desc}
                      </p>
                      <div
                        className={`inline-block rounded px-2 py-1 text-[10px] font-bold uppercase ${modeType.bg} ${modeType.color}`}>
                        {modeType.reduction}
                      </div>
                      {mode === modeType.id && (
                        <motion.div
                          className="absolute top-4 right-4 text-teal-500"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{
                            type: 'spring',
                            stiffness: 200,
                            damping: 15,
                          }}>
                          <CheckCircle2 className="h-5 w-5 fill-teal-500 text-white" />
                        </motion.div>
                      )}
                    </motion.button>
                  ))}
                </motion.div>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={compress}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-teal-500 py-5 font-bold text-white shadow-lg shadow-teal-100 transition-all hover:bg-teal-600 active:scale-[0.98]">
                  <ZapIcon className="h-5 w-5 fill-current" />
                  Compress PDF now
                </motion.button>
              </>
            )}

            {status === 'compressing' && (
              <div className="flex flex-col items-center py-12">
                <div className="mb-6 h-3 w-full overflow-hidden rounded-full bg-slate-100">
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}>
            <motion.div
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 text-center"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.15,
                  },
                },
              }}
              initial="hidden"
              animate="show">
              <motion.div
                className="mb-4 flex justify-center"
                variants={{
                  hidden: { scale: 0, rotate: -180 },
                  show: { scale: 1, rotate: 0 },
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}>
                <CheckCircle2 className="h-12 w-12 text-teal-500" />
              </motion.div>

              <motion.h3
                className="mb-2 text-xl font-bold text-slate-800"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}>
                Compression Complete
              </motion.h3>

              <motion.p
                className="mb-6 text-slate-500"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}>
                Your PDF has been successfully compressed.
              </motion.p>

              {compresionStats && (
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-xs font-black tracking-widest text-slate-400 uppercase">
                      Original Size
                    </span>
                    <p className="text-3xl font-bold tracking-tight text-slate-400 line-through">
                      {compresionStats.originalSizeMB} MB
                    </p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-xs font-black tracking-widest text-teal-500 uppercase">
                      Compressed
                    </span>
                    <p className="text-4xl font-black tracking-tight text-slate-900">
                      {compresionStats.compressedSizeMB} MB
                    </p>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="mb-2 text-xs font-black tracking-widest text-slate-400 uppercase">
                      Savings
                    </span>
                    <div className="flex items-center gap-2 font-black text-teal-600">
                      <TrendingDown className="h-5 w-5" />
                      <p className="text-2xl tracking-tight">
                        {compresionStats.savingPercentage}%
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        ({compresionStats.savedFormatted})
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <div className="mt-8 flex flex-wrap justify-center gap-6 border-t border-slate-200/60 pt-6 text-sm" />
              <motion.div
                className="flex flex-col gap-3 sm:flex-row sm:justify-center"
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  show: { opacity: 1, y: 0 },
                }}>
                <motion.button
                  onClick={download}
                  className="flex items-center gap-x-3 rounded-2xl bg-teal-500 px-6 py-4 font-bold text-white shadow-lg shadow-teal-100 transition hover:bg-teal-600"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.95 }}>
                  <Download className="size-5 text-white" />
                  Download result
                </motion.button>

                <motion.button
                  onClick={reset}
                  className="flex items-center gap-x-3 rounded-2xl border border-slate-200 bg-white px-6 py-4 font-medium text-slate-600 hover:bg-slate-50"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.95 }}>
                  <RefreshCcw className="size-5" />
                  Compress another file
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
