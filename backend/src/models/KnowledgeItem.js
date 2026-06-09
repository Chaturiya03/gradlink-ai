const mongoose = require('mongoose');

const knowledgeItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    type: { type: String, enum: ['note', 'pdf', 'pyq'], required: true },
    subject: { type: String, trim: true },
    semester: Number,
    fileUrl: String,
    originalName: { type: String, trim: true },
    fileName: { type: String, trim: true },
    mimeType: { type: String, trim: true },
    size: Number,
    downloads: { type: Number, default: 0 },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('KnowledgeItem', knowledgeItemSchema);
