import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookOpen, Eye } from 'lucide-react';
import JournalCover from './JournalCover';
import { getJournalMeta, getSavedPaperIds, toggleSavedPaperId } from '../lib/journals';

export default function ArticleRow({ article }) {
  const meta = getJournalMeta(article.category);
  const [saved, setSaved] = useState(() => getSavedPaperIds().includes(article.paperId));

  useEffect(() => {
    const sync = () => setSaved(getSavedPaperIds().includes(article.paperId));
    window.addEventListener('nijmr-saved-updated', sync);
    return () => window.removeEventListener('nijmr-saved-updated', sync);
  }, [article.paperId]);

  const dateLabel = new Date(article.createdAt || Date.now()).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const authorNames = (article.authors || []).map((a) => a.name).join(', ');

  return (
    <article className="group flex items-start gap-4 border-b border-slate-200 py-5 last:border-b-0 sm:gap-5">
      <Link to={`/article/${article.paperId}`} className="shrink-0">
        <JournalCover theme={meta.theme} className="h-[88px] w-[88px] sm:h-[96px] sm:w-[96px]" />
      </Link>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-bold" style={{ color: meta.color }}>
            {meta.area}
          </span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-500">{dateLabel}</span>
        </div>

        <Link to={`/article/${article.paperId}`}>
          <h3 className="mt-1.5 text-lg font-bold leading-snug text-[#0F172A] transition group-hover:text-brand sm:text-[19px]">
            {article.title}
          </h3>
        </Link>

        <p className="mt-1 text-sm text-slate-600">{authorNames}</p>

        <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" />
            {meta.journal}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            {(article.views || 0).toLocaleString()}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => toggleSavedPaperId(article.paperId)}
        aria-label={saved ? 'Remove from saved papers' : 'Save paper'}
        className={`mt-1 shrink-0 rounded-lg p-1.5 transition ${
          saved ? 'text-brand' : 'text-slate-400 hover:bg-slate-100 hover:text-[#0F172A]'
        }`}
      >
        <Bookmark className={`h-5 w-5 ${saved ? 'fill-brand' : ''}`} />
      </button>
    </article>
  );
}
