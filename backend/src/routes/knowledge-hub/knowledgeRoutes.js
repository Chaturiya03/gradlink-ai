const express = require('express');
const {
  createKnowledgeItem,
  getKnowledgeItems,
  getKnowledgeItemById,
  deleteKnowledgeItem
} = require('../../controllers/knowledge-hub/knowledgeController');
const { protect, authorize } = require('../../middleware/authMiddleware');
const upload = require('../../middleware/uploadMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, getKnowledgeItems)
  .post(protect, upload.single('file'), createKnowledgeItem);

router
  .route('/:id')
  .get(protect, getKnowledgeItemById)
  .delete(protect, authorize('admin'), deleteKnowledgeItem);

module.exports = router;
