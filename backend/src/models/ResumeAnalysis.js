const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    filename: { type: String, required: true, trim: true },
    extractedText: { type: String, required: true },
    overallScore: { type: Number, default: 0 },
    atsScore: { type: Number, default: 0 },
    skillsScore: { type: Number, default: 0 },
    projectsScore: { type: Number, default: 0 },
    internshipScore: { type: Number, default: 0 },
    educationScore: { type: Number, default: 0 },
    certificationScore: { type: Number, default: 0 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    suggestions: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);
