'use client';

import { IcUpload } from '@/assets/icons/IcUpload';

export const UploadPDF = () => {
  return (
    <div className="mx-auto w-full max-w-4xl rounded-4xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-200/60 md:p-4">
      <div className="p-6 md:p-8">
        <div className="relative flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-16 text-center transition-all duration-300 hover:bg-teal-50 hover:border-teal-500">
          <input
            type="file"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            accept=".pdf"
          />
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-teal-500 shadow-xl shadow-teal-100">
            <IcUpload className="h-10 w-10 text-white" />
          </div>
          <h3 className="mb-2 text-xl font-bold text-slate-800">
            Select a file or drag it here
          </h3>
          <p className="text-slate-400">PDF maximum 10MB</p>
        </div>
      </div>
    </div>
  );
};
