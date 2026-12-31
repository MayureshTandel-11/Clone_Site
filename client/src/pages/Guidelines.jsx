import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, ShieldAlert, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';

const TABS = [
  { id: 'formatting', label: 'Formatting Templates', icon: FileText },
  { id: 'ethics', label: 'Publication Ethics', icon: ShieldAlert },
  { id: 'apc', label: 'APC & Fee Structure', icon: CreditCard },
];

export default function Guidelines() {
  const [activeTab, setActiveTab] = useState('formatting');

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="border-b border-slate-200 pb-6">
        <span className="text-xs font-semibold uppercase tracking-widest text-gold">
          Information for Authors
        </span>
        <h1 className="mt-1.5 font-serif text-3xl font-bold text-navy sm:text-4xl">
          Author Guidelines & APC
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Review manuscript preparation rules, ethical standards, and transparent Article Processing Charges.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveTab(id)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              activeTab === id
                ? 'bg-navy text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="card mt-6 p-6 sm:p-8">
        {activeTab === 'formatting' && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl font-bold text-navy">Manuscript Formatting Guidelines</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              All submissions should follow a clear, structured academic layout in Microsoft Word (.doc/.docx) or PDF format.
            </p>
            <ul className="space-y-3 text-sm text-slate-700">
              {[
                'Page Setup: A4 size, 1-inch margins, single-column for initial review (double-column upon final typesetting).',
                'Typography: Times New Roman or Garamond, 11pt body text, 1.15 line spacing, bold 16pt title.',
                'Structure: Title, Author Details & Affiliations, Abstract (150–300 words), Keywords (4–6), Introduction, Methodology, Results & Discussion, Conclusion, References.',
                'Citations: Consistently follow IEEE or APA 7th edition referencing styles throughout the manuscript.',
                'Figures & Tables: High-resolution (300 DPI) embedded inline with numbered captions.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === 'ethics' && (
          <div className="space-y-5">
            <h2 className="font-serif text-2xl font-bold text-navy">Publication Ethics & Malpractice Statement</h2>
            <p className="text-sm leading-relaxed text-slate-600">
              NIJMR adheres strictly to COPE (Committee on Publication Ethics) core practices to ensure integrity in scholarly publishing.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: 'Plagiarism Screening',
                  desc: 'Every submission undergoes automated similarity checks. Manuscripts exceeding 15% unattributed overlap are returned prior to peer review.',
                },
                {
                  title: 'Double-Blind Peer Review',
                  desc: 'Author and reviewer identities remain strictly confidential throughout the review lifecycle to guarantee unbiased editorial evaluation.',
                },
                {
                  title: 'Originality & Dual Submission',
                  desc: 'Submitted papers must be original works not previously published or simultaneously under consideration elsewhere.',
                },
                {
                  title: 'Conflicts of Interest',
                  desc: 'Authors and reviewers must disclose any financial or institutional relationships that could influence interpretation of results.',
                },
              ].map((block) => (
                <div key={block.title} className="rounded-xl border border-slate-200 bg-ivory p-4">
                  <h3 className="font-serif text-base font-bold text-navy">{block.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600">{block.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'apc' && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy">Article Processing Charges (APC)</h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Submission and peer review are completely free. APC applies only after formal acceptance to cover typesetting, open-access hosting, and QR-verified certification.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border-2 border-gold bg-amber-50/40 p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-gold">
                  Indian Authors
                </div>
                <div className="mt-2 font-serif text-3xl font-bold text-navy">₹1,200</div>
                <div className="text-xs text-slate-500">Per accepted manuscript (up to 4 authors)</div>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li>• Open-access online publication</li>
                  <li>• Permanent archival & citation export</li>
                  <li>• Individual QR-verified PDF e-certificates</li>
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  International Authors
                </div>
                <div className="mt-2 font-serif text-3xl font-bold text-navy">$35 USD</div>
                <div className="text-xs text-slate-500">Per accepted manuscript (up to 4 authors)</div>
                <ul className="mt-4 space-y-2 text-xs text-slate-700">
                  <li>• Open-access online publication</li>
                  <li>• Permanent archival & citation export</li>
                  <li>• Individual QR-verified PDF e-certificates</li>
                </ul>
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-4 text-xs text-slate-600">
              <strong className="text-navy">Fee Waiver Policy:</strong> Partial or full waivers are available for doctoral scholars from developing institutions upon editorial request.
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end border-t border-slate-100 pt-5">
          <Link to="/submit" className="btn-gold">
            Proceed to Submit Paper <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
