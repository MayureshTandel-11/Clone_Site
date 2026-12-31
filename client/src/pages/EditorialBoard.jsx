import { Link } from 'react-router-dom';
import { ChevronRight, Users, UserPlus, BookOpen, Lock, Mail } from 'lucide-react';
import { BOARD_MEMBERS } from '../lib/infoPages';

const EDITORIAL_SIDEBAR = [
  { label: 'Join as a reviewer', to: '/guidelines', icon: UserPlus },
  { label: 'Reviewer roles & benefits', to: '/info/peer-review', icon: BookOpen },
  { label: 'Log in to RMS', to: '/admin/login', icon: Lock },
];

export default function EditorialBoard() {
  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="font-bold text-brand hover:underline">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span>Editorial</span>
        </nav>

        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              Editorial board members
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Meet the team responsible for screening submissions, commissioning reviews and making
              editorial decisions.
            </p>

            {/* Warm Sand Notice Banner */}
            <div className="mt-7 flex items-center gap-3 rounded-xl bg-brand-sandLight px-5 py-3.5 text-sm text-slate-700">
              <Users className="h-4 w-4 shrink-0 text-[#0F172A]" />
              <span>
                These profiles illustrate the board structure. Appointments have not been confirmed.
              </span>
            </div>

            {/* Members List */}
            <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
              {BOARD_MEMBERS.map((member) => (
                <div key={member.name} className="flex items-start gap-4 py-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-skyLight text-xs font-extrabold text-brand">
                    {member.initials}
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-[#0F172A]">{member.name}</h2>
                    <div className="mt-0.5 text-xs font-bold text-brand">{member.role}</div>
                    <p className="mt-2 text-sm text-slate-600">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/guidelines"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-brand hover:underline"
            >
              <Mail className="h-4 w-4" /> Contact the editorial office
            </Link>
          </div>

          {/* Warm Sand Editorial Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-brand-sandLight p-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                EDITORIAL
              </div>
              <div className="mt-4 divide-y divide-[#0F172A]/10">
                {EDITORIAL_SIDEBAR.map(({ label, to, icon: Icon }) => (
                  <Link
                    key={label}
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
