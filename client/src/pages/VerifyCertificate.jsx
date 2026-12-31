import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, ShieldX, Award, ArrowLeft } from 'lucide-react';
import api from '../lib/api';
import StatusBadge from '../components/StatusBadge';

export default function VerifyCertificate() {
  const { paperId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get(`/verify/${encodeURIComponent(paperId || '')}`)
      .then((res) => {
        if (active) setData(res.data);
      })
      .catch((err) => {
        if (active) {
          setData({
            valid: false,
            message: err.response?.data?.message || 'Certificate record could not be verified.',
          });
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [paperId]);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <div className="card h-72 animate-pulse bg-slate-100" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <Link
        to="/track"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Track Paper
      </Link>

      <div className="card mt-6 overflow-hidden">
        <div
          className={`px-6 py-8 text-center text-white ${
            data?.valid ? 'bg-navy' : 'bg-red-900'
          }`}
        >
          <div
            className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
              data?.valid ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/15 text-red-200'
            }`}
          >
            {data?.valid ? <ShieldCheck className="h-8 w-8" /> : <ShieldX className="h-8 w-8" />}
          </div>
          <h1 className="mt-4 font-serif text-2xl font-bold">
            {data?.valid ? 'Authentic NIJMR Certificate Verified' : 'Verification Unsuccessful'}
          </h1>
          <p className="mt-1.5 text-xs text-slate-300">
            Paper ID: <span className="font-mono font-semibold text-amber-300">{paperId}</span>
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {data?.valid ? (
            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-slate-500">Verification Status</span>
                <StatusBadge status={data.status} />
              </div>
              <div className="border-b border-slate-100 pb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Paper Title
                </div>
                <div className="mt-1 font-serif text-base font-bold text-navy">{data.title}</div>
              </div>
              <div className="border-b border-slate-100 pb-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Author(s)
                </div>
                <ul className="mt-1.5 space-y-1">
                  {(data.authors || []).map((a, i) => (
                    <li key={i} className="text-slate-700">
                      <span className="font-semibold text-navy">{a.name}</span> — {a.affiliation}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-500">Category</div>
                  <div className="font-semibold text-navy">{data.category}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Issue</div>
                  <div className="font-semibold text-navy">
                    {data.volume && data.issue
                      ? `Volume ${data.volume}, Issue ${data.issue}`
                      : 'Forthcoming'}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Journal ISSN</div>
                  <div className="font-semibold text-navy">{data.issn}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Date Verified</div>
                  <div className="font-semibold text-navy">
                    {new Date(data.issuedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center gap-2 rounded-lg bg-amber-50 p-3.5 text-xs text-amber-900">
                <Award className="h-4 w-4 shrink-0 text-gold" />
                <span>Issued by {data.journalName}.</span>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-sm text-slate-600">{data?.message}</p>
              <Link to="/track" className="btn-outline mt-5">
                Check Another Paper ID
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
