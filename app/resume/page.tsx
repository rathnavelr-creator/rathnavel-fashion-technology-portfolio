import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDownToLine, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Resume — Rathnavel R",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function ResumePage() {
  return (
    <main className="resume-page">
      <header className="resume-topbar">
        <a className="monogram" href={`${basePath}/`} aria-label="Rathnavel R home">
          <Image className="brand-logo" src={`${basePath}/brand-logo.png`} alt="" width={38} height={38} />
        </a>
        <a className="resume-back" href={`${basePath}/`}>
          <ArrowLeft size={14} /> Back to portfolio
        </a>
      </header>

      <section aria-labelledby="resume-title">
        <div className="resume-heading">
          <div>
            <p className="eyebrow">RATHNAVEL R / CURRICULUM VITAE</p>
            <h1 id="resume-title">Resume</h1>
          </div>
          <a className="resume-download" href={`${basePath}/resume.pdf`} download>
            <ArrowDownToLine size={15} /> Download PDF
          </a>
        </div>

        <iframe
          className="resume-viewer"
          src={`${basePath}/resume.pdf#view=FitH`}
          title="Rathnavel R resume PDF"
        />
        <p className="resume-fallback">
          If the PDF is not displayed, <a href={`${basePath}/resume.pdf`}>open the resume PDF</a>.
        </p>
      </section>
    </main>
  );
}
