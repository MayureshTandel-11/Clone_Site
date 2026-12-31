import { Link } from 'react-router-dom';
import { Eye, Download, ArrowUpRight, Users } from 'lucide-react';

export default function ArticleCard({ article }) {
  const authorNames = (article.authors || []).map((a) => a.name).join(', ');
  return (
    <article className="card group flex h-full flex-col justify-between p-6 transition hover:-translate-y-0.5 hover:shadow-elevated">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-gold">
            {article.category}
          </span>
          <span className="text-xs font-medium text-slate-500">
            {article.paperId}
          </span>
        </div>

        <Link to={`/article/${article.paperId}`}>
          <h3 className="mt-3.5 font-serif text-lg font-bold leading-snug text-navy transition group-hover:text-gold">
            {article.title}
          </h3>
        </Link>

        <div className="mt-2.5 flex items-start gap-1.5 text-xs text-slate-600">
          <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>{authorNames}</span>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">
          {article.abstract}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3.5 text-xs text-slate-500">
          {article.volume && article.issue && (
            <span className="font-medium text-navy">
              Vol. {article.volume}, Issue {article.issue}
            </span>
          )}
          <span className="inline-flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" /> {article.views || 0}
          </span>
          <span className="inline-flex items-center gap-1">
            <Download className="h-3.5 w-3.5" /> {article.downloads || 0}
          </span>
        </div>

        <Link
          to={`/article/${article.paperId}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:text-gold-light"
        >
          Read <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}
