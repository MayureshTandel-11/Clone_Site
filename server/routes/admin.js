const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Article = require('../models/Article');
const Issue = require('../models/Issue');
const authMiddleware = require('../middleware/auth');
const { upload } = require('../middleware/upload');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email: String(email).trim().toLowerCase() });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name },
      process.env.JWT_SECRET || 'nijmr_dev_secret_key',
      { expiresIn: '12h' }
    );

    res.json({
      token,
      admin: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

router.use(authMiddleware);

router.get('/me', (req, res) => {
  res.json({ admin: req.admin });
});

router.get('/stats', async (req, res) => {
  try {
    const [totalSubmissions, pendingReview, publishedArticles, agg] = await Promise.all([
      Article.countDocuments(),
      Article.countDocuments({ status: { $in: ['Submitted', 'Under Review', 'Revision Required'] } }),
      Article.countDocuments({ status: 'Published' }),
      Article.aggregate([
        {
          $group: {
            _id: null,
            totalDownloads: { $sum: '$downloads' },
            totalViews: { $sum: '$views' },
          },
        },
      ]),
    ]);

    res.json({
      totalSubmissions,
      pendingReview,
      publishedArticles,
      totalDownloads: agg[0]?.totalDownloads || 0,
      totalViews: agg[0]?.totalViews || 0,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load KPIs', error: err.message });
  }
});

router.get('/submissions', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status && status !== 'All' ? { status } : {};
    const submissions = await Article.find(filter).sort({ createdAt: -1 }).lean();
    res.json({ submissions });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load submissions', error: err.message });
  }
});

router.patch('/submissions/:id', upload.single('publishedPdf'), async (req, res) => {
  try {
    const { status, editorRemarks, volume, issue } = req.body;
    const updates = {};

    if (status) updates.status = status;
    if (editorRemarks !== undefined) updates.editorRemarks = String(editorRemarks).trim();
    if (volume !== undefined && volume !== '') updates.volume = Number(volume);
    if (issue !== undefined && issue !== '') updates.issue = Number(issue);
    if (req.file) {
      updates.publishedPdfUrl = `/uploads/${req.file.filename}`;
    }

    const updated = await Article.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: 'Submission not found.' });
    }

    res.json({ message: 'Submission updated successfully', article: updated });
  } catch (err) {
    res.status(400).json({ message: err.message || 'Failed to update submission' });
  }
});

router.delete('/submissions/:id', async (req, res) => {
  try {
    const deleted = await Article.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ message: 'Submission not found.' });
    }
    res.json({ message: 'Submission deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete submission', error: err.message });
  }
});

router.post('/issues', async (req, res) => {
  try {
    const { volume, issueNumber, monthYear, isCurrent, callForPapersDeadline } = req.body;

    if (!volume || !issueNumber || !monthYear || !callForPapersDeadline) {
      return res.status(400).json({
        message: 'Volume, issue number, month/year, and Call for Papers deadline are required.',
      });
    }

    const activate = isCurrent === true || isCurrent === 'true';
    if (activate) {
      await Issue.updateMany({}, { $set: { isCurrent: false } });
    }

    const issue = await Issue.findOneAndUpdate(
      { volume: Number(volume), issueNumber: Number(issueNumber) },
      {
        $set: {
          monthYear: String(monthYear).trim(),
          isCurrent: activate,
          callForPapersDeadline: new Date(callForPapersDeadline),
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    res.status(201).json({ message: 'Issue saved successfully', issue });
  } catch (err) {
    res.status(400).json({ message: err.message || 'Failed to save issue' });
  }
});

module.exports = router;
