const {
  analyzeResumeWithAI
} = require('../../services/groqService');
console.log('NEW RESUME CONTROLLER LOADED');
const fs = require('fs/promises');
const { PDFParse } = require('pdf-parse');
const ResumeAnalysis = require('../../models/ResumeAnalysis');

const calculateResumeAnalysis = (resumeText) => {
const text = resumeText.toLowerCase();

const skillKeywords = [
'javascript',
'java',
'python',
'react',
'node',
'mongodb',
'sql',
'html',
'css',
'c++',
'c',
'express',
'aws',
'git',
'github'
];

const matchedSkills = skillKeywords.filter((skill) =>
text.includes(skill)
).length;

const skillsScore = Math.min(100, matchedSkills * 10);

const projectsScore =
text.includes('project') || text.includes('projects')
? 85
: 30;

const internshipScore =
text.includes('internship') ||
text.includes('experience')
? 80
: 20;

const educationScore =
text.includes('b.tech') ||
text.includes('bachelor') ||
text.includes('university') ||
text.includes('college')
? 90
: 50;

const certificationScore =
text.includes('certification') ||
text.includes('certificate')
? 80
: 20;

let atsScore = 0;

if (text.includes('email')) atsScore += 20;
if (text.includes('linkedin')) atsScore += 20;
if (text.includes('github')) atsScore += 20;
if (text.includes('skills')) atsScore += 20;
if (text.includes('projects')) atsScore += 20;

const overallScore = Math.round(
skillsScore * 0.35 +
projectsScore * 0.30 +
internshipScore * 0.20 +
educationScore * 0.10 +
certificationScore * 0.05
);

const strengths = [];
const weaknesses = [];
const suggestions = [];

if (skillsScore >= 70) {
strengths.push('Strong technical skills section');
} else {
weaknesses.push('Technical skills section needs improvement');
suggestions.push('Add more relevant technical skills');
}

if (projectsScore >= 70) {
strengths.push('Good project experience');
} else {
weaknesses.push('Projects section is weak');
suggestions.push('Add 2-3 strong projects with technologies used');
}

if (internshipScore >= 70) {
strengths.push('Internship or work experience present');
} else {
weaknesses.push('No internship experience detected');
suggestions.push('Add internships, freelance work, or practical experience');
}

if (!text.includes('github')) {
suggestions.push('Add GitHub profile link');
}

if (!text.includes('linkedin')) {
suggestions.push('Add LinkedIn profile link');
}

if (suggestions.length === 0) {
suggestions.push(
'Resume is well structured. Continue improving projects and achievements.'
);
}

return {
overallScore,
atsScore,
skillsScore,
projectsScore,
internshipScore,
educationScore,
certificationScore,
strengths,
weaknesses,
suggestions
};
};

const analyzeResume = async (req, res, next) => {
try {
console.log('Resume upload started');


if (!req.file) {
  return res.status(400).json({
    message: 'Resume file is required'
  });
}

const fileBuffer = await fs.readFile(req.file.path);

const parser = new PDFParse({
  data: fileBuffer
});

let parsedPdf;

try {
  parsedPdf = await parser.getText();
} finally {
  await parser.destroy();
}

const extractedText = parsedPdf.text.trim();

if (!extractedText) {
  return res.status(400).json({
    message: 'Could not extract text from PDF'
  });
}

const analysisResult =
  await analyzeResumeWithAI(extractedText);

const analysis = await ResumeAnalysis.create({
  userId: req.user._id,
  filename: req.file.originalname,
  extractedText,
  ...analysisResult
});

return res.status(201).json(analysis);


} catch (error) {
console.error('Resume Analysis Error:', error);
next(error);
}
};

const getMyResumeAnalyses = async (req, res, next) => {
try {
const analyses = await ResumeAnalysis.find({
userId: req.user._id
})
.select('-extractedText')
.sort({ createdAt: -1 });


return res.json(analyses);


} catch (error) {
next(error);
}
};

const getResumeAnalysisById = async (req, res, next) => {
try {
const analysis = await ResumeAnalysis.findOne({
_id: req.params.id,
userId: req.user._id
});


if (!analysis) {
  return res.status(404).json({
    message: 'Resume analysis not found'
  });
}

return res.json(analysis);


} catch (error) {
next(error);
}
};

module.exports = {
analyzeResume,
getMyResumeAnalyses,
getResumeAnalysisById
};


