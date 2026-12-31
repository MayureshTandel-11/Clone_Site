import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { JOURNALS } from '../lib/journals';
import JournalCover from '../components/JournalCover';

export default function Journals() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-12 sm:px-12">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
            Browse journals
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Explore each journal’s scope and latest research.
          </p>
        </div>

        {/* Featured NIJMR Ice Blue Banner */}
        <div className="mt-8 flex flex-col justify-between gap-6 rounded-2xl bg-brand-skyLight p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand">
              <BookOpen className="h-4 w-4" /> NIJMR
            </div>
            <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
              Nexoresha International Journal of Multidisciplinary Research
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Multidisciplinary &nbsp;/&nbsp; Open access &nbsp;/&nbsp; Monthly
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start gap-3 sm:items-center">
            <Link to="/submit" className="btn-primary px-6 py-3">
              Submit to NIJMR <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link to="/info/about" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline">
              <BookOpen className="h-4 w-4" /> About NIJMR
            </Link>
          </div>
        </div>

        {/* 2x2 Journal Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {JOURNALS.map((journal) => (
            <div
              key={journal.id}
              className="flex items-start gap-6 rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand/40 hover:shadow-elevated"
            >
              <JournalCover
                theme={journal.theme}
                title={journal.name}
                className="h-36 w-28 shrink-0 rounded-lg sm:h-40 sm:w-32"
              />
              <div className="flex h-full min-h-[144px] flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                    {journal.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{journal.area}</p>
                </div>
                <Link
                  to={`/archives?journal=${encodeURIComponent(journal.name)}`}
                  className="text-sm font-bold text-brand hover:underline"
                >
                  Explore papers
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
