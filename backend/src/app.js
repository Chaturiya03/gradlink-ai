const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth/authRoutes');
const knowledgeRoutes = require('./routes/knowledge-hub/knowledgeRoutes');
const placementRoutes = require('./routes/placement-hub/placementRoutes');
const resumeRoutes = require('./routes/resume-analyzer/resumeRoutes');
const forumRoutes = require('./routes/discussion-forum/forumRoutes');
const analyticsRoutes = require('./routes/analytics-dashboard/analyticsRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'GradLink AI Backend Running'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/knowledge', knowledgeRoutes);
app.use('/api/placements', placementRoutes);
app.use('/api/resumes', resumeRoutes);
app.use('/api/forum', forumRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use(errorHandler);

module.exports = app;
