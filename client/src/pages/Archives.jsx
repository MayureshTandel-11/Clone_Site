import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, RotateCcw, Bookmark, BookOpen } from 'lucide-react';
import api from '../lib/api';
import ArticleRow from '../components/ArticleRow';
import { JOURNALS, getJournalMeta, getSavedPaperIds } from '../lib/journals';

const AREAS = [
  'Computer Science',
  'Engineering',
  'Life Sciences',
  'Social Sciences',
  'Management',
];

const PAGE_SIZE = 6;

export default function Archives() {
  const [searchParams] = useSearchParams();
  const [allArticles, setAllArticles] = useState([]);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [selectedAreas, setSelectedAreas] = useState(() => {
    const area = searchParams.get('category');
    return area ? [area] : [];
  });
  const [selectedJournal, setSelectedJournal] = useState(searchParams.get('journal') || 'all');
  const [selectedYears, setSelectedYears] = useState([]);
  const [onlySaved, setOnlySaved] = useState(searchParams.get('saved') === '1');
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(() => getSavedPaperIds());

  useEffect(() => {
    const sync = () => setSavedIds(getSavedPaperIds());
    window.addEventListener('nijmr-saved-updated', sync);
    return () => window.removeEventListener('nijmr-saved-updated', sync);
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .get('/articles')
      .then((res) => setAllArticles(res.data.articles || []))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const yearOptions = useMemo(() => {
    const counts = {};
    allArticles.forEach((a) => {
      const y = String(new Date(a.createdAt || Date.now()).getFullYear());
      counts[y] = (counts[y] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => Number(b[0]) - Number(a[0]));
  }, [allArticles]);

  const areaCounts = useMemo(() => {
    const counts = {};
    AREAS.forEach((area) => {
      counts[area] = allArticles.filter((a) => a.category === area).length;
    });
    return counts;
  }, [allArticles]);

  const filtered = useMemo(() => {
    let list = [...allArticles];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (a) =>
          a.title?.toLowerCase().includes(q) ||
          a.abstract?.toLowerCase().includes(q) ||
          a.paperId?.toLowerCase().includes(q) ||
          (a.keywords || []).some((k) => k.toLowerCase().includes(q)) ||
          (a.authors || []).some((au) => au.name.toLowerCase().includes(q))
      );
    }
    if (selectedAreas.length > 0) {
      list = list.filter((a) => selectedAreas.includes(a.category));
    }
    if (selectedJournal !== 'all') {
      list = list.filter((a) => getJournalMeta(a.category).journal === selectedJournal);
    }
    if (selectedYears.length > 0) {
      list = list.filter((a) =>
        selectedYears.includes(String(new Date(a.createdAt || Date.now()).getFullYear()))
      );
    }
    if (onlySaved) {
      list = list.filter((a) => savedIds.includes(a.paperId));
    }

    if (sortBy === 'views') {
      list.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else if (sortBy === 'oldest') {
      list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  }, [allArticles, search, selectedAreas, selectedJournal, selectedYears, onlySaved, savedIds, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const toggleArea = (area) => {
    setPage(1);
    setSelectedAreas((prev) =>
      prev.includes(area) ? prev.filter((x) => x !== area) : [...prev, area]
    );
  };

  const toggleYear = (yr) => {
    setPage(1);
    setSelectedYears((prev) =>
      prev.includes(yr) ? prev.filter((x) => x !== yr) : [...prev, yr]
    );
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedAreas([]);
    setSelectedJournal('all');
    setSelectedYears([]);
    setOnlySaved(false);
    setPage(1);
  };

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box">
        {/* Soft Ice Blue Banner Header */}
        <section className="relative flex flex-col justify-between gap-6 overflow-hidden border-b border-[#0F172A] bg-brand-skyLight px-6 py-10 sm:px-12 md:flex-row md:items-center">
          <div className="z-10 max-w-2xl flex-1">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Explore papers
            </h1>
            <div className="mt-6 flex max-w-xl items-center gap-2.5">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by title, author, keyword or DOI"
                  className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-sm text-[#0F172A] placeholder-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                />
              </div>
              <button type="button" onClick={() => setPage(1)} className="btn-primary px-6 py-3">
                Search
              </button>
            </div>
          </div>

          {/* Open book illustration matching reference */}
          <svg
            viewBox="0 0 260 150"
            className="hidden h-36 w-64 shrink-0 md:block"
            fill="none"
          >
            <circle cx="135" cy="82" r="56" fill="#9BC3FF" opacity="0.65" />
            <circle cx="206" cy="40" r="18" fill="#F6D59B" />
            <path d="M40 94 L126 118 L126 50 L62 28 Z" fill="#FFFFFF" stroke="#0F2256" strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M214 94 L128 118 L128 50 L192 28 Z" fill="#FFFFFF" stroke="#0F2256" strokeWidth="2.5" strokeLinejoin="round" />
            {[0, 1, 2, 3].map((i) => (
              <line key={`l-${i}`} x1={62 + i * 10} y1={42 + i * 4} x2={116} y2={62 + i * 10} stroke="#1E3A8A" strokeWidth="1.2" opacity="0.55" />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <line key={`r-${i}`} x1={192 - i * 10} y1={42 + i * 4} x2={138} y2={62 + i * 10} stroke="#1E3A8A" strokeWidth="1.2" opacity="0.55" />
            ))}
          </svg>
        </section>

        {/* Body Grid */}
        <div className="grid bg-white lg:grid-cols-12">
          {/* Sidebar Filters */}
          <aside className="border-b border-slate-200 px-6 py-8 lg:col-span-3 lg:border-b-0 lg:border-r sm:px-8">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-base font-extrabold text-[#0F172A]">
                <SlidersHorizontal className="h-4 w-4 text-brand" /> Filters
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#0F172A]">Research area</h3>
              <div className="mt-3 space-y-2.5">
                {AREAS.map((area) => (
                  <label key={area} className="flex cursor-pointer items-center justify-between text-sm text-slate-700">
                    <span className="inline-flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={selectedAreas.includes(area)}
                        onChange={() => toggleArea(area)}
                        className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
                      />
                      {area}
                    </span>
                    <span className="text-xs text-slate-400">{areaCounts[area] || 0}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#0F172A]">Journal</h3>
              <select
                value={selectedJournal}
                onChange={(e) => {
                  setSelectedJournal(e.target.value);
                  setPage(1);
                }}
                className="input-field mt-2.5"
              >
                <option value="all">All journals</option>
                {JOURNALS.map((j) => (
                  <option key={j.id} value={j.name}>
                    {j.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-7">
              <h3 className="text-sm font-bold text-[#0F172A]">Publication year</h3>
              <div className="mt-3 space-y-2.5">
                {yearOptions.map(([yr, count]) => (
                  <label key={yr} className="flex cursor-pointer items-center justify-between text-sm text-slate-700">
                    <span className="inline-flex items-center gap-2.5">
                      <input
                        type="checkbox"
                        checked={selectedYears.includes(yr)}
                        onChange={() => toggleYear(yr)}
                        className="h-4 w-4 rounded border-slate-300 text-brand focus:ring-brand"
                      />
                      {yr}
                    </span>
                    <span className="text-xs text-slate-400">{count}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Main List */}
          <div className="px-6 py-8 lg:col-span-9 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                {filtered.length} {filtered.length === 1 ? 'paper' : 'papers'}
              </h2>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setOnlySaved((v) => !v);
                    setPage(1);
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    onlySaved ? 'bg-brand text-white' : 'text-brand hover:bg-brand-skyLight'
                  }`}
                >
                  <Bookmark className={`h-3.5 w-3.5 ${onlySaved ? 'fill-white' : ''}`} />
                  Saved papers
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] focus:border-brand focus:outline-none"
                >
                  <option value="newest">Newest first</option>
                  <option value="views">Most viewed</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="space-y-4 py-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-28 animate-pulse rounded-xl bg-slate-100" />
                ))}
              </div>
            ) : paginated.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-lg font-bold text-[#0F172A]">No matching papers found</p>
                <p className="mt-1 text-sm text-slate-500">Try adjusting your search or clearing filters.</p>
                <button type="button" onClick={resetFilters} className="btn-outline mt-5">
                  Reset Filters
                </button>
              </div>
            ) : (
              <div>
                {paginated.map((article) => (
                  <ArticleRow key={article._id} article={article} />
                ))}
              </div>
            )}

            {/* Pagination & Current Issue CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
              <Link to="/current-issue" className="btn-outline px-5 py-2 text-xs">
                <BookOpen className="h-3.5 w-3.5" /> View current issue
              </Link>

              <div className="flex items-center gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Page {page} of {totalPages}
                </span>
                {page > 1 && (
                  <button
                    type="button"
                    onClick={() => setPage((p) => p - 1)}
                    className="btn-outline px-4 py-2 text-xs"
                  >
                    Previous
                  </button>
                )}
                {page < totalPages && (
                  <button
                    type="button"
                    onClick={() => setPage((p) => p + 1)}
                    className="btn-primary px-6 py-2 text-xs"
                  >
                    Next
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
