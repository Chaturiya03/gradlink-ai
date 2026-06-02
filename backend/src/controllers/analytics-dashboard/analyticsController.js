const User = require('../../models/User');
const KnowledgeItem = require('../../models/KnowledgeItem');
const Placement = require('../../models/Placement');
const ResumeAnalysis = require('../../models/ResumeAnalysis');
const ForumPost = require('../../models/ForumPost');

const getDashboardStats = async (req, res, next) => {
  try {
    const [
      users,
      knowledgeItems,
      placements,
      resumeAnalyses,
      forumPosts
    ] = await Promise.all([
      User.countDocuments(),
      KnowledgeItem.countDocuments(),
      Placement.countDocuments(),
      ResumeAnalysis.countDocuments(),
      ForumPost.countDocuments()
    ]);

    res.json({
      users,
      knowledgeItems,
      placements,
      resumeAnalyses,
      forumPosts
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
