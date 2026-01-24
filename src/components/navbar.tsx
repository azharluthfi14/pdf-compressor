"use client";

import Link from "next/link";

import { IcDoc } from "@/assets/icons/IcDoc";

export const Navbar = () => {
  return (
    <header className="flex items-center justify-center h-16 w-full sticky top-0 z-50 bg-white border-b border-slate-200">
      <nav className="flex justify-between layout items-center w-full ">
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-teal-500 p-2 rounded-lg">
            <IcDoc className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            ShrinkPDF
          </span>
        </Link>
      </nav>
    </header>
  );
};
