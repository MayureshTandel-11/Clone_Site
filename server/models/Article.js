const mongoose = require('mongoose');

const authorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    affiliation: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const articleSchema = new mongoose.Schema(
  {
    paperId: { type: String, required: true, unique: true, trim: true, index: true },
    title: { type: String, required: true, trim: true },
    abstract: { type: String, required: true, trim: true },
    keywords: [{ type: String, trim: true }],
    category: {
      type: String,
      required: true,
      enum: [
        'Computer Science',
        'Engineering',
        'Life Sciences',
        'Social Sciences',
        'Management',
      ],
    },
    authors: {
      type: [authorSchema],
      validate: [(arr) => arr.length > 0, 'At least one author is required'],
    },
    volume: { type: Number, default: null },
    issue: { type: Number, default: null },
    status: {
      type: String,
      enum: ['Submitted', 'Under Review', 'Revision Required', 'Accepted', 'Published'],
      default: 'Submitted',
    },
    editorRemarks: { type: String, default: '', trim: true },
    manuscriptUrl: { type: String, default: '' },
    publishedPdfUrl: { type: String, default: '' },
    views: { type: Number, default: 0 },
    downloads: { type: Number, default: 0 },
  },
  { timestamps: true }
);

articleSchema.index({ title: 'text', abstract: 'text', keywords: 'text' });

module.exports = mongoose.model('Article', articleSchema);
