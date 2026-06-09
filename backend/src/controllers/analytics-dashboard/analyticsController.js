const User = require('../../models/User');
const KnowledgeItem = require('../../models/KnowledgeItem');
const Placement = require('../../models/Placement');
const ResumeAnalysis = require('../../models/ResumeAnalysis');
const ForumPost = require('../../models/ForumPost');

const getMonthlyLabels = () => {
  const labels = [];
  const now = new Date();

  for (let index = 5; index >= 0; index -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    labels.push({
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
      label: date.toLocaleString('en', { month: 'short' })
    });
  }

  return labels;
};

const getMonthlyCounts = async (Model, startDate) => {
  const records = await Model.aggregate([
    { $match: { createdAt: { $gte: startDate } } },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' }
        },
        count: { $sum: 1 }
      }
    }
  ]);

  return records.reduce((counts, record) => {
    const key = `${record._id.year}-${String(record._id.month).padStart(2, '0')}`;
    counts[key] = record.count;
    return counts;
  }, {});
};

const getDashboardStats = async (req, res, next) => {
  try {
    const monthlyLabels = getMonthlyLabels();
    const monthlyStartDate = new Date();
    monthlyStartDate.setMonth(monthlyStartDate.getMonth() - 5, 1);
    monthlyStartDate.setHours(0, 0, 0, 0);

    const [
      totalUsers,
      totalResourcesUploaded,
      totalTrackedCompanies,
      totalResumeAnalyses,
      totalForumPosts,
      totalCommentsResult,
      resourceTypeCounts,
      topDownloadedResources,
      trackedCompanies,
      resourceMonthlyCounts,
      forumMonthlyCounts,
      placementMonthlyCounts
    ] = await Promise.all([
      User.countDocuments(),
      KnowledgeItem.countDocuments(),
      Placement.distinct('company'),
      ResumeAnalysis.countDocuments(),
      ForumPost.countDocuments(),
      ForumPost.aggregate([
        {
          $group: {
            _id: null,
            totalComments: { $sum: { $size: '$replies' } }
          }
        }
      ]),
      KnowledgeItem.aggregate([
        {
          $group: {
            _id: '$type',
            count: { $sum: 1 }
          }
        }
      ]),
      KnowledgeItem.find()
        .sort({ downloads: -1, createdAt: -1 })
        .limit(4)
        .select('title downloads')
        .lean(),
      Placement.aggregate([
        {
          $group: {
            _id: '$company',
            count: { $sum: 1 }
          }
        },
        { $sort: { count: -1, _id: 1 } },
        { $limit: 4 }
      ]),
      getMonthlyCounts(KnowledgeItem, monthlyStartDate),
      getMonthlyCounts(ForumPost, monthlyStartDate),
      getMonthlyCounts(Placement, monthlyStartDate)
    ]);

    const resourceCountsByType = resourceTypeCounts.reduce((counts, item) => {
      counts[item._id] = item.count;
      return counts;
    }, {});

    res.json({
      totals: {
        totalUsers,
        totalResourcesUploaded,
        totalForumPosts,
        totalComments: totalCommentsResult[0]?.totalComments || 0,
        totalTrackedCompanies: totalTrackedCompanies.length,
        totalResumeAnalyses
      },
      charts: {
        monthlyActivity: {
          labels: monthlyLabels.map((month) => month.label),
          data: monthlyLabels.map((month) =>
            (resourceMonthlyCounts[month.key] || 0)
            + (forumMonthlyCounts[month.key] || 0)
            + (placementMonthlyCounts[month.key] || 0)
          )
        },
        moduleEngagement: {
          labels: ['Notes', 'PDFs', 'PYQs', 'Forum', 'Companies'],
          data: [
            resourceCountsByType.note || 0,
            resourceCountsByType.pdf || 0,
            resourceCountsByType.pyq || 0,
            totalForumPosts,
            totalTrackedCompanies.length
          ]
        }
      },
      topDownloadedResources: topDownloadedResources.map((resource) => ({
        title: resource.title,
        count: resource.downloads || 0
      })),
      trackedCompanies: trackedCompanies.map((company) => ({
        name: company._id,
        count: company.count
      }))
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats };
