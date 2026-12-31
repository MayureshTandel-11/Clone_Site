import { Link } from 'react-router-dom';
import { LayoutGrid } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1380px] px-4 pb-8 pt-6 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-8 sm:px-10">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-6 md:flex-row md:items-center">
          <Link to="/" className="flex items-center gap-2 text-brand">
            <svg viewBox="0 0 36 28" className="h-6 w-7" fill="none">
              <path d="M2 5L14 10V25L2 20V5Z" fill="#1E3A8A" />
              <path d="M34 5L22 10V25L34 20V5Z" fill="#1E3A8A" />
              <path d="M16 4H20V25H16V4Z" fill="#8AB8FF" />
            </svg>
            <span className="text-xl font-extrabold tracking-tight text-brand">NIJMR</span>
          </Link>

          <nav className="flex flex-wrap items-center gap-6 text-[13px] font-bold text-[#0F172A]">
            <Link to="/journals" className="hover:text-brand">Journals</Link>
            <Link to="/authors/guide" className="hover:text-brand">Author guide</Link>
            <Link to="/track" className="hover:text-brand">Track paper</Link>
            <Link to="/authors/fees" className="hover:text-brand">Publication fees</Link>
            <Link to="/archives" className="hover:text-brand">My papers</Link>
            <Link to="/guidelines" className="hover:text-brand">Help &amp; FAQ</Link>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>NIJMR / Research journals</div>
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 font-bold text-brand hover:underline"
          >
            <LayoutGrid className="h-3.5 w-3.5" /> Editorial admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
