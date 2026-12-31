const mongoose = require('mongoose');

const issueSchema = new mongoose.Schema(
  {
    volume: { type: Number, required: true },
    issueNumber: { type: Number, required: true },
    monthYear: { type: String, required: true, trim: true },
    isCurrent: { type: Boolean, default: false },
    callForPapersDeadline: { type: Date, required: true },
  },
  { timestamps: true }
);

issueSchema.index({ volume: 1, issueNumber: 1 }, { unique: true });

module.exports = mongoose.model('Issue', issueSchema);
