import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  FileText,
  ChevronRight,
  ArrowUpRight,
  Upload,
  BookOpen,
  Download,
  FileCheck,
  GraduationCap,
} from 'lucide-react';
import api from '../lib/api';

const AUTHOR_SIDEBAR = [
  { label: 'Submit paper online', to: '/submit', icon: Upload },
  { label: 'Publication guidelines', to: '/authors/guide', icon: BookOpen },
  { label: 'Download forms & templates', to: '/authors/downloads', icon: Download },
  { label: 'Track your paper status', to: '/track', icon: Search },
  { label: 'Publication charges', to: '/authors/fees', icon: FileCheck },
  { label: 'Certificates', to: '/track', icon: GraduationCap },
];

export default function PayFees() {
  const [paperId, setPaperId] = useState('');
  const [region, setRegion] = useState('India');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const checkPaper = async (idToCheck) => {
    const clean = idToCheck.trim().toUpperCase();
    if (!clean) return;
    setPaperId(clean);
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await api.get(`/track/${encodeURIComponent(clean)}`);
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data?.message || `No manuscript found with ID "${clean}".`);
    } finally {
      setLoading(false);
    }
  };

  const fee = region === 'India' ? '₹599' : 'US$40';

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="font-bold text-brand hover:underline">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span>For Authors</span>
        </nav>

        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Pay fees online
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Find your accepted manuscript before opening the payment preview. No money will be collected.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
                    Registration ID or paper ID
                  </label>
                  <input
                    type="text"
                    value={paperId}
                    onChange={(e) => setPaperId(e.target.value)}
                    placeholder="e.g. NIJMR-2026-101"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
                    Corresponding author’s region
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="input-field"
                  >
                    <option value="India">India</option>
                    <option value="International">International</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => checkPaper(paperId)}
                  disabled={loading}
                  className="btn-primary w-full py-3"
                >
                  <Search className="h-4 w-4" />
                  {loading ? 'Checking...' : 'Check paper'}
                </button>

                <button
                  type="button"
                  onClick={() => checkPaper('NIJMR-2026-101')}
                  className="btn-outline w-full py-3"
                >
                  <FileText className="h-4 w-4 text-brand" />
                  Use accepted sample
                </button>
              </div>

              {error && (
                <div className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
                  {error}
                </div>
              )}

              {result && (
                <div className="mt-6 rounded-xl bg-brand-skyLight p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand">
                    Payment Preview (No Charge)
                  </div>
                  <div className="mt-1.5 text-lg font-extrabold text-[#0F172A]">{result.title}</div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="text-slate-600">
                      {result.paperId} · {result.status} · {region}
                    </span>
                    <span className="text-2xl font-extrabold text-brand">{fee}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">Already paid?</h2>
              <p className="mt-2 text-sm text-slate-600">
                Track the paper to check your uploaded forms or retrieve the publication certificate.
              </p>
              <Link
                to="/track"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
              >
                <ArrowUpRight className="h-4 w-4" /> Track a paper
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-brand-skyLight p-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                FOR AUTHORS
              </div>
              <div className="mt-4 divide-y divide-slate-200/80">
                {AUTHOR_SIDEBAR.map(({ label, to, icon: Icon }) => (
                  <Link
                    key={label}
                    to={to}
                    className="group flex items-center justify-between gap-3 py-3.5 text-sm font-bold text-[#0F172A] hover:text-brand"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="h-4 w-4 text-brand" />
                      {label}
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-brand" />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
