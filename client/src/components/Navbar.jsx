import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  User,
  Bookmark,
  Mail,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  Globe,
  BookOpen,
  ShieldCheck,
  Library,
  FlaskConical,
  Star,
  BookPlus,
  FileEdit,
  ScanEye,
  Newspaper,
  Users,
  UserPlus,
  Award,
  Lock,
  Upload,
  FileText,
  Download,
  FileCheck,
  Receipt,
  Building2,
  CreditCard,
  Clock,
  HelpCircle,
  LayoutGrid,
  Menu,
  X,
} from 'lucide-react';
import { getSavedPaperIds } from '../lib/journals';

const DROPDOWNS = {
  nijmr: [
    { label: 'About NIJMR', to: '/info/about', icon: BookOpen },
    { label: 'UGC CARE approval', to: '/info/ugc', icon: ShieldCheck },
    { label: 'Approvals, licences & indexing', to: '/info/indexing', icon: Library },
    { label: 'Research areas', to: '/info/areas', icon: FlaskConical },
    { label: 'Best research paper award', to: '/info/award', icon: Star },
    { label: 'How to start a new journal', to: '/info/start-journal', icon: BookPlus },
    { label: 'Publish a book, dissertation or thesis', to: '/info/books', icon: FileEdit },
    { label: 'Transparent peer review', to: '/info/peer-review', icon: ScanEye },
    { label: 'Blogs', to: '/info/blogs', icon: Newspaper },
  ],
  editorial: [
    { label: 'Editorial board members', to: '/editorial/board', icon: Users },
    { label: 'Join as a reviewer', to: '/guidelines', icon: UserPlus },
    { label: 'Reviewer roles & benefits', to: '/info/peer-review', icon: Award },
    { label: 'Log in to RMS', to: '/editorial/rms', icon: Lock },
  ],
  contact: [
    { label: 'Contact us', to: '/guidelines', icon: Mail },
    { label: 'FAQ', to: '/guidelines', icon: HelpCircle },
    { label: 'Site map', to: '/journals', icon: LayoutGrid },
  ],
};

