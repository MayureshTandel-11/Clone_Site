import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { NIJMR_PAGES, NIJMR_SIDEBAR } from '../lib/infoPages';

export default function InfoPage() {
  const { slug } = useParams();
  const page = NIJMR_PAGES[slug];

  if (!page) {
    return <Navigate to="/info/about" replace />;
  }

  const sidebarItems = NIJMR_SIDEBAR.filter((item) => item.slug !== slug);

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="font-bold text-brand hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span>{page.group}</span>
        </nav>

        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-3 text-base text-slate-600">{page.subtitle}</p>

            <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
              {page.sections.map((section) => (
                <section key={section.heading} className="py-8">
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                    {section.heading}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                    {section.body}
                  </p>
                  {section.linkLabel && section.linkTo && (
                    <Link
                      to={section.linkTo}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      {section.linkLabel}
                    </Link>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* Right Ice-Blue NIJMR Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-brand-skyLight p-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                NIJMR
              </div>
              <div className="mt-4 divide-y divide-slate-200/80">
                {sidebarItems.map(({ slug: itemSlug, label, to, icon: Icon }) => (
                  <Link
                    key={itemSlug}
                    to={to}
                    className="group flex items-center justify-between gap-3 py-3.5 text-sm font-bold text-[#0F172A] transition hover:text-brand"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Icon className="h-4 w-4 shrink-0 text-brand" />
                      <span>{label}</span>
                    </span>
                    <ChevronRight className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand" />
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
