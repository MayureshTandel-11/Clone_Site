import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ArrowDown,
  Calendar,
  BookOpen,
  Search,
  Library,
  FileCheck,
  Download,
  GraduationCap,
  ChevronRight,
  Globe,
} from 'lucide-react';
import api from '../lib/api';
import ArticleRow from '../components/ArticleRow';
import JournalCover from '../components/JournalCover';

const PROCESS_STEPS = [
  {
    num: 1,
    title: 'Submit your manuscript',
    desc: 'Choose a journal and upload your paper.',
    bg: 'bg-[#DCEBFF]',
    to: '/submit',
  },
  {
    num: 2,
    title: 'Follow peer review',
    desc: 'Check the decision using your paper ID.',
    bg: 'bg-[#F3EBD8]',
    to: '/track',
  },
  {
    num: 3,
    title: 'Complete publication steps',
    desc: 'After acceptance, pay and send forms.',
    bg: 'bg-[#DCEBFF]',
    to: '/guidelines',
  },
  {
    num: 4,
    title: 'Get your certificate',
    desc: 'Download your letter and certificate.',
    bg: 'bg-[#F3EBD8]',
    to: '/track',
  },
];

export default function Home() {
  const navigate = useNavigate();
  const [currentIssue, setCurrentIssue] = useState(null);
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([api.get('/issues'), api.get('/articles')])
      .then(([issuesRes, articlesRes]) => {
        if (!active) return;
        const issue = issuesRes.data.currentIssue;
        setCurrentIssue(issue);
        const all = articlesRes.data.articles || [];
        const currentOnes = issue
          ? all.filter((a) => a.volume === issue.volume && a.issue === issue.issueNumber)
          : all;
        setArticles((currentOnes.length > 0 ? currentOnes : all).slice(0, 6));
      })
      .catch((err) => console.error(err))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query.trim() ? `/archives?q=${encodeURIComponent(query.trim())}` : '/archives');
  };

  const monthYear = currentIssue?.monthYear || 'December 2026';
  const volIssue = currentIssue
    ? `Vol. ${currentIssue.volume} · Issue ${currentIssue.issueNumber}`
    : 'Vol. 8 · Issue 12';
  const deadline = currentIssue?.callForPapersDeadline
    ? new Date(currentIssue.callForPapersDeadline).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : '29 Dec 2026';

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      {/* Main Framed Bento Container */}
      <div className="frame-box">
        {/* Hero Split */}
        <section className="grid lg:grid-cols-12">
          {/* Left Hero */}
          <div className="relative flex flex-col justify-between border-b border-[#0F172A] bg-white p-8 sm:p-12 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-14">
            {/* Subtle corner crop ticks */}
            <span className="pointer-events-none absolute left-4 top-4 h-3.5 w-3.5 border-l border-t border-slate-300" />
            <span className="pointer-events-none absolute bottom-4 right-4 h-3.5 w-3.5 border-b border-r border-slate-300" />

            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                CALL FOR PAPERS · JANUARY 2027
              </div>

              <h1 className="mt-6 text-5xl font-extrabold leading-[1.03] tracking-[-0.035em] text-[#0F172A] sm:text-6xl xl:text-[66px]">
                Publish your
                <br />
                <span className="text-brand">research</span>
                <br />
                <span className="text-brand">with us.</span>
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-600 sm:text-base">
                Submit your manuscript for peer review, follow its progress and publish in an open
                access journal.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link to="/submit" className="btn-primary px-6 py-3 text-sm">
                  Submit a paper <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/track"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                >
                  Track paper <ArrowDown className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-5 text-xs text-slate-600">
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-slate-400" />
                Submit by {deadline}
              </span>
              <Link to="/submit" className="font-bold text-brand hover:underline">
                View call
              </Link>
            </div>
          </div>

          {/* Right Hero Stack */}
          <div className="flex flex-col lg:col-span-6">
            {/* Sky Blue Current Issue Card */}
            <Link
              to="/current-issue"
              className="group relative flex min-h-[250px] flex-1 flex-col justify-between overflow-hidden border-b border-[#0F172A] bg-brand-sky p-8 sm:p-10"
            >
              {/* Wireframe globe ornament */}
              <svg
                viewBox="0 0 260 260"
                className="pointer-events-none absolute -right-10 -top-6 h-72 w-72 opacity-20"
                fill="none"
              >
                <circle cx="130" cy="130" r="110" stroke="#1E3A8A" strokeWidth="1.2" />
                <ellipse cx="130" cy="130" rx="58" ry="110" stroke="#1E3A8A" strokeWidth="1.2" />
                <line x1="20" y1="130" x2="240" y2="130" stroke="#1E3A8A" strokeWidth="1.2" />
                <ellipse cx="130" cy="130" rx="110" ry="44" stroke="#1E3A8A" strokeWidth="1.2" />
              </svg>

              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand">
                  <Globe className="h-3.5 w-3.5" />
                  CURRENT ISSUE
                </div>
                <div className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-brand sm:text-4xl">
                  {monthYear}
                  <br />
                  {volIssue}
                </div>
              </div>

              <div className="relative z-10 mt-8 flex items-center justify-between text-xs font-medium text-brand/90">
                <span>Open access &nbsp;/&nbsp; Peer reviewed &nbsp;/&nbsp; Monthly</span>
                <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </Link>

            {/* Author Guide Photo Card */}
            <Link
              to="/guidelines"
              className="group relative flex min-h-[270px] flex-1 flex-col justify-end overflow-hidden bg-slate-900 p-8 sm:p-10"
            >
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Researchers collaborating on manuscript review"
                className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/35 to-transparent" />

              <div className="relative z-10 flex items-end justify-between gap-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
                    FOR AUTHORS
                  </div>
                  <div className="mt-1.5 text-3xl font-extrabold text-white">Author guide</div>
                  <div className="mt-1 text-sm text-slate-200">Formatting &amp; policies</div>
                </div>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 text-white transition group-hover:bg-white group-hover:text-brand-ink">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Inline Search Strip */}
        <section className="flex flex-col items-stretch justify-between gap-4 border-t border-[#0F172A] bg-white px-6 py-5 md:flex-row md:items-center lg:px-8">
          <Link
            to="/archives"
            className="inline-flex shrink-0 items-center gap-2.5 text-sm font-bold text-brand hover:underline"
          >
            <BookOpen className="h-4 w-4" />
            Explore all papers
          </Link>

          <form onSubmit={handleSearch} className="flex w-full max-w-xl items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by title, keyword or author"
                className="w-full rounded-full border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0F172A] placeholder-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
              />
            </div>
            <button type="submit" className="btn-primary shrink-0 px-6 py-2.5 text-sm">
              Search
            </button>
          </form>

          <Link
            to="/current-issue"
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-brand hover:underline"
          >
            <Library className="h-4 w-4" />
            All issues
          </Link>
        </section>

        {/* 3-Column Color Block Strip */}
        <section className="grid border-t border-[#0F172A] md:grid-cols-3">
          <Link
            to="/authors/fees"
            className="group flex min-h-[210px] flex-col justify-between border-b border-[#0F172A] bg-brand p-7 text-white md:border-b-0 md:border-r sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-blue-100">
                01 / FOR AUTHORS
              </span>
              <FileCheck className="h-5 w-5 text-blue-100" />
            </div>
            <div className="text-3xl font-extrabold tracking-tight">Publication fees</div>
            <div className="flex items-center justify-between border-t border-white/25 pt-4 text-xs font-medium text-blue-50">
              <span>After acceptance</span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/authors/downloads"
            className="group flex min-h-[210px] flex-col justify-between border-b border-[#0F172A] bg-brand-sky p-7 text-brand md:border-b-0 md:border-r sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand/90">
                02 / DOWNLOADS
              </span>
              <Download className="h-5 w-5 text-brand" />
            </div>
            <div className="text-3xl font-extrabold tracking-tight">Paper template</div>
            <div className="flex items-center justify-between border-t border-brand/25 pt-4 text-xs font-medium text-brand/90">
              <span>Download Word file</span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>

          <Link
            to="/track"
            className="group flex min-h-[210px] flex-col justify-between bg-brand-sand p-7 text-[#0F172A] sm:p-8"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-800">
                03 / PUBLICATION
              </span>
              <GraduationCap className="h-5 w-5 text-[#0F172A]" />
            </div>
            <div className="text-3xl font-extrabold tracking-tight">Certificates</div>
            <div className="flex items-center justify-between border-t border-[#0F172A]/20 pt-4 text-xs font-medium text-slate-800">
              <span>Find your certificate</span>
              <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </Link>
        </section>

        {/* Current Issue + Publication Process */}
        <section className="grid gap-10 border-t border-[#0F172A] bg-white px-6 py-12 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-6">
              <div>
                <h2 className="text-4xl font-extrabold tracking-tight text-[#0F172A]">
                  Current issue
                </h2>
                <p className="mt-1.5 text-sm text-slate-500">
                  {monthYear} &nbsp;/&nbsp; {volIssue}
                </p>
              </div>
              <div className="hidden items-center sm:flex">
                <div className="-mr-4 -rotate-6 shadow-md">
                  <JournalCover theme="earth" title="Earth & Climate" className="h-24 w-20 rounded-md" />
                </div>
                <div className="rotate-6 shadow-lg">
                  <JournalCover theme="computing" title="Computing Frontiers" className="h-28 w-22 rounded-md" />
                </div>
              </div>
            </div>

            {loading ? (
              <div className="space-y-4 py-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />
                ))}
              </div>
            ) : articles.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500">
                No published articles yet.
              </div>
            ) : (
              <div>
                {articles.map((article) => (
                  <ArticleRow key={article._id} article={article} />
                ))}
              </div>
            )}

            <div className="mt-6">
              <Link to="/current-issue" className="btn-outline px-5 py-2 text-xs">
                <BookOpen className="h-3.5 w-3.5" /> View full issue
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A]">
              Publication process
            </h2>
            <div className="mt-6 divide-y divide-slate-200">
              {PROCESS_STEPS.map(({ num, title, desc, bg, to }) => (
                <Link
                  key={num}
                  to={to}
                  className="group flex items-start gap-4 rounded-xl px-2 py-5 transition hover:bg-slate-50"
                >
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-brand ${bg}`}
                  >
                    {num}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#0F172A] group-hover:text-brand">
                      {title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{desc}</p>
                  </div>
                  <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand" />
                </Link>
              ))}
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
