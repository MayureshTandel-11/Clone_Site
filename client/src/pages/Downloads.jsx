import { Link } from 'react-router-dom';
import { Download, ChevronRight } from 'lucide-react';

const PROCESS_STEPS = [
  { num: 1, title: 'Submit your manuscript', desc: 'Choose a journal and upload your paper.', bg: 'bg-[#DCEBFF]', to: '/submit' },
  { num: 2, title: 'Follow peer review', desc: 'Check the decision using your paper ID.', bg: 'bg-[#F3EBD8]', to: '/track' },
  { num: 3, title: 'Complete publication steps', desc: 'After acceptance, pay and send forms.', bg: 'bg-[#DCEBFF]', to: '/authors/fees' },
  { num: 4, title: 'Get your certificate', desc: 'Download your letter and certificate.', bg: 'bg-[#F3EBD8]', to: '/track' },
];

export default function Downloads() {
  const downloadSampleText = (filename, content) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Downloads
            </h1>
            <p className="mt-2.5 text-base text-slate-600">
              Templates, author forms and publication records.
            </p>

            <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
              <div className="py-8">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Manuscript template</h2>
                <p className="mt-2 text-sm text-slate-600">
                  A Word template for the title, authors, affiliations, abstract, body and references.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    downloadSampleText(
                      'NIJMR-Manuscript-Template.txt',
                      'NIJMR Manuscript Template\n\nTitle:\nAuthors & Affiliations:\nAbstract (150-250 words):\nKeywords (4-6):\n1. Introduction\n2. Methodology\n3. Results & Discussion\n4. Conclusion\nReferences'
                    )
                  }
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  <Download className="h-4 w-4" /> Download DOCX
                </button>
              </div>

              <div className="py-8">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Author undertaking</h2>
                <p className="mt-2 text-sm text-slate-600">
                  A sample originality and authorship declaration.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    downloadSampleText(
                      'NIJMR-Author-Undertaking.txt',
                      'NIJMR Author Undertaking Form\n\nI/We confirm that this manuscript is original, unpublished, and not under consideration elsewhere.'
                    )
                  }
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  <Download className="h-4 w-4" /> Download PDF
                </button>
              </div>

              <div className="py-8">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Copyright form</h2>
                <p className="mt-2 text-sm text-slate-600">
                  A sample rights and permissions form for the final manuscript.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    downloadSampleText(
                      'NIJMR-Copyright-Form.txt',
                      'NIJMR Copyright Transfer & Open Access Licence Form\n\nPaper ID:\nTitle:\nCorresponding Author Signature:'
                    )
                  }
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  <Download className="h-4 w-4" /> Download PDF
                </button>
              </div>

              <div className="py-8">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Certificates and letters</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Find a published paper by its registration ID and choose an author.
                </p>
                <Link
                  to="/track"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  Find certificates
                </Link>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
              Publication process
            </h2>
            <div className="mt-6 divide-y divide-slate-200">
              {PROCESS_STEPS.map(({ num, title, desc, bg, to }) => (
                <Link
                  key={num}
                  to={to}
                  className="group flex items-start gap-4 rounded-xl px-2 py-5 transition hover:bg-slate-50"
                >
                  <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-brand ${bg}`}>
                    {num}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-brand">{title}</div>
                    <p className="mt-1 text-xs text-slate-500">{desc}</p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 text-slate-400 group-hover:text-brand" />
                </Link>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
