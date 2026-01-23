"use client";

import { IcUpload } from "@/assets/icons/IcUpload";

export const UploadPDF = () => {
  return (
    <div className="bg-white rounded-4xl shadow-2xl w-full max-w-4xl mx-auto shadow-slate-200/60 p-2 md:p-4 border border-slate-100">
      <div className="p-6 md:p-8">
        <div className="relative border-2 border-dashed rounded-2xl p-16 transition-all duration-300 text-center flex flex-col items-center border-slate-200 bg-slate-50/50 hover:bg-slate-50">
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept=".pdf"
          />
          <div className="w-20 h-20 bg-teal-500 rounded-3xl flex items-center justify-center mb-6 shadow-xl shadow-teal-100">
            <IcUpload className="text-white w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">
            Select a file or drag it here
          </h3>
          <p className="text-slate-400">PDF maximum 10MB</p>
        </div>
      </div>
    </div>
  );
};
