const path = require('path');
const fs = require('fs');
const multer = require('multer');

const knowledgeUploadFolders = {
  note: 'notes',
  pdf: 'pdfs',
  pyq: 'pyqs'
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadType = 'pdfs';

    if (req.baseUrl.includes('resumes')) {
      uploadType = 'resumes';
    }

    if (req.baseUrl.includes('knowledge')) {
      uploadType = knowledgeUploadFolders[req.body.type] || 'pdfs';
    }

    const uploadPath = path.join(__dirname, '..', '..', 'uploads', uploadType);
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown',
    'image/jpeg',
    'image/png'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, DOC, DOCX, TXT, Markdown, JPG, and PNG files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }
});

module.exports = upload;
