"use client";

import Image from "next/image";
import Link from "next/link";

export const Navbar = () => {
  return (
    <header className="flex items-center justify-center h-16 w-full sticky top-0 z-50 bg-white border-b border-slate-200">
      <nav className="flex justify-between layout items-center w-full ">
        <Link href="/" className="flex items-center gap-2">
          <div>
            <Image src="/logo.png" alt="logo" className="size-8" width={48} height={48} />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            FizPDF
          </span>
        </Link>
      </nav>
    </header>
  );
};
