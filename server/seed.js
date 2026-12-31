const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
require('dotenv').config();

const Admin = require('./models/Admin');
const Issue = require('./models/Issue');
const Article = require('./models/Article');
const { uploadsDir } = require('./middleware/upload');

function ensureSamplePdf() {
  if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
  }
  const samplePath = path.join(uploadsDir, 'nijmr-sample-article.pdf');
  if (fs.existsSync(samplePath)) return '/uploads/nijmr-sample-article.pdf';

  const minimalPdf = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /MediaBox [0 0 612 792] /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >> endobj
5 0 obj << /Length 215 >> stream
BT
/F1 18 Tf
72 720 Td
(NIJMR - Nexoresha International Journal of Multidisciplinary Research) Tj
/F1 12 Tf
0 -36 Td
(Peer-Reviewed Open Access Research Article Preview Document) Tj
0 -24 Td
(ISSN: 2583-9412  |  Volume 8, Issue 12  |  www.nijmr.org) Tj
ET
endstream endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000241 00000 n 
0000000311 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
576
%%EOF`;
  fs.writeFileSync(samplePath, minimalPdf, 'utf8');
  return '/uploads/nijmr-sample-article.pdf';
}

const seedArticles = (samplePdfUrl) => [
  {
    paperId: 'NIJMR-2026-101',
    title: 'Federated Vision Transformers for Privacy-Preserving Medical Image Triage',
    abstract:
      'Healthcare institutions face strict regulatory barriers when pooling diagnostic imaging datasets. This study proposes a lightweight federated vision transformer framework using adaptive differential privacy and heterogeneous gradient aggregation. Evaluated across four multi-center chest radiography cohorts, our method achieves 94.2% AUROC while keeping patient records strictly on-premises and reducing communication overhead by 37% compared to standard FedAvg baselines.',
    keywords: ['Federated Learning', 'Vision Transformer', 'Medical Imaging', 'Differential Privacy'],
    category: 'Computer Science',
    authors: [
      { name: 'Dr. Ananya Deshmukh', email: 'ananya.d@iitb.ac.in', affiliation: 'Department of Computer Science, IIT Bombay' },
      { name: 'Rohan Kulkarni', email: 'rohan.k@iitb.ac.in', affiliation: 'Center for Machine Intelligence, IIT Bombay' },
    ],
    volume: 8,
    issue: 12,
    status: 'Published',
    editorRemarks: 'Accepted following double-blind peer review with minor typographical revisions.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 428,
    downloads: 164,
  },
  {
    paperId: 'NIJMR-2026-102',
    title: 'Thermal Resilience of Geopolymer Concrete Exposed to Coastal Salinity Cycles',
    abstract:
      'Conventional Portland cement structures degrade rapidly under combined coastal chloride exposure and high thermal swings. This experimental study investigates fly-ash and GGBS-based geopolymer concrete mixes across 180 accelerated wet-dry salinity cycles. Compressive strength retention reached 91.6% at optimal molarity ratios, demonstrating superior microstructural density and a 54% lower embodied carbon footprint relative to OPC M35 controls.',
    keywords: ['Geopolymer Concrete', 'Coastal Durability', 'Sustainable Construction', 'Carbon Footprint'],
    category: 'Engineering',
    authors: [
      { name: 'Prof. Vikramaditya Nair', email: 'vnair@nitt.edu', affiliation: 'Department of Civil Engineering, NIT Tiruchirappalli' },
      { name: 'Meera Krishnan', email: 'meera.k@nitt.edu', affiliation: 'Structural Materials Lab, NIT Tiruchirappalli' },
    ],
    volume: 8,
    issue: 12,
    status: 'Published',
    editorRemarks: 'Strong experimental methodology and reproducible mix tables. Approved for Vol. 8, Issue 12.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 312,
    downloads: 119,
  },
  {
    paperId: 'NIJMR-2026-103',
    title: 'CRISPR-Cas9 Screening of Drought-Responsive Transcription Factors in Pearl Millet',
    abstract:
      'Increasing aridification demands resilient cereal cultivars capable of sustaining yields under prolonged water deficit. Using targeted CRISPR-Cas9 mutagenesis in Pennisetum glaucum, we characterize three NAC-family transcription factors governing stomatal conductance and root branching density. Field-simulated drought trials reveal a 22% improvement in biomass stability without compromising grain micronutrient composition.',
    keywords: ['CRISPR-Cas9', 'Pearl Millet', 'Drought Tolerance', 'Plant Genetics'],
    category: 'Life Sciences',
    authors: [
      { name: 'Dr. Kavitha Subramanian', email: 'kavitha@iari.res.in', affiliation: 'Division of Genetics, ICAR-IARI, New Delhi' },
      { name: 'Siddharth Rao', email: 'siddharth.rao@iari.res.in', affiliation: 'National Genomics Facility, New Delhi' },
    ],
    volume: 8,
    issue: 12,
    status: 'Published',
    editorRemarks: 'Peer reviewers commended the field validation protocol. Ready for publication.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 274,
    downloads: 98,
  },
  {
    paperId: 'NIJMR-2026-104',
    title: 'Digital Public Infrastructure and Rural Micro-Enterprise Credit Inclusion in India',
    abstract:
      'Using a quasi-experimental difference-in-differences design spanning 140 rural districts between 2019 and 2025, this paper evaluates how verifiable digital identity and instant payment rails alter formal credit uptake among women-led micro-enterprises. Results indicate a 16.4 percentage-point increase in formal working-capital loans and a 28% drop in effective borrowing costs relative to informal lenders.',
    keywords: ['Digital Public Infrastructure', 'Financial Inclusion', 'Micro-Enterprises', 'Rural Economics'],
    category: 'Social Sciences',
    authors: [
      { name: 'Dr. Priya Chatterjee', email: 'p.chatterjee@jnu.ac.in', affiliation: 'School of Social Sciences, JNU, New Delhi' },
    ],
    volume: 8,
    issue: 12,
    status: 'Published',
    editorRemarks: 'Well-grounded econometric evaluation. Accepted for publication.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 356,
    downloads: 141,
  },
  {
    paperId: 'NIJMR-2026-105',
    title: 'Circular Supply Chain Governance and ESG Valuation in Mid-Cap Manufacturing',
    abstract:
      'Investors increasingly scrutinize Scope 3 emissions and closed-loop material recovery in industrial supply chains. Analyzing panel data from 195 listed mid-cap manufacturers across South Asia, we demonstrate that third-party-audited circular procurement practices correlate with a statistically significant 1.18x EV/EBITDA valuation premium and lower debt spread volatility during commodity price shocks.',
    keywords: ['Circular Economy', 'ESG Valuation', 'Supply Chain Governance', 'Mid-Cap Firms'],
    category: 'Management',
    authors: [
      { name: 'Prof. Arjun Malhotra', email: 'arjun.m@iima.ac.in', affiliation: 'Finance & Accounting Area, IIM Ahmedabad' },
      { name: 'Neha Agarwal', email: 'neha.agarwal@iima.ac.in', affiliation: 'Sustainability Research Center, IIM Ahmedabad' },
    ],
    volume: 8,
    issue: 12,
    status: 'Published',
    editorRemarks: 'Insightful managerial implications and clean panel regression tables.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 295,
    downloads: 112,
  },
  {
    paperId: 'NIJMR-2026-106',
    title: 'Edge-Deployed Acoustic Anomaly Detection for Predictive Wind Turbine Maintenance',
    abstract:
      'Unscheduled gearbox failures account for nearly 24% of offshore wind operational losses. We present a quantized temporal convolutional network deployed on sub-5W microcontrollers that continuously classifies bearing acoustics directly inside the nacelle. Over six months of field telemetry, the system predicted incipient inner-race faults 19 days ahead of vibration alarms with a false positive rate below 1.4%.',
    keywords: ['Edge AI', 'Acoustic Monitoring', 'Wind Energy', 'Predictive Maintenance'],
    category: 'Engineering',
    authors: [
      { name: 'Dr. Harish Menon', email: 'hmenon@iitm.ac.in', affiliation: 'Department of Mechanical Engineering, IIT Madras' },
      { name: 'Tanvi Joshi', email: 'tanvi.joshi@iitm.ac.in', affiliation: 'Embedded Systems Lab, IIT Madras' },
    ],
    volume: 8,
    issue: 11,
    status: 'Published',
    editorRemarks: 'Published in Vol. 8, Issue 11 archival release.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 241,
    downloads: 87,
  },
  {
    paperId: 'NIJMR-2026-107',
    title: 'Zero-Knowledge Credentials for Cross-Border Academic Transcript Verification',
    abstract:
      'International university admissions remain vulnerable to document forgery and slow manual apostille verification. This paper designs a W3C-compatible verifiable credential architecture utilizing zk-SNARK selective disclosure, enabling graduates to prove GPA thresholds and degree conferral without exposing full course records. Prototype benchmarks confirm proof generation in under 1.2 seconds on consumer mobile hardware.',
    keywords: ['Zero-Knowledge Proofs', 'Verifiable Credentials', 'Academic Records', 'Cybersecurity'],
    category: 'Computer Science',
    authors: [
      { name: 'Dr. Devika Sengupta', email: 'devika@iiit.ac.in', affiliation: 'Center for Security Theory, IIIT Hyderabad' },
    ],
    volume: 8,
    issue: 11,
    status: 'Published',
    editorRemarks: 'Published in Vol. 8, Issue 11 archival release.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 389,
    downloads: 175,
  },
  {
    paperId: 'NIJMR-2026-108',
    title: 'Hybrid Work Policies, Cognitive Load, and Retention Among Early-Career Engineers',
    abstract:
      'As technology firms oscillate between remote flexibility and return-to-office mandates, empirical evidence on early-career talent remains fragmented. Drawing on a longitudinal survey of 1,420 software and hardware engineers, this study finds that structured three-day hybrid schedules yield the highest psychological safety and mentorship satisfaction while lowering 12-month attrition intent by 31% compared to fully rigid mandates.',
    keywords: ['Hybrid Work', 'Organizational Behavior', 'Talent Retention', 'Cognitive Load'],
    category: 'Management',
    authors: [
      { name: 'Dr. Sneha Verma', email: 'snehaverma@isb.edu', affiliation: 'Organizational Behavior, Indian School of Business' },
      { name: 'Kabir Bhatia', email: 'kbhatia@isb.edu', affiliation: 'Future of Work Initiative, ISB Hyderabad' },
    ],
    volume: 8,
    issue: 11,
    status: 'Published',
    editorRemarks: 'Published in Vol. 8, Issue 11 archival release.',
    manuscriptUrl: samplePdfUrl,
    publishedPdfUrl: samplePdfUrl,
    views: 263,
    downloads: 94,
  },
];

async function runSeed() {
  const samplePdfUrl = ensureSamplePdf();

  const adminCount = await Admin.countDocuments();
  if (adminCount === 0) {
    const passwordHash = await bcrypt.hash('Admin@123', 10);
    await Admin.create({
      name: 'Dr. Rajeshwar Sharma',
      email: 'admin@nijmr.org',
      passwordHash,
    });
    console.log('Seeded default admin: admin@nijmr.org / Admin@123');
  }

  const issueCount = await Issue.countDocuments();
  if (issueCount === 0) {
    await Issue.insertMany([
      {
        volume: 8,
        issueNumber: 12,
        monthYear: 'December 2026',
        isCurrent: true,
        callForPapersDeadline: new Date('2027-01-25T23:59:59.000Z'),
      },
      {
        volume: 8,
        issueNumber: 11,
        monthYear: 'November 2026',
        isCurrent: false,
        callForPapersDeadline: new Date('2026-11-20T23:59:59.000Z'),
      },
    ]);
    console.log('Seeded 2 journal issues (current: Vol. 8, Issue 12)');
  }

  const articleCount = await Article.countDocuments();
  if (articleCount === 0) {
    await Article.insertMany(seedArticles(samplePdfUrl));
    console.log('Seeded 8 published research articles');
  }
}

module.exports = { runSeed, ensureSamplePdf };

if (require.main === module) {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/nijmr';
  mongoose
    .connect(mongoUri)
    .then(async () => {
      await runSeed();
      await mongoose.disconnect();
      process.exit(0);
    })
    .catch((err) => {
      console.error('Seed error:', err);
      process.exit(1);
    });
}
