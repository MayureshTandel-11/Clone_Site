import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Save,
  Plus,
  Trash2,
  UploadCloud,
  CheckCircle2,
  Copy,
  Check,
  FileEdit,
} from 'lucide-react';
import api from '../lib/api';

const JOURNALS = [
  'NIJMR',
  'Computing Frontiers',
  'Earth & Climate',
  'Molecular Systems',
  'Applied Physics',
];

const CATEGORIES = [
  'Computer Science',
  'Engineering',
  'Life Sciences',
  'Social Sciences',
  'Management',
];

const ARTICLE_TYPES = [
  'Research article',
  'Review article',
  'Short communication',
  'Case study',
];

export default function SubmitPaper() {
  const [step, setStep] = useState(1);
  const [journal, setJournal] = useState('NIJMR');
  const [category, setCategory] = useState('Computer Science');
  const [articleType, setArticleType] = useState('Research article');
  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [keywords, setKeywords] = useState('');
  const [authors, setAuthors] = useState([{ name: '', email: '', affiliation: '' }]);
  const [file, setFile] = useState(null);
  const [draftSaved, setDraftSaved] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedId, setSubmittedId] = useState('');
  const [copied, setCopied] = useState(false);

  const fillSample = () => {
    setTitle('Adaptive Federated Learning for Low-Power Environmental Sensor Networks');
    setAbstract(
      'We propose an energy-aware federated learning protocol tailored for distributed environmental sensing nodes operating under intermittent connectivity. Across three regional deployments, our approach reduces uplink bandwidth by 42% while retaining 93.4% anomaly-detection accuracy.'
    );
    setKeywords('Federated Learning, Sensor Networks, Edge AI, Environmental Monitoring');
    setAuthors([
      {
        name: 'Dr. Priya Nair',
        email: 'priya.nair@university.edu',
        affiliation: 'Department of Computer Science, National Institute of Technology',
      },
    ]);
    setError('');
  };

  const saveDraft = () => {
    localStorage.setItem(
      'nijmr_submission_draft',
      JSON.stringify({ journal, category, articleType, title, abstract, keywords, authors })
    );
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  };

  const updateAuthor = (index, field, value) => {
    setAuthors((prev) => prev.map((a, i) => (i === index ? { ...a, [field]: value } : a)));
  };

  const addAuthor = () => setAuthors((prev) => [...prev, { name: '', email: '', affiliation: '' }]);
  const removeAuthor = (idx) => setAuthors((prev) => prev.filter((_, i) => i !== idx));

  const validateStep1 = () => {
    if (title.trim().length < 6) {
      setError('Please enter the full manuscript title.');
      return false;
    }
    if (abstract.trim().length < 25) {
      setError('Please enter an abstract summarising the question, methods, and findings.');
      return false;
    }
    setError('');
    return true;
  };

  const validateStep2 = () => {
    const validAuthors = authors.every((a) => a.name.trim() && a.email.trim() && a.affiliation.trim());
    if (!validAuthors) {
      setError('Please complete name, email, and affiliation for every author.');
      return false;
    }
    if (!file) {
      setError('Please upload your manuscript file (.pdf, .doc, or .docx).');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep2()) return;
    setSubmitting(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('abstract', abstract.trim());
      formData.append('category', category);
      formData.append('keywords', keywords);
      formData.append('authors', JSON.stringify(authors));
      formData.append('manuscript', file);

      const res = await api.post('/articles/submit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSubmittedId(res.data.paperId);
      localStorage.removeItem('nijmr_submission_draft');
    } catch (err) {
      setError(err.response?.data?.message || 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const copyId = async () => {
    await navigator.clipboard.writeText(submittedId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (submittedId) {
    return (
      <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
        <div className="frame-box bg-[#F8FAFF] px-6 py-16 text-center">
          <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h1 className="mt-5 text-3xl font-extrabold text-[#0F172A]">Manuscript Submitted</h1>
            <p className="mt-2 text-sm text-slate-600">
              Save your Paper ID below to track peer review and download your certificate once accepted.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 rounded-xl bg-brand-skyLight p-5 sm:flex-row">
              <span className="font-mono text-2xl font-extrabold text-brand">{submittedId}</span>
              <button type="button" onClick={copyId} className="btn-outline px-4 py-1.5 text-xs">
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy ID'}
              </button>
            </div>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to={`/track?paperId=${submittedId}`} className="btn-primary">Track submission</Link>
              <Link to="/" className="btn-outline">Return home</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1380px] px-4 pt-5 sm:px-6 lg:px-8">
      <div className="frame-box bg-[#F7F9FC] px-6 py-10 sm:px-12 sm:py-12">
        <div className="mx-auto max-w-3xl">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Submit a paper
            </h1>
            <button
              type="button"
              onClick={saveDraft}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
            >
              <Save className="h-4 w-4" />
              {draftSaved ? 'Draft saved!' : 'Save draft'}
            </button>
          </div>

          {/* Underline Stepper */}
          <div className="mt-7 grid grid-cols-3 gap-4">
            {[
              { num: 1, label: 'Paper details' },
              { num: 2, label: 'Authors & files' },
              { num: 3, label: 'Review & submit' },
            ].map((item) => (
              <div
                key={item.num}
                className={`border-b-2 pb-3 text-xs font-bold transition ${
                  step >= item.num ? 'border-brand text-[#0F172A]' : 'border-slate-200 text-slate-400'
                }`}
              >
                <span
                  className={`mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                    step >= item.num ? 'bg-brand text-white' : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {item.num}
                </span>
                {item.label}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 sm:p-9">
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {error}
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Paper details</h2>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Journal</label>
                  <select value={journal} onChange={(e) => setJournal(e.target.value)} className="input-field">
                    {JOURNALS.map((j) => <option key={j} value={j}>{j}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Research area</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="input-field">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Article type</label>
                  <select value={articleType} onChange={(e) => setArticleType(e.target.value)} className="input-field">
                    {ARTICLE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Paper title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter the full manuscript title"
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Abstract</label>
                  <textarea
                    rows={5}
                    value={abstract}
                    onChange={(e) => setAbstract(e.target.value)}
                    placeholder="Summarise the question, methods and findings..."
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">Keywords</label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="Separate keywords with commas"
                    className="input-field"
                  />
                </div>

                <button
                  type="button"
                  onClick={fillSample}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand hover:underline"
                >
                  <FileEdit className="h-3.5 w-3.5" /> Fill sample details
                </button>

                <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                  <Link to="/" className="btn-outline px-6 py-2.5 text-xs">Cancel</Link>
                  <button
                    type="button"
                    onClick={() => validateStep1() && setStep(2)}
                    className="btn-primary px-9 py-2.5 text-xs"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-extrabold text-[#0F172A]">Authors &amp; files</h2>
                  <button type="button" onClick={addAuthor} className="btn-outline px-4 py-1.5 text-xs">
                    <Plus className="h-3.5 w-3.5" /> Add author
                  </button>
                </div>

                {authors.map((author, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-600">
                        Author {idx + 1} {idx === 0 ? '(Corresponding)' : ''}
                      </span>
                      {authors.length > 1 && (
                        <button type="button" onClick={() => removeAuthor(idx)} className="text-red-600">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        placeholder="Full name"
                        value={author.name}
                        onChange={(e) => updateAuthor(idx, 'name', e.target.value)}
                        className="input-field"
                      />
                      <input
                        type="email"
                        placeholder="Institutional email"
                        value={author.email}
                        onChange={(e) => updateAuthor(idx, 'email', e.target.value)}
                        className="input-field"
                      />
                      <input
                        type="text"
                        placeholder="Department and institution"
                        value={author.affiliation}
                        onChange={(e) => updateAuthor(idx, 'affiliation', e.target.value)}
                        className="input-field sm:col-span-2"
                      />
                    </div>
                  </div>
                ))}

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#0F172A]">
                    Manuscript file (PDF, DOC, DOCX)
                  </label>
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F8FAFC] px-6 py-10 text-center transition hover:border-brand">
                    <UploadCloud className="h-9 w-9 text-brand" />
                    <span className="mt-2.5 text-sm font-bold text-[#0F172A]">
                      {file ? file.name : 'Click to upload manuscript'}
                    </span>
                    <span className="mt-1 text-xs text-slate-500">Maximum file size: 15 MB</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => setFile(e.target.files?.[0] || null)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                  <button type="button" onClick={() => setStep(1)} className="btn-outline px-6 py-2.5 text-xs">
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => validateStep2() && setStep(3)}
                    className="btn-primary px-9 py-2.5 text-xs"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-5">
                <h2 className="text-2xl font-extrabold text-[#0F172A]">Review &amp; submit</h2>
                <div className="space-y-3 rounded-xl bg-[#F8FAFC] p-5 text-sm">
                  <div><span className="font-bold text-slate-500">Journal:</span> {journal} ({articleType})</div>
                  <div><span className="font-bold text-slate-500">Research area:</span> {category}</div>
                  <div><span className="font-bold text-slate-500">Title:</span> <strong>{title}</strong></div>
                  <div><span className="font-bold text-slate-500">Authors:</span> {authors.map((a) => a.name).join(', ')}</div>
                  <div><span className="font-bold text-slate-500">File:</span> {file?.name}</div>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                  <button type="button" onClick={() => setStep(2)} className="btn-outline px-6 py-2.5 text-xs">
                    Back
                  </button>
                  <button type="submit" disabled={submitting} className="btn-primary px-9 py-2.5 text-xs">
                    {submitting ? 'Submitting...' : 'Submit manuscript'}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
