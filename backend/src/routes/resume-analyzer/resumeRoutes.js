const express = require('express');
const {
  analyzeResume,
  getMyResumeAnalyses,
  getResumeAnalysisById
} = require('../../controllers/resume-analyzer/resumeController');
const { protect } = require('../../middleware/authMiddleware');
const upload = require('../../middleware/uploadMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, getMyResumeAnalyses)
  .post(protect, upload.single('resume'), analyzeResume);

router.get('/:id', protect, getResumeAnalysisById);

module.exports = router;
