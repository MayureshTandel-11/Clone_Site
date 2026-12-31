import { Link, useParams, Navigate } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronRight,
  Upload,
  BookOpen,
  Download,
  Search,
  FileCheck,
  CreditCard,
  GraduationCap,
} from 'lucide-react';

const AUTHOR_SIDEBAR = [
  { slug: 'submit', label: 'Submit paper online', to: '/submit', icon: Upload },
  { slug: 'guide', label: 'Publication guidelines', to: '/authors/guide', icon: BookOpen },
  { slug: 'downloads', label: 'Download forms & templates', to: '/authors/downloads', icon: Download },
  { slug: 'track', label: 'Track your paper status', to: '/track', icon: Search },
  { slug: 'fees', label: 'Publication charges', to: '/authors/fees', icon: FileCheck },
  { slug: 'pay', label: 'Pay fees online', to: '/authors/pay', icon: CreditCard },
  { slug: 'certs', label: 'Certificates', to: '/track', icon: GraduationCap },
];

const PROCESS_STEPS = [
  { num: 1, title: 'Submit your manuscript', desc: 'Choose a journal and upload your paper.', bg: 'bg-[#DCEBFF]', to: '/submit' },
  { num: 2, title: 'Follow peer review', desc: 'Check the decision using your paper ID.', bg: 'bg-[#F3EBD8]', to: '/track' },
  { num: 3, title: 'Complete publication steps', desc: 'After acceptance, pay and send forms.', bg: 'bg-[#DCEBFF]', to: '/authors/fees' },
  { num: 4, title: 'Get your certificate', desc: 'Download your letter and certificate.', bg: 'bg-[#F3EBD8]', to: '/track' },
];

const AUTHOR_PAGES = {
  guide: {
    title: 'Author guide',
    subtitle: 'Prepare your manuscript, author list and files before submitting.',
    useProcessSidebar: true,
    sections: [
      {
        heading: 'Format your paper',
        body: 'Use a Word document with a title, a 150–250 word abstract, four to six keywords, references and numbered figures. Use 12 pt text, double spacing and 1-inch margins.',
        linkLabel: 'Download template',
        linkTo: '/authors/downloads',
      },
      {
        heading: 'Check your author list',
        body: 'Confirm the order of names, affiliations and contact details. The names you enter will appear on the publication certificates.',
        linkLabel: 'Start submission',
        linkTo: '/submit',
      },
      {
        heading: 'Review and publication',
        body: 'Track the paper with your registration ID. If accepted, complete your fee and document checklist. The editor releases the final article.',
        linkLabel: 'View fees',
        linkTo: '/authors/fees',
      },
    ],
  },
  fees: {
    title: 'Publication fees',
    subtitle: 'Illustrative rates for this prototype. No payment will be taken.',
    useProcessSidebar: true,
    sections: [
      {
        heading: 'India · ₹599 per paper',
        body: 'One sample fee covers up to five authors, open access publication and digital certificates.',
        linkLabel: 'Track an accepted paper',
        linkTo: '/track',
      },
      {
        heading: 'International · US$40 per paper',
        body: "The corresponding author's country determines the fee shown at checkout.",
        linkLabel: 'Preview checkout',
        linkTo: '/authors/pay',
      },
      {
        heading: 'When do I pay?',
        body: 'Submission is free. After acceptance, check your registration ID to find the fee and upload the required author forms. Paying does not change an editorial decision.',
        linkLabel: 'Get author forms',
        linkTo: '/authors/downloads',
      },
    ],
  },
  'charges-india': {
    title: 'Charges for Indian authors',
    subtitle: "The domestic example uses the corresponding author's country.",
    sections: [
      {
        heading: '₹599 per accepted paper',
        body: 'This sample amount covers up to five authors and digital publication records. The preview does not charge an application fee or collect money.',
        linkLabel: 'Check publication charges',
        linkTo: '/authors/fees',
      },
      {
        heading: 'When to pay',
        body: 'Wait for an acceptance decision. Enter the paper ID, check the title and select India on the payment screen.',
        linkLabel: 'Find an accepted paper',
        linkTo: '/authors/pay',
      },
      {
        heading: 'After payment',
        body: 'Complete the author undertaking and copyright form. Return to the timeline to check whether the editorial team has received both files.',
        linkLabel: 'Download forms',
        linkTo: '/authors/downloads',
      },
    ],
  },
  'charges-international': {
    title: 'International publication charges',
    subtitle: 'Review the example fee for a corresponding author based outside India.',
    sections: [
      {
        heading: 'US$40 per accepted paper',
        body: 'This is a sample amount for the paper, including up to five authors. No payment information is collected in this preview.',
        linkLabel: 'Compare publication charges',
        linkTo: '/authors/fees',
      },
      {
        heading: 'Check your paper',
        body: 'Enter the registration ID or paper ID from your receipt. Check that the title and author are correct and the region is set to International.',
        linkLabel: 'Find an accepted paper',
        linkTo: '/authors/pay',
      },
      {
        heading: 'Author documents',
        body: 'Download the undertaking and copyright form, then return to the paper timeline to add the signed copies.',
        linkLabel: 'Get author forms',
        linkTo: '/authors/downloads',
      },
    ],
  },
  doi: {
    title: 'Digital object identifier (DOI)',
    subtitle: 'A DOI is a persistent identifier for a research work.',
    sections: [
      {
        heading: 'Finding an identifier',
        body: 'Look for a DOI on the published article or in its citation. Your submission ID is for tracking and is separate from a DOI. A DOI is not guaranteed at submission.',
        linkLabel: 'Find your paper',
        linkTo: '/track',
      },
      {
        heading: 'Citing an article',
        body: 'Use the DOI exactly as displayed on the article. Include the authors, year, paper title and journal. If no identifier is listed, use the article link.',
        linkLabel: 'Browse the current issue',
        linkTo: '/current-issue',
      },
      {
        heading: 'Missing or incorrect details',
        body: 'Send the title, paper ID and published URL to the editor. Explain which citation detail you want checked.',
        linkLabel: 'Ask about a DOI',
        linkTo: '/guidelines',
      },
    ],
  },
  policies: {
    title: 'Journal policies',
    subtitle: 'Ethics, peer review integrity, appeals, and reuse standards.',
    sections: [
      {
        heading: 'Ethics and disclosures',
        body: 'Describe relevant permissions, consent, funding and competing interests. Remove identifying details that readers do not need. Explain any restrictions on sharing data.',
      },
      {
        heading: 'Review and appeals',
        body: 'Reviewers should disclose conflicts and protect confidential material. To appeal a decision, provide the paper ID and explain the evidence you believe the editor overlooked.',
        linkLabel: 'Read about peer review',
        linkTo: '/info/peer-review',
      },
      {
        heading: 'Corrections and reuse',
        body: 'Report a potential error with the article link and a precise description. For reuse, check the licence and credit lines on the article.',
        linkLabel: 'Contact the editor',
        linkTo: '/guidelines',
      },
    ],
  },
};

