import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Library } from 'lucide-react';
import api from '../lib/api';
import ArticleRow from '../components/ArticleRow';

export default function CurrentIssue() {
  const [issue, setIssue] = useState(null);
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/issues'), api.get('/articles')])
      .then(([issuesRes, articlesRes]) => {
        const curr = issuesRes.data.currentIssue;
        setIssue(curr);
        const all = articlesRes.data.articles || [];
        const matched = curr
          ? all.filter((a) => a.volume === curr.volume && a.issue === curr.issueNumber)
          : all;
        setArticles(matched.length > 0 ? matched : all);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const filtered = articles.filter((a) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      a.title?.toLowerCase().includes(q) ||
      (a.authors || []).some((au) => au.name.toLowerCase().includes(q)) ||
      (a.keywords || []).some((k) => k.toLowerCase().includes(q))
    );
  });

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12">
        <Link to="/archives" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline">
          <ArrowLeft className="h-4 w-4" /> All issues
        </Link>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              {issue?.monthYear || 'December 2026'}
            </h1>
            <p className="mt-2 text-sm font-semibold text-slate-600">
              {issue ? `Vol. ${issue.volume} · Issue ${issue.issueNumber}` : 'Vol. 8 · Issue 12'}
            </p>
          </div>

          <Link to="/journals" className="inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline">
            <Library className="h-4 w-4" /> Browse journals
          </Link>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, keyword or author"
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-[#0F172A] placeholder-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
            />
          </div>
          <button type="button" className="btn-primary px-7 py-3">
            Search
          </button>
        </div>

        <div className="mt-6 border-t border-slate-200">
          {loading ? (
            <div className="space-y-4 py-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-500">
              No articles match your search in this issue.
            </div>
          ) : (
            filtered.map((article) => <ArticleRow key={article._id} article={article} />)
          )}
        </div>
      </div>
    </div>
  );
}
