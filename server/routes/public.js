const express = require('express');
const mongoose = require('mongoose');
const Article = require('../models/Article');
const Issue = require('../models/Issue');
const { upload } = require('../middleware/upload');

const router = express.Router();

async function generatePaperId() {
  const year = new Date().getFullYear();
  const prefix = `NIJMR-${year}-`;
  const latest = await Article.findOne({ paperId: new RegExp(`^${prefix}`) })
    .sort({ createdAt: -1 })
    .select('paperId')
    .lean();

  let nextNum = 101;
  if (latest && latest.paperId) {
    const parts = latest.paperId.split('-');
    const parsed = parseInt(parts[2], 10);
    if (!Number.isNaN(parsed)) {
      nextNum = parsed + 1;
    }
  }

  let candidate = `${prefix}${nextNum}`;
  while (await Article.exists({ paperId: candidate })) {
    nextNum += 1;
    candidate = `${prefix}${nextNum}`;
  }
  return candidate;
}

router.get('/articles', async (req, res) => {
  try {
    const { q, category, volume, issue, status } = req.query;
    const filter = {};

    filter.status = status && ['Published', 'Accepted'].includes(status) ? status : 'Published';

    if (category && category !== 'All') {
      filter.category = category;
    }
    if (volume && !Number.isNaN(Number(volume))) {
      filter.volume = Number(volume);
    }
    if (issue && !Number.isNaN(Number(issue))) {
      filter.issue = Number(issue);
    }
    if (q && q.trim()) {
      const regex = new RegExp(q.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [
        { title: regex },
        { abstract: regex },
        { paperId: regex },
        { keywords: regex },
        { 'authors.name': regex },
      ];
    }

    const articles = await Article.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ articles, total: articles.length });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch articles', error: err.message });
  }
});

router.get('/articles/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { paperId: id.toUpperCase() };

    const article = await Article.findOneAndUpdate(
      query,
      { $inc: { views: 1 } },
      { new: true }
    ).lean();

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json(article);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch article', error: err.message });
  }
});

router.post('/articles/:id/download', async (req, res) => {
  try {
    const { id } = req.params;
    const query = mongoose.Types.ObjectId.isValid(id) ? { _id: id } : { paperId: id.toUpperCase() };

    const article = await Article.findOneAndUpdate(
      query,
      { $inc: { downloads: 1 } },
      { new: true }
    ).lean();

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json({ downloads: article.downloads, pdfUrl: article.publishedPdfUrl || article.manuscriptUrl });
  } catch (err) {
    res.status(500).json({ message: 'Failed to record download', error: err.message });
  }
});

router.post('/articles/submit', upload.single('manuscript'), async (req, res) => {
  try {
    const { title, abstract, category, keywords, authors } = req.body;

    if (!title || !abstract || !category) {
      return res.status(400).json({ message: 'Title, abstract, and category are required.' });
    }

    let parsedAuthors = [];
    if (typeof authors === 'string') {
      try {
        parsedAuthors = JSON.parse(authors);
      } catch {
        return res.status(400).json({ message: 'Invalid authors format.' });
      }
    } else if (Array.isArray(authors)) {
      parsedAuthors = authors;
    }

    parsedAuthors = parsedAuthors
      .filter((a) => a && a.name && a.email && a.affiliation)
      .map((a) => ({
        name: String(a.name).trim(),
        email: String(a.email).trim().toLowerCase(),
        affiliation: String(a.affiliation).trim(),
      }));

    if (parsedAuthors.length === 0) {
      return res.status(400).json({ message: 'At least one complete author entry is required.' });
    }

    let parsedKeywords = [];
    if (typeof keywords === 'string') {
      try {
        const maybeArr = JSON.parse(keywords);
        parsedKeywords = Array.isArray(maybeArr)
          ? maybeArr
          : keywords.split(',');
      } catch {
        parsedKeywords = keywords.split(',');
      }
    } else if (Array.isArray(keywords)) {
      parsedKeywords = keywords;
    }
    parsedKeywords = parsedKeywords.map((k) => String(k).trim()).filter(Boolean);

    if (!req.file) {
      return res.status(400).json({ message: 'Please attach a manuscript file (PDF, DOC, or DOCX).' });
    }

    const paperId = await generatePaperId();
    const article = await Article.create({
      paperId,
      title: String(title).trim(),
      abstract: String(abstract).trim(),
      category,
      keywords: parsedKeywords,
      authors: parsedAuthors,
      manuscriptUrl: `/uploads/${req.file.filename}`,
      status: 'Submitted',
      editorRemarks: 'Manuscript received by the Editorial Desk. Initial screening is queued.',
    });

    res.status(201).json({
      message: 'Manuscript submitted successfully',
      paperId: article.paperId,
      article,
    });
  } catch (err) {
    res.status(500).json({ message: err.message || 'Submission failed' });
  }
});

router.get('/track/:paperId', async (req, res) => {
  try {
    const paperId = String(req.params.paperId || '').trim().toUpperCase();
    const article = await Article.findOne({ paperId }).lean();

    if (!article) {
      return res.status(404).json({ message: `No submission found with Paper ID ${paperId}` });
    }

    res.json({
      _id: article._id,
      paperId: article.paperId,
      title: article.title,
      authors: article.authors,
      category: article.category,
      volume: article.volume,
      issue: article.issue,
      status: article.status,
      editorRemarks: article.editorRemarks,
      publishedPdfUrl: article.publishedPdfUrl,
      createdAt: article.createdAt,
      updatedAt: article.updatedAt,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to track manuscript', error: err.message });
  }
});

router.get('/verify/:paperId', async (req, res) => {
  try {
    const paperId = String(req.params.paperId || '').trim().toUpperCase();
    const article = await Article.findOne({ paperId }).lean();

    if (!article) {
      return res.status(404).json({ valid: false, message: 'Certificate record not found.' });
    }

    if (!['Accepted', 'Published'].includes(article.status)) {
      return res.status(200).json({
        valid: false,
        status: article.status,
        paperId: article.paperId,
        message: 'This manuscript has not yet been accepted or published.',
      });
    }

    res.json({
      valid: true,
      paperId: article.paperId,
      title: article.title,
      authors: article.authors,
      category: article.category,
      volume: article.volume,
      issue: article.issue,
      status: article.status,
      issuedAt: article.updatedAt || article.createdAt,
      journalName: 'Nexoresha International Journal of Multidisciplinary Research (NIJMR)',
      issn: '2583-9412',
    });
  } catch (err) {
    res.status(500).json({ valid: false, message: 'Verification error', error: err.message });
  }
});

router.get('/issues', async (req, res) => {
  try {
    const issues = await Issue.find().sort({ volume: -1, issueNumber: -1 }).lean();
    const currentIssue = issues.find((i) => i.isCurrent) || issues[0] || null;
    const stats = await Article.aggregate([
      {
        $group: {
          _id: null,
          publishedCount: {
            $sum: { $cond: [{ $eq: ['$status', 'Published'] }, 1, 0] },
          },
          totalViews: { $sum: '$views' },
          totalDownloads: { $sum: '$downloads' },
        },
      },
    ]);

    res.json({
      issues,
      currentIssue,
      metrics: {
        publishedCount: stats[0]?.publishedCount || 0,
        totalViews: stats[0]?.totalViews || 0,
        totalDownloads: stats[0]?.totalDownloads || 0,
        issn: '2583-9412',
        reviewSla: '7–14 Days',
        acceptanceRate: '38%',
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch issues', error: err.message });
  }
});

module.exports = router;