export default function Navbar() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedCount, setSavedCount] = useState(() => getSavedPaperIds().length);
  const navRef = useRef(null);

  useEffect(() => {
    const sync = () => setSavedCount(getSavedPaperIds().length);
    window.addEventListener('nijmr-saved-updated', sync);
    return () => window.removeEventListener('nijmr-saved-updated', sync);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (key) => setOpenMenu((prev) => (prev === key ? null : key));

  return (
    <header ref={navRef} className="sticky top-0 z-50 bg-white">
      {/* Top Utility Bar */}
      <div className="bg-brand-dark text-[12px] text-white">
        <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-medium text-slate-100">
            <Globe className="h-3.5 w-3.5 text-slate-300" />
            <span className="hidden sm:inline">Peer reviewed</span>
            <span className="hidden text-slate-400 sm:inline">/</span>
            <span className="hidden md:inline">Multidisciplinary</span>
            <span className="hidden text-slate-400 md:inline">/</span>
            <span>Open access</span>
            <span className="text-slate-400">/</span>
            <span>Monthly</span>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <Link to="/submit" className="hidden items-center gap-1.5 font-semibold hover:text-brand-sky sm:inline-flex">
              <Bell className="h-3.5 w-3.5" /> Call for papers
            </Link>
            <Link to="/track" className="inline-flex items-center gap-1.5 font-semibold hover:text-brand-sky">
              <Search className="h-3.5 w-3.5" /> Track paper
            </Link>
            <Link to="/admin/login" className="hidden items-center gap-1.5 font-semibold hover:text-brand-sky md:inline-flex">
              <User className="h-3.5 w-3.5" /> My papers
            </Link>
            <button
              type="button"
              onClick={() => navigate('/archives?saved=1')}
              className="hidden items-center gap-1.5 font-semibold hover:text-brand-sky sm:inline-flex"
            >
              <Bookmark className="h-3.5 w-3.5" /> Saved papers{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
            <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
            <Link to="/guidelines" aria-label="Contact" className="hidden text-slate-200 hover:text-white sm:inline-flex">
              <Mail className="h-3.5 w-3.5" />
            </Link>
            <Link to="/archives" aria-label="Search papers" className="text-slate-200 hover:text-white">
              <Search className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="relative mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <div className="flex items-center gap-2 text-brand">
              <svg viewBox="0 0 36 28" className="h-7 w-8" fill="none">
                <path d="M2 5L14 10V25L2 20V5Z" fill="#1E3A8A" />
                <path d="M34 5L22 10V25L34 20V5Z" fill="#1E3A8A" />
                <path d="M16 4H20V25H16V4Z" fill="#8AB8FF" />
              </svg>
              <span className="text-2xl font-extrabold tracking-tight text-brand">NIJMR</span>
            </div>
            <span className="hidden h-8 w-px bg-slate-200 xl:inline-block" />
            <div className="hidden text-[11px] leading-[1.2] text-slate-600 xl:block">
              Nexoresha International<br />Journal of Multidisciplinary<br />Research
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2 text-[13.5px] font-semibold transition ${
                  isActive ? 'border-b-2 border-brand text-brand' : 'text-[#0F172A] hover:text-brand'
                }`
              }
            >
              Home
            </NavLink>

            {/* NIJMR Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu('nijmr')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                  openMenu === 'nijmr'
                    ? 'border border-brand/60 bg-brand-skyLight text-brand'
                    : 'text-[#0F172A] hover:text-brand'
                }`}
              >
                NIJMR {openMenu === 'nijmr' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {openMenu === 'nijmr' && (
                <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-2xl bg-brand-dark p-3 text-white shadow-dropdown">
                  {DROPDOWNS.nijmr.map(({ label, to, icon: Icon }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-100 transition hover:bg-white/10"
                    >
                      <Icon className="h-4 w-4 text-slate-300" />
                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Editorial Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu('editorial')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                  openMenu === 'editorial'
                    ? 'border border-brand/60 bg-brand-skyLight text-brand'
                    : 'text-[#0F172A] hover:text-brand'
                }`}
              >
                Editorial {openMenu === 'editorial' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {openMenu === 'editorial' && (
                <div className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl bg-brand-dark p-3 text-white shadow-dropdown">
                  {DROPDOWNS.editorial.map(({ label, to, icon: Icon }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-100 transition hover:bg-white/10"
                    >
                      <Icon className="h-4 w-4 text-slate-300" />
                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* For Authors Mega Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu('authors')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                  openMenu === 'authors'
                    ? 'border border-brand/60 bg-brand-skyLight text-brand'
                    : 'text-[#0F172A] hover:text-brand'
                }`}
              >
                For Authors {openMenu === 'authors' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {openMenu === 'authors' && (
                <div className="absolute -left-48 top-full z-50 mt-2 grid w-[620px] grid-cols-2 gap-6 rounded-2xl bg-brand-dark p-6 text-white shadow-dropdown">
                  <div>
                    <div className="mb-3 px-2 text-[11px] font-bold uppercase tracking-widest text-slate-300">
                      Manuscript
                    </div>
                    {[
                      { label: 'Submit paper online', to: '/submit', icon: Upload },
                      { label: 'Publication guidelines', to: '/authors/guide', icon: BookOpen },
                      { label: 'Download forms & templates', to: '/authors/downloads', icon: Download },
                      { label: 'Track your paper status', to: '/track', icon: Search },
                      { label: 'Journal policies', to: '/authors/policies', icon: ShieldCheck },
                      { label: 'Digital object identifier (DOI)', to: '/authors/doi', icon: FileText },
                    ].map(({ label, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[13px] font-medium text-slate-100 hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-slate-300" />
                        {label}
                      </Link>
                    ))}
                  </div>
                  <div>
                    <div className="mb-3 px-2 text-[11px] font-bold uppercase tracking-widest text-slate-300">
                      Fees & Services
                    </div>
                    {[
                      { label: 'Publication charges', to: '/authors/fees', icon: FileCheck },
                      { label: 'Charges for Indian authors', to: '/authors/charges-india', icon: Building2 },
                      { label: 'Payment for international authors', to: '/authors/charges-international', icon: Globe },
                      { label: 'Pay fees online', to: '/authors/pay', icon: CreditCard },
                      { label: 'Print copies & DOI charges', to: '/authors/doi', icon: Receipt },
                      { label: 'Fast publication', to: '/submit', icon: Clock },
                    ].map(({ label, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        onClick={() => setOpenMenu(null)}
                        className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[13px] font-medium text-slate-100 hover:bg-white/10"
                      >
                        <Icon className="h-4 w-4 text-slate-300" />
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/archives"
              className={({ isActive }) =>
                `px-3 py-2 text-[13.5px] font-semibold transition ${
                  isActive ? 'border-b-2 border-brand text-brand' : 'text-[#0F172A] hover:text-brand'
                }`
              }
            >
              Explore Papers
            </NavLink>

            <NavLink
              to="/current-issue"
              className={({ isActive }) =>
                `px-3 py-2 text-[13.5px] font-semibold transition ${
                  isActive ? 'border-b-2 border-brand text-brand' : 'text-[#0F172A] hover:text-brand'
                }`
              }
            >
              Current Issue
            </NavLink>

            <NavLink
              to="/journals"
              className={({ isActive }) =>
                `px-3 py-2 text-[13.5px] font-semibold transition ${
                  isActive ? 'border-b-2 border-brand text-brand' : 'text-[#0F172A] hover:text-brand'
                }`
              }
            >
              Journals
            </NavLink>

            {/* Contact Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => toggleMenu('contact')}
                className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-[13.5px] font-semibold transition ${
                  openMenu === 'contact'
                    ? 'border border-brand/60 bg-brand-skyLight text-brand'
                    : 'text-[#0F172A] hover:text-brand'
                }`}
              >
                Contact {openMenu === 'contact' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
              </button>
              {openMenu === 'contact' && (
                <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl bg-brand-dark p-3 text-white shadow-dropdown">
                  {DROPDOWNS.contact.map(({ label, to, icon: Icon }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-100 hover:bg-white/10"
                    >
                      <Icon className="h-4 w-4 text-slate-300" />
                      <span>{label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/submit" className="btn-primary hidden px-5 py-2.5 text-[13.5px] sm:inline-flex">
              Submit Paper <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg p-2 text-[#0F172A] hover:bg-slate-100 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5 text-sm font-semibold">
            <Link to="/" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Home</Link>
            <Link to="/archives" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Explore Papers</Link>
            <Link to="/current-issue" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Current Issue</Link>
            <Link to="/journals" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Journals</Link>
            <Link to="/guidelines" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Author Guide & Fees</Link>
            <Link to="/track" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Track Paper</Link>
            <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="rounded-lg px-3 py-2 hover:bg-slate-50">Editorial Admin</Link>
            <Link to="/submit" onClick={() => setMobileOpen(false)} className="btn-primary mt-2">
              Submit Paper <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
