import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FileStack,
  Clock,
  CheckCircle2,
  Download,
  LogOut,
  X,
  Trash2,
  Upload,
  CalendarPlus,
  ExternalLink,
} from 'lucide-react';
import api, { resolveFileUrl } from '../../lib/api';
import StatusBadge from '../../components/StatusBadge';

const STATUS_OPTIONS = [
  'All',
  'Submitted',
  'Under Review',
  'Revision Required',
  'Accepted',
  'Published',
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('submissions');
  const [stats, setStats] = useState({
    totalSubmissions: 0,
    pendingReview: 0,
    publishedArticles: 0,
    totalDownloads: 0,
  });
  const [submissions, setSubmissions] = useState([]);
  const [issues, setIssues] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Drawer form state
  const [editStatus, setEditStatus] = useState('Submitted');
  const [editRemarks, setEditRemarks] = useState('');
  const [editVolume, setEditVolume] = useState('');
  const [editIssue, setEditIssue] = useState('');
  const [editPdf, setEditPdf] = useState(null);

  // Issue form state
  const [volInput, setVolInput] = useState('9');
  const [issInput, setIssInput] = useState('1');
  const [monthYearInput, setMonthYearInput] = useState('January 2027');
  const [deadlineInput, setDeadlineInput] = useState('2027-01-31');
  const [makeCurrent, setMakeCurrent] = useState(true);

  const adminUser = (() => {
    try {
      return JSON.parse(localStorage.getItem('nijmr_admin_user') || '{}');
    } catch {
      return {};
    }
  })();

  const handleLogout = useCallback(() => {
    localStorage.removeItem('nijmr_admin_token');
    localStorage.removeItem('nijmr_admin_user');
    navigate('/admin/login');
  }, [navigate]);

  const loadDashboard = useCallback(async () => {
    try {
      const [statsRes, subsRes, issuesRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/submissions', { params: { status: statusFilter } }),
        api.get('/issues'),
      ]);
      setStats(statsRes.data);
      setSubmissions(subsRes.data.submissions || []);
      setIssues(issuesRes.data.issues || []);
    } catch (err) {
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  }, [statusFilter, handleLogout]);

  useEffect(() => {
    if (!localStorage.getItem('nijmr_admin_token')) {
      navigate('/admin/login');
      return;
    }
    loadDashboard();
  }, [loadDashboard, navigate]);

  const openDrawer = (article) => {
    setSelected(article);
    setEditStatus(article.status);
    setEditRemarks(article.editorRemarks || '');
    setEditVolume(article.volume || '');
    setEditIssue(article.issue || '');
    setEditPdf(null);
    setFeedback('');
  };

  const handleSaveSubmission = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('status', editStatus);
      formData.append('editorRemarks', editRemarks);
      if (editVolume !== '') formData.append('volume', editVolume);
      if (editIssue !== '') formData.append('issue', editIssue);
      if (editPdf) formData.append('publishedPdf', editPdf);

      await api.patch(`/admin/submissions/${selected._id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setSelected(null);
      setFeedback('Submission updated successfully.');
      loadDashboard();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this submission permanently?')) return;
    try {
      await api.delete(`/admin/submissions/${id}`);
      if (selected?._id === id) setSelected(null);
      loadDashboard();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Delete failed.');
    }
  };

  const handleCreateIssue = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');
    try {
      await api.post('/admin/issues', {
        volume: Number(volInput),
        issueNumber: Number(issInput),
        monthYear: monthYearInput,
        callForPapersDeadline: deadlineInput,
        isCurrent: makeCurrent,
      });
      setFeedback('Issue saved and activated.');
      loadDashboard();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to save issue.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Editorial Management
          </span>
          <h1 className="mt-1 font-serif text-3xl font-bold text-navy">
            Admin Dashboard
          </h1>
          <p className="text-xs text-slate-500">
            Signed in as {adminUser.name || 'Editor-in-Chief'} ({adminUser.email || 'admin@nijmr.org'})
          </p>
        </div>

        <button type="button" onClick={handleLogout} className="btn-outline py-2 text-xs">
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {/* KPI Cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Submissions', value: stats.totalSubmissions, icon: FileStack, color: 'text-navy' },
          { label: 'Pending Review', value: stats.pendingReview, icon: Clock, color: 'text-amber-700' },
          { label: 'Published Articles', value: stats.publishedArticles, icon: CheckCircle2, color: 'text-emerald-700' },
          { label: 'Total Downloads', value: stats.totalDownloads, icon: Download, color: 'text-blue-700' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="card flex items-center justify-between p-5">
            <div>
              <div className="text-xs font-medium text-slate-500">{label}</div>
              <div className={`mt-1 font-serif text-3xl font-bold ${color}`}>{value}</div>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory text-gold">
              <Icon className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      {feedback && (
        <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          {feedback}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-8 flex gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setTab('submissions')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            tab === 'submissions' ? 'bg-navy text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Submissions Manager
        </button>
        <button
          type="button"
          onClick={() => setTab('issues')}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
            tab === 'issues' ? 'bg-navy text-white' : 'bg-white text-slate-600 hover:bg-slate-100'
          }`}
        >
          Issue Manager
        </button>
      </div>

      {tab === 'submissions' && (
        <div className="card mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
            <h2 className="font-serif text-lg font-bold text-navy">Manuscript Submissions</h2>
            <div className="flex flex-wrap gap-1.5">
              {STATUS_OPTIONS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    statusFilter === st
                      ? 'bg-navy text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3">Paper ID</th>
                  <th className="px-5 py-3">Title & Authors</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Issue</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {submissions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-10 text-center text-slate-500">
                      No submissions match this filter.
                    </td>
                  </tr>
                ) : (
                  submissions.map((item) => (
                    <tr key={item._id} className="hover:bg-ivory/60">
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-bold text-gold">
                        {item.paperId}
                      </td>
                      <td className="max-w-xs px-5 py-4">
                        <div className="truncate font-semibold text-navy">{item.title}</div>
                        <div className="truncate text-xs text-slate-500">
                          {(item.authors || []).map((a) => a.name).join(', ')}
                        </div>
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                        {item.category}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-600">
                        {item.volume && item.issue ? `Vol. ${item.volume}, Iss. ${item.issue}` : 'Unassigned'}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openDrawer(item)}
                            className="rounded-md bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-light"
                          >
                            Review
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(item._id)}
                            className="rounded-md p-1.5 text-red-600 hover:bg-red-50"
                            title="Delete submission"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'issues' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form onSubmit={handleCreateIssue} className="card space-y-4 p-6 lg:col-span-5">
            <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-navy">
              <CalendarPlus className="h-5 w-5 text-gold" /> Create / Update Issue
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Volume</label>
                <input
                  type="number"
                  value={volInput}
                  onChange={(e) => setVolInput(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Issue Number</label>
                <input
                  type="number"
                  value={issInput}
                  onChange={(e) => setIssInput(e.target.value)}
                  className="input-field"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Month & Year</label>
              <input
                type="text"
                value={monthYearInput}
                onChange={(e) => setMonthYearInput(e.target.value)}
                placeholder="e.g., January 2027"
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Call for Papers Deadline
              </label>
              <input
                type="date"
                value={deadlineInput}
                onChange={(e) => setDeadlineInput(e.target.value)}
                className="input-field"
                required
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={makeCurrent}
                onChange={(e) => setMakeCurrent(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-gold focus:ring-gold"
              />
              Set as Current Active Issue (updates homepage banner)
            </label>

            <button type="submit" disabled={saving} className="btn-gold w-full">
              {saving ? 'Saving...' : 'Save Issue'}
            </button>
          </form>

          <div className="card p-6 lg:col-span-7">
            <h2 className="font-serif text-lg font-bold text-navy">All Volumes & Issues</h2>
            <div className="mt-4 space-y-3">
              {issues.map((iss) => (
                <div
                  key={iss._id}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                    iss.isCurrent ? 'border-gold bg-amber-50/40' : 'border-slate-200 bg-ivory'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-navy">
                        Volume {iss.volume}, Issue {iss.issueNumber}
                      </span>
                      {iss.isCurrent && (
                        <span className="rounded-full bg-gold px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="mt-0.5 text-xs text-slate-600">
                      {iss.monthYear} • CFP Deadline:{' '}
                      {new Date(iss.callForPapersDeadline).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Review Drawer */}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-navy/40 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-lg flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <div className="font-mono text-xs font-bold text-gold">{selected.paperId}</div>
                <h3 className="font-serif text-lg font-bold text-navy">Editorial Review</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSubmission} className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              <div>
                <div className="font-serif font-bold text-navy">{selected.title}</div>
                <p className="mt-1 text-xs text-slate-500">
                  {(selected.authors || []).map((a) => `${a.name} (${a.email})`).join(' • ')}
                </p>
              </div>

              {selected.manuscriptUrl && (
                <a
                  href={resolveFileUrl(selected.manuscriptUrl)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-ivory px-4 py-2 text-xs font-semibold text-navy hover:bg-slate-100"
                >
                  <ExternalLink className="h-4 w-4 text-gold" /> Download Submitted Manuscript
                </a>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Review Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="input-field"
                >
                  {STATUS_OPTIONS.filter((s) => s !== 'All').map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Assign Volume
                  </label>
                  <input
                    type="number"
                    value={editVolume}
                    onChange={(e) => setEditVolume(e.target.value)}
                    placeholder="e.g., 8"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Assign Issue
                  </label>
                  <input
                    type="number"
                    value={editIssue}
                    onChange={(e) => setEditIssue(e.target.value)}
                    placeholder="e.g., 12"
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Editor Remarks / Decision Feedback
                </label>
                <textarea
                  rows={4}
                  value={editRemarks}
                  onChange={(e) => setEditRemarks(e.target.value)}
                  placeholder="Write notes visible to the author on the tracking page..."
                  className="input-field"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Upload Final Typeset PDF (Optional)
                </label>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-ivory px-4 py-3 text-xs font-medium text-navy hover:border-gold">
                  <Upload className="h-4 w-4 text-gold" />
                  <span>{editPdf ? editPdf.name : 'Choose final PDF file'}</span>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setEditPdf(e.target.files?.[0] || null)}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setSelected(null)} className="btn-outline flex-1">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-gold flex-1">
                  {saving ? 'Saving...' : 'Save Review Update'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
