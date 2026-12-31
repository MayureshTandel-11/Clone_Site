import {
  BookOpen,
  ShieldCheck,
  Library,
  FlaskConical,
  Star,
  BookPlus,
  FileEdit,
  ScanEye,
  Newspaper,
} from 'lucide-react';

export const NIJMR_SIDEBAR = [
  { slug: 'about', label: 'About NIJMR', to: '/info/about', icon: BookOpen },
  { slug: 'ugc', label: 'UGC CARE approval', to: '/info/ugc', icon: ShieldCheck },
  { slug: 'indexing', label: 'Approvals, licences & indexing', to: '/info/indexing', icon: Library },
  { slug: 'areas', label: 'Research areas', to: '/info/areas', icon: FlaskConical },
  { slug: 'award', label: 'Best research paper award', to: '/info/award', icon: Star },
  { slug: 'start-journal', label: 'How to start a new journal', to: '/info/start-journal', icon: BookPlus },
  { slug: 'books', label: 'Publish a book, dissertation or thesis', to: '/info/books', icon: FileEdit },
  { slug: 'peer-review', label: 'Transparent peer review', to: '/info/peer-review', icon: ScanEye },
  { slug: 'blogs', label: 'Blogs', to: '/info/blogs', icon: Newspaper },
];

export const NIJMR_PAGES = {
  about: {
    group: 'NIJMR',
    title: 'About NIJMR',
    subtitle: 'Nexoresha International Journal of Multidisciplinary Research',
    sections: [
      {
        heading: 'A home for work across disciplines',
        body: 'NIJMR brings together researchers who study a shared problem from different fields. A paper on urban heat, for example, might combine satellite observations with public health data.',
        linkLabel: 'Explore research areas',
        linkTo: '/info/areas',
      },
      {
        heading: 'What you can submit',
        body: 'The journal welcomes original research, reviews, short communications and case studies. Describe your methods clearly and explain what your findings add to the field.',
        linkLabel: 'Publication guidelines',
        linkTo: '/guidelines',
      },
      {
        heading: 'How papers reach readers',
        body: 'Editors check each submission for scope and completeness. Reviewers assess the work before the editor makes a decision. Readers can browse monthly issues without signing in.',
        linkLabel: 'View current issue',
        linkTo: '/current-issue',
      },
    ],
  },
  ugc: {
    group: 'NIJMR',
    title: 'UGC CARE approval',
    subtitle: "Check the journal's recognition status before relying on it for an academic submission.",
    sections: [
      {
        heading: 'Status not verified',
        body: 'NIJMR has not provided a verified UGC CARE listing or approval record. This page makes no claim of recognition.',
        linkLabel: 'View journal records',
        linkTo: '/info/indexing',
      },
      {
        heading: 'What to check',
        body: 'Match the full title, publisher and ISSN on the official record. A similar title or a journal logo alone cannot establish that a record belongs to NIJMR.',
      },
      {
        heading: 'For institutional requirements',
        body: 'Ask your institution which publication criteria apply to your programme. If you need supporting documents, tell the editor which record you require.',
        linkLabel: 'Request documentation',
        linkTo: '/guidelines',
      },
    ],
  },
  indexing: {
    group: 'NIJMR',
    title: 'Approvals, licences & indexing',
    subtitle: 'Review the evidence available for this journal.',
    sections: [
      {
        heading: 'Journal registration',
        body: 'The full title is Nexoresha International Journal of Multidisciplinary Research. A verified ISSN and registration record are not available in this preview.',
      },
      {
        heading: 'Abstracting and indexing',
        body: "No database listings have been verified for NIJMR. Ask for the journal's record in the relevant database before citing its coverage.",
        linkLabel: 'Request an indexing record',
        linkTo: '/guidelines',
      },
      {
        heading: 'Licensing and reuse',
        body: 'Reading an article online does not by itself grant permission to reuse every figure or dataset. Look for a licence on the article and check any separate credit lines.',
        linkLabel: 'Read journal policies',
        linkTo: '/guidelines',
      },
    ],
  },
  areas: {
    group: 'NIJMR',
    title: 'Research areas',
    subtitle: 'Choose a subject to find related papers. For work spanning fields, describe the connection in your abstract.',
    sections: [
      {
        heading: 'Computer science',
        body: 'Distributed systems, machine learning, data management and efficient computing.',
        linkLabel: 'Browse computer science',
        linkTo: '/archives?category=Computer+Science',
      },
      {
        heading: 'Earth science',
        body: 'Climate adaptation, urban environments, hydrology and remote sensing.',
        linkLabel: 'Browse earth science',
        linkTo: '/archives?category=Engineering',
      },
      {
        heading: 'Life sciences',
        body: 'Cell biology, molecular systems, tissue development and related methods.',
        linkLabel: 'Browse life sciences',
        linkTo: '/archives?category=Life+Sciences',
      },
      {
        heading: 'Physics',
        body: 'Photonics, optical sensing, energy systems and materials.',
        linkLabel: 'Browse physics',
        linkTo: '/archives?category=Management',
      },
      {
        heading: 'Multidisciplinary research',
        body: 'Bring together methods from two or more fields and explain the contribution of each.',
        linkLabel: 'Submit to NIJMR',
        linkTo: '/submit',
      },
    ],
  },
  award: {
    group: 'NIJMR',
    title: 'Best research paper award',
    subtitle: 'Award announcements and nomination information for NIJMR.',
    sections: [
      {
        heading: 'Nominations',
        body: 'There is no confirmed award cycle or nomination deadline in this preview. Ask the editorial office before preparing a nomination.',
        linkLabel: 'Ask about the award',
        linkTo: '/guidelines',
      },
      {
        heading: 'Preparing an enquiry',
        body: 'Include the paper title, its published link or paper ID, and a short explanation of the contribution. Identify which authors should be credited.',
      },
      {
        heading: 'Published papers',
        body: 'Find the article in the journal and check the author list before sharing its details.',
        linkLabel: 'Browse current issue',
        linkTo: '/current-issue',
      },
    ],
  },
  'start-journal': {
    group: 'NIJMR',
    title: 'How to start a new journal',
    subtitle: 'Prepare an editorial proposal for the publishing team.',
    sections: [
      {
        heading: 'Define the scope',
        body: 'Describe the readers, the gap in existing journals and the kind of work you would publish. Include three example article topics.',
      },
      {
        heading: 'Build the editorial team',
        body: 'Identify a lead editor and subject editors. Outline reviewer selection, conflict checks, editorial independence and how authors can appeal.',
      },
      {
        heading: 'Plan the first issue',
        body: 'Include a publication schedule, estimated article count, funding, access model and a plan for preserving published files.',
        linkLabel: 'Draft a proposal enquiry',
        linkTo: '/guidelines',
      },
    ],
  },
  books: {
    group: 'NIJMR',
    title: 'Publish a book, dissertation or thesis',
    subtitle: 'Prepare a long-form publishing enquiry before sending a complete manuscript.',
    sections: [
      {
        heading: 'Book proposals',
        body: 'Provide a working title, intended audience, short synopsis and table of contents. List the authors or editors and describe the status of each chapter.',
      },
      {
        heading: 'Dissertations and theses',
        body: 'Include your institution, degree, completion year and any repository link. Mention access restrictions, embargo dates and permissions for third-party material.',
      },
      {
        heading: 'Next steps',
        body: 'Ask the editorial team to confirm format, availability, review steps and a written fee estimate. A journal submission is reserved for articles.',
        linkLabel: 'Enquire about a manuscript',
        linkTo: '/submit',
      },
    ],
  },
  'peer-review': {
    group: 'NIJMR',
    title: 'Transparent peer review',
    subtitle: 'Follow the decisions and revisions associated with a paper ID.',
    sections: [
      {
        heading: 'Initial screening',
        body: 'An editor checks whether the paper fits the journal and whether the files and declarations are complete. Missing items may be returned for correction.',
        linkLabel: 'Check the submission guide',
        linkTo: '/guidelines',
      },
      {
        heading: 'Independent reports',
        body: 'Reviewers assess the research question, evidence, analysis and limits. Editors weigh the reports and explain the decision to the corresponding author.',
        linkLabel: 'Read about the reviewer role',
        linkTo: '/editorial/board',
      },
      {
        heading: 'Revisions and decisions',
        body: 'Respond to each comment, explain any changes and upload the revised manuscript under the same paper ID. The editor can accept, request further changes or decline the article.',
        linkLabel: 'Track your paper',
        linkTo: '/track',
      },
    ],
  },
  blogs: {
    group: 'NIJMR',
    title: 'NIJMR blogs',
    subtitle: 'Practical notes for writing, submitting and revising a paper.',
    sections: [
      {
        heading: 'Writing an abstract across disciplines',
        body: 'A reader from another field needs a clear account of the question, evidence and result.',
        linkLabel: 'Read article',
        linkTo: '/archives',
      },
      {
        heading: 'Responding to reviewer comments',
        body: 'A clear response helps an editor find and evaluate each change.',
        linkLabel: 'Read article',
        linkTo: '/guidelines',
      },
      {
        heading: 'Before you upload a manuscript',
        body: 'A final file check can prevent a submission from being returned for corrections.',
        linkLabel: 'Read article',
        linkTo: '/submit',
      },
    ],
  },
};

export const BOARD_MEMBERS = [
  {
    initials: 'MS',
    name: 'Mira Shah',
    role: 'Editor-in-chief',
    bio: 'Oversees editorial decisions, appeals and corrections.',
  },
  {
    initials: 'AR',
    name: 'Anya Rao',
    role: 'Associate editor',
    bio: 'Computing and distributed systems. Coordinates reviews across disciplines.',
  },
  {
    initials: 'EH',
    name: 'Ella Hart',
    role: 'Subject editor',
    bio: 'Earth science and climate modelling. Evaluates methods and data.',
  },
  {
    initials: 'AC',
    name: 'Abel Cole',
    role: 'Subject editor',
    bio: 'Life sciences and cell biology. Checks evidence and reporting.',
  },
  {
    initials: 'IL',
    name: 'Ivan Lee',
    role: 'Subject editor',
    bio: 'Applied physics and photonics. Reviews technical scope and analysis.',
  },
];
