const KnowledgeItem = require('../../models/KnowledgeItem');

const uploadFolders = {
  note: 'notes',
  pdf: 'pdfs',
  pyq: 'pyqs'
};

const createKnowledgeItem = async (req, res, next) => {
  try {
    if (!req.file && !req.body.fileUrl) {
      return res.status(400).json({ message: 'File is required' });
    }

    const uploadFolder = uploadFolders[req.body.type] || 'pdfs';
    const fileUrl = req.file ? `/uploads/${uploadFolder}/${req.file.filename}` : req.body.fileUrl;
    const item = await KnowledgeItem.create({
      ...req.body,
      fileUrl,
      originalName: req.file?.originalname,
      fileName: req.file?.filename,
      mimeType: req.file?.mimetype,
      size: req.file?.size,
      uploadedBy: req.user._id
    });

    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
};

const getKnowledgeItems = async (req, res, next) => {
  try {
    const filters = {};
    if (req.query.type) filters.type = req.query.type;
    if (req.query.subject) filters.subject = req.query.subject;

    const items = await KnowledgeItem.find(filters)
      .populate('uploadedBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(items);
  } catch (error) {
    next(error);
  }
};

const getKnowledgeItemById = async (req, res, next) => {
  try {
    const item = await KnowledgeItem.findById(req.params.id).populate('uploadedBy', 'name email');

    if (!item) {
      return res.status(404).json({ message: 'Knowledge item not found' });
    }

    res.json(item);
  } catch (error) {
    next(error);
  }
};

const deleteKnowledgeItem = async (req, res, next) => {
  try {
    const item = await KnowledgeItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Knowledge item not found' });
    }

    await item.deleteOne();
    res.json({ message: 'Knowledge item deleted' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createKnowledgeItem,
  getKnowledgeItems,
  getKnowledgeItemById,
  deleteKnowledgeItem
};
