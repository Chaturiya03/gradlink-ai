const mongoose = require('mongoose');

const interviewRoundSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium'
    }
  },
  { _id: false }
);

const placementExperienceSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['selected', 'rejected', 'in-progress', 'shared'],
      default: 'shared'
    },
    package: { type: String, trim: true },
    interviewDate: Date,
    rounds: [interviewRoundSchema],
    preparationTips: [{ type: String, trim: true }],
    codingQuestions: [{ type: String, trim: true }],
    resourcesUsed: [{ type: String, trim: true }],
    summary: { type: String, required: true, trim: true },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }]
  },
  { timestamps: true }
);

placementExperienceSchema.index({ company: 1, role: 1 });

module.exports = mongoose.model('PlacementExperience', placementExperienceSchema);
