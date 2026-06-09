const express = require('express');
const {
  createPost,
  getPosts,
  getPostById,
  addReply,
  likePost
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
router.post('/:id/like', protect, likePost);

module.exports = router;
