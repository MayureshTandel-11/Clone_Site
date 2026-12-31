import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Users, UserPlus, BookOpen, User, ArrowUpRight } from 'lucide-react';

const EDITORIAL_SIDEBAR = [
  { label: 'Editorial board members', to: '/editorial/board', icon: Users },
  { label: 'Join as a reviewer', to: '/guidelines', icon: UserPlus },
  { label: 'Reviewer roles & benefits', to: '/info/peer-review', icon: BookOpen },
];

export default function RMSLogin() {
  const navigate = useNavigate();
  const [reviewer, setReviewer] = useState('');

  const handleEnter = () => {
    navigate('/admin/login');
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="font-bold text-brand hover:underline">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span>Editorial</span>
        </nav>

        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Log in to RMS
            </h1>
            <p className="mt-3 text-base text-slate-600">
              The Reviewer Management System gives invited reviewers access to their assignments and reports.
            </p>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <p className="text-sm text-slate-600">
                Use the sample account to explore the review process. No password or personal sign-in is required.
              </p>

              <div className="mt-5">
                <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Demo reviewer</label>
                <select
                  value={reviewer}
                  onChange={(e) => setReviewer(e.target.value)}
                  className="input-field"
                >
                  <option value="">Choose a sample reviewer</option>
                  <option value="anya">Anya Rao — Computing &amp; Distributed Systems</option>
                  <option value="ella">Ella Hart — Earth Science &amp; Climate</option>
                  <option value="abel">Abel Cole — Life Sciences &amp; Cell Biology</option>
                </select>
              </div>

              <button
                type="button"
                onClick={handleEnter}
                className="btn-primary mt-5 w-full py-3.5 text-sm"
              >
                <User className="h-4 w-4" /> Enter demo workspace
              </button>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-8">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">New to the journal?</h2>
              <p className="mt-2 text-sm text-slate-600">
                Apply with your affiliation, subject area and research experience.
              </p>
              <Link
                to="/editorial/board"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
              >
                <ArrowUpRight className="h-4 w-4" /> Join as a reviewer
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-brand-sandLight p-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                EDITORIAL
              </div>
              <div className="mt-4 divide-y divide-[#0F172A]/10">
                {EDITORIAL_SIDEBAR.map(({ label, to, icon: Icon }) => (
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
