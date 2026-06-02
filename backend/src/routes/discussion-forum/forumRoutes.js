const express = require('express');
const {
  createPost,
  getPosts,
  getPostById,
  addReply
} = require('../../controllers/discussion-forum/forumController');
const { protect } = require('../../middleware/authMiddleware');

const router = express.Router();

router
  .route('/')
  .get(protect, getPosts)
  .post(protect, createPost);

router
  .route('/:id')
  .get(protect, getPostById);

router.post('/:id/replies', protect, addReply);

module.exports = router;
