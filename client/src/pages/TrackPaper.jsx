import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  SearchCheck,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';
import api from '../lib/api';
import StatusBadge from '../components/StatusBadge';
import { downloadPublicationCertificate } from '../lib/certificate';

const STAGES = ['Submitted', 'Under Review', 'Accepted', 'Published'];

const SAMPLE_PAPERS = [
  { id: 'NIJMR-2026-101', label: 'Published' },
  { id: 'NIJMR-2026-102', label: 'Published' },
  { id: 'NIJMR-2026-103', label: 'Published' },
];

function getStageIndex(status) {
  if (status === 'Revision Required') return 1;
  const idx = STAGES.indexOf(status);
  return idx === -1 ? 0 : idx;
}

export default function TrackPaper() {
  const [searchParams] = useSearchParams();
  const initialId = searchParams.get('paperId') || '';
  const [paperId, setPaperId] = useState(initialId);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [generatingCert, setGeneratingCert] = useState(false);

  const performSearch = async (idToFind) => {
    const clean = idToFind.trim().toUpperCase();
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

  useEffect(() => {
    if (initialId) performSearch(initialId);
  }, [initialId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    performSearch(paperId);
  };

  const handleDownloadCertificate = async () => {
    if (!result) return;
    setGeneratingCert(true);
    try {
      await downloadPublicationCertificate(result);
    } finally {
      setGeneratingCert(false);
    }
  };

  const activeIndex = result ? getStageIndex(result.status) : -1;
  const canDownloadCert = result && ['Accepted', 'Published'].includes(result.status);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      {/* Royal Blue Framed Backdrop matching screenshot */}
      <div className="frame-box bg-brand px-4 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-2xl rounded-2xl bg-white p-8 shadow-elevated sm:p-12">
          <SearchCheck className="h-8 w-8 text-brand" />
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            Track your paper
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Use the registration ID or paper ID from your submission receipt.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold text-[#0F172A]">
                Registration ID or paper ID
              </label>
              <input
                type="text"
                value={paperId}
                onChange={(e) => setPaperId(e.target.value)}
                placeholder="e.g. NIJMR-2026-101"
                className="w-full rounded-full border border-slate-300 bg-[#F8FAFC] px-5 py-3.5 text-sm text-[#0F172A] placeholder-slate-400 focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/15"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 text-sm"
            >
              <Search className="h-4 w-4" />
              {loading ? 'Checking status...' : 'Check status'}
            </button>
          </form>

          {/* Try a sample paper */}
          <div className="mt-8 border-t border-slate-200 pt-6">
            <h2 className="text-xs font-bold text-[#0F172A]">Try a sample paper</h2>
            <div className="mt-3 space-y-2.5">
              {SAMPLE_PAPERS.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => performSearch(sample.id)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-sm transition hover:bg-slate-50"
                >
                  <span className="inline-flex items-center gap-2 font-bold text-brand">
                    <FileText className="h-4 w-4 text-slate-400" />
                    {sample.id}
                  </span>
                  <span className="text-xs text-slate-500">{sample.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mx-auto mt-6 flex max-w-2xl items-center gap-2.5 rounded-xl bg-red-50 px-5 py-4 text-sm text-red-800 shadow">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Result Card */}
        {result && (
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white p-6 shadow-elevated sm:p-10">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-sm font-bold text-brand">{result.paperId}</span>
              <StatusBadge status={result.status} />
              {result.volume && result.issue && (
                <span className="text-xs font-medium text-slate-500">
                  Vol. {result.volume} · Issue {result.issue}
                </span>
              )}
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold text-[#0F172A]">{result.title}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {(result.authors || []).map((a) => a.name).join(', ')}
            </p>

            {/* 4-Stage Timeline */}
            <div className="mt-8 grid gap-4 sm:grid-cols-4">
              {STAGES.map((stage, idx) => {
                const completed = idx <= activeIndex;
                return (
                  <div key={stage} className="flex flex-col items-center text-center">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${
                        completed
                          ? 'border-brand bg-brand text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-400'
                      }`}
                    >
                      {completed ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                    </div>
                    <div className={`mt-2 text-xs font-bold ${completed ? 'text-brand' : 'text-slate-400'}`}>
                      {stage}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 rounded-xl bg-brand-skyLight/60 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand">
                <FileCheck2 className="h-4 w-4" /> Editor Remarks
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {result.editorRemarks || 'No remarks posted yet.'}
              </p>
            </div>

            {canDownloadCert && (
              <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Award className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                  <div>
                    <div className="text-sm font-bold text-emerald-900">
                      Official E-Certificate Unlocked
                    </div>
                    <p className="text-xs text-emerald-800">
                      Print-ready A4 landscape PDF with scannable QR verification code.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadCertificate}
                    disabled={generatingCert}
                    className="btn-primary py-2 text-xs"
                  >
                    <Award className="h-4 w-4" />
                    {generatingCert ? 'Generating...' : 'Download Certificate'}
                  </button>
                  <Link to={`/verify/${result.paperId}`} className="btn-outline py-2 text-xs">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" /> Verify
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
