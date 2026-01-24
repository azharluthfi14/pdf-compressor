import { UploadPDF } from "@/components/upload-pdf";

export default function Home() {
  return (
    <section className="layout py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
          Compress PDF Without Losing Quality
        </h1>
        <p className="text-base text-slate-500 max-w-2xl mx-auto">
          Optimize your documents in seconds. Fast, secure, and completely
          cloud-based.
        </p>
      </div>
      <UploadPDF />
    </section>
  );
}
