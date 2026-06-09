const ForumPost = require('../../models/ForumPost');

const createPost = async (req, res, next) => {
  try {
    const post = await ForumPost.create({
      ...req.body,
      author: req.user._id
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

const getPosts = async (req, res, next) => {
  try {
    const posts = await ForumPost.find()
      .populate('author', 'name email')
      .populate('replies.author', 'name email')
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    next(error);
  }
};

const getPostById = async (req, res, next) => {
  try {
    const post = await ForumPost.findById(req.params.id)
      .populate('author', 'name email')
      .populate('replies.author', 'name email');

    if (!post) {
      return res.status(404).json({ message: 'Forum post not found' });
    }

    res.json(post);
  } catch (error) {
    next(error);
  }
};

const addReply = async (req, res, next) => {
  try {
    const post = await ForumPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Forum post not found' });
    }

    post.replies.push({ body: req.body.body, author: req.user._id });
    await post.save();

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

const likePost = async (req, res, next) => {
  try {
    const post = await ForumPost.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Forum post not found' });
    }

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((like) => like.toString() === userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((like) => like.toString() !== userId);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();

    res.json(post);
  } catch (error) {
    next(error);
  }
};

module.exports = { createPost, getPosts, getPostById, addReply, likePost };
