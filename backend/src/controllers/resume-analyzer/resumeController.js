const ResumeAnalysis = require('../../models/ResumeAnalysis');

const analyzeResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Resume file is required' });
    }

    const analysis = await ResumeAnalysis.create({
      user: req.user._id,
      fileUrl: `/uploads/resumes/${req.file.filename}`,
      score: 0,
      strengths: [],
      improvements: ['AI analysis service can be connected here'],
      keywords: [],
      summary: 'Resume uploaded successfully. Analysis pending.'
    });

    res.status(201).json(analysis);
  } catch (error) {
    next(error);
  }
};

const getMyResumeAnalyses = async (req, res, next) => {
  try {
    const analyses = await ResumeAnalysis.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(analyses);
  } catch (error) {
    next(error);
  }
};

const getResumeAnalysisById = async (req, res, next) => {
  try {
    const analysis = await ResumeAnalysis.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!analysis) {
      return res.status(404).json({ message: 'Resume analysis not found' });
    }

    res.json(analysis);
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeResume, getMyResumeAnalyses, getResumeAnalysisById };
