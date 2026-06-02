const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    description: String,
    location: String,
    package: String,
    eligibility: String,
    deadline: Date,
    applicationLink: String,
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Placement', placementSchema);
