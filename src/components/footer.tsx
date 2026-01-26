import Image from 'next/image';

export const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-200 py-12 text-center">
      <p className="flex items-center justify-center text-sm text-slate-400">
        © {new Date().getFullYear()}{' '}
        <Image
          src="/logo.png"
          className="mr-1 ml-3 size-5 opacity-65"
          alt="logo"
          width={32}
          height={32}
        />{' '}
        FizPDF. Built for digital efficiency.
      </p>
    </footer>
  );
};
