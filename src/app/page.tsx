import { Navbar } from "@/components/navbar";
import { UploadPDF } from "@/components/upload-pdf";

export default function Home() {
  return (
    <section>
      <Navbar />
      <div className="layout py-16">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Compress PDFs Without Losing Quality
          </h1>
          <p className="text-base text-slate-500 max-w-2xl mx-auto">
            Optimize your documents in seconds. Fast, secure, and completely
            cloud-based.
          </p>
        </div>
        <UploadPDF />
      </div>
      <footer className="mt-20 py-12 border-t border-slate-200 text-center">
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} ShrinkPDF. Built for digital efficiency.
        </p>
      </footer>
    </section>
  );
}
