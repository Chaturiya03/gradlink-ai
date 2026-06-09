const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    fileUrl: { type: String, required: true },
    score: { type: Number, default: 0 },
    atsScore: { type: Number, default: 0 },
    skillsAnalysis: [
      {
        skill: { type: String, required: true, trim: true },
        score: { type: Number, default: 0 }
      }
    ],
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    improvements: [{ type: String }],
    suggestedImprovements: [{ type: String }],
    keywords: [{ type: String }],
    summary: String
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);