export default function AuthorPage() {
  const { slug } = useParams();
  const page = AUTHOR_PAGES[slug];
  if (!page) return <Navigate to="/authors/guide" replace />;

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box px-6 py-10 sm:px-12 sm:py-12">
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="font-bold text-brand hover:underline">Home</Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span>For Authors</span>
        </nav>

        <div className="mt-6 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-3 text-base text-slate-600">{page.subtitle}</p>

            <div className="mt-10 divide-y divide-slate-200 border-t border-slate-200">
              {page.sections.map((sec) => (
                <section key={sec.heading} className="py-8">
                  <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                    {sec.heading}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
                    {sec.body}
                  </p>
                  {sec.linkLabel && sec.linkTo && (
                    <Link
                      to={sec.linkTo}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:underline"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      {sec.linkLabel}
                    </Link>
                  )}
                </section>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-4">
            {page.useProcessSidebar ? (
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A]">
                  Publication process
                </h2>
                <div className="mt-6 divide-y divide-slate-200">
                  {PROCESS_STEPS.map(({ num, title, desc, bg, to }) => (
                    <Link
                      key={num}
                      to={to}
                      className="group flex items-start gap-4 rounded-xl px-2 py-5 transition hover:bg-slate-50"
                    >
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-extrabold text-brand ${bg}`}>
                        {num}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-[#0F172A] group-hover:text-brand">{title}</div>
                        <p className="mt-1 text-xs text-slate-500">{desc}</p>
                      </div>
                      <ChevronRight className="mt-1 h-4 w-4 text-slate-400 group-hover:text-brand" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="sticky top-28 rounded-2xl bg-brand-skyLight p-6">
                <div className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand">
                  FOR AUTHORS
                </div>
                <div className="mt-4 divide-y divide-slate-200/80">
                  {AUTHOR_SIDEBAR.map(({ label, to, icon: Icon }) => (
                    <Link
                      key={label}
                      to={to}
                      className="group flex items-center justify-between gap-3 py-3.5 text-sm font-bold text-[#0F172A] hover:text-brand"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="h-4 w-4 text-brand" />
                        {label}
                      </span>
                      <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-brand" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
