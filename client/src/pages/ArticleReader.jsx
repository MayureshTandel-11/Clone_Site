import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Eye,
  Download,
  FileText,
  Copy,
  Check,
  ShieldCheck,
  Quote,
  Tag,
} from 'lucide-react';
import api, { resolveFileUrl } from '../lib/api';
import { generateCitations } from '../lib/citations';
import StatusBadge from '../components/StatusBadge';

const FORMATS = ['APA', 'IEEE', 'MLA', 'BibTeX'];

export default function ArticleReader() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [format, setFormat] = useState('APA');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get(`/articles/${id}`)
      .then((res) => {
        if (active) setArticle(res.data);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || 'Article not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleDownload = async () => {
    if (!article) return;
    try {
      const res = await api.post(`/articles/${article.paperId}/download`);
      setArticle((prev) => (prev ? { ...prev, downloads: res.data.downloads } : prev));
      const url = resolveFileUrl(res.data.pdfUrl || article.publishedPdfUrl || article.manuscriptUrl);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      const url = resolveFileUrl(article.publishedPdfUrl || article.manuscriptUrl);
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  const handleCopy = async (text) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="card h-96 animate-pulse bg-slate-100" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="card p-10">
          <h1 className="font-serif text-2xl font-bold text-navy">Article Not Found</h1>
          <p className="mt-2 text-sm text-slate-600">{error || 'The requested paper could not be loaded.'}</p>
          <Link to="/archives" className="btn-primary mt-6">
            Return to Archives
          </Link>
        </div>
      </div>
    );
  }

  const citations = generateCitations(article);
  const pdfUrl = resolveFileUrl(article.publishedPdfUrl || article.manuscriptUrl);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/archives"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Archives
      </Link>

      <article className="card mt-6 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-md bg-amber-50 px-2.5 py-1 text-xs font-semibold text-gold">
            {article.category}
          </span>
          <StatusBadge status={article.status} />
          <span className="text-xs font-semibold text-slate-500">{article.paperId}</span>
          {article.volume && article.issue && (
            <span className="text-xs font-medium text-slate-500">
              • Volume {article.volume}, Issue {article.issue}
            </span>
          )}
        </div>

        <h1 className="mt-4 font-serif text-2xl font-bold leading-tight text-navy sm:text-3xl">
          {article.title}
        </h1>

        {/* Authors */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {(article.authors || []).map((author, idx) => (
            <div key={idx} className="rounded-lg border border-slate-200 bg-ivory p-3.5">
              <div className="font-semibold text-navy">{author.name}</div>
              <div className="mt-0.5 text-xs text-slate-600">{author.affiliation}</div>
              <div className="mt-0.5 text-xs text-slate-500">{author.email}</div>
            </div>
          ))}
        </div>

        {/* Metrics & Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-slate-200 py-4">
          <div className="flex items-center gap-5 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-slate-400" />
              <strong className="text-navy">{article.views || 0}</strong> Views
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Download className="h-4 w-4 text-slate-400" />
              <strong className="text-navy">{article.downloads || 0}</strong> Downloads
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {pdfUrl && (
              <button type="button" onClick={handleDownload} className="btn-gold py-2">
                <Download className="h-4 w-4" /> Download Full PDF
              </button>
            )}
            {['Accepted', 'Published'].includes(article.status) && (
              <Link to={`/verify/${article.paperId}`} className="btn-outline py-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" /> Verify Certificate
              </Link>
            )}
          </div>
        </div>

        {/* Abstract */}
        <section className="mt-7">
          <h2 className="font-serif text-lg font-bold text-navy">Abstract</h2>
          <p className="mt-3 text-base leading-relaxed text-slate-700">{article.abstract}</p>
        </section>

        {/* Keywords */}
        {article.keywords && article.keywords.length > 0 && (
          <section className="mt-6">
            <h3 className="flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-slate-500">
              <Tag className="h-3.5 w-3.5" /> Keywords
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {article.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                >
                  {kw}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Citation Generator */}
        <section className="mt-8 rounded-xl border border-slate-200 bg-ivory p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="flex items-center gap-2 font-serif text-base font-bold text-navy">
              <Quote className="h-4 w-4 text-gold" /> Cite This Article
            </h3>
            <div className="flex gap-1.5">
              {FORMATS.map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => {
                    setFormat(fmt);
                    setCopied(false);
                  }}
                  className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                    format === fmt
                      ? 'bg-navy text-white'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-4 font-mono text-xs leading-relaxed text-slate-800">
            {citations[format]}
          </pre>

          <button
            type="button"
            onClick={() => handleCopy(citations[format])}
            className="btn-outline mt-3 py-1.5 text-xs"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied to Clipboard' : `Copy ${format} Citation`}
          </button>
        </section>

        {/* Embedded PDF Preview */}
        {pdfUrl && pdfUrl.toLowerCase().endsWith('.pdf') && (
          <section className="mt-8">
            <h3 className="flex items-center gap-2 font-serif text-base font-bold text-navy">
              <FileText className="h-4 w-4 text-gold" /> PDF Preview
            </h3>
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <iframe title={article.title} src={pdfUrl} className="h-[460px] w-full" />
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
