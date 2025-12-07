const express = require('express');
const router = express.Router();
const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const upload = require('../middleware/upload');
const {
  createPost,
  getExplorePosts,
  getFeedPosts,
  getPost,
  updatePost,
  deletePost,
  toggleLike
} = require('../controller/postController');

// Public routes
router.get('/explore', optionalAuth, getExplorePosts);
router.get('/:postId', optionalAuth, getPost);

// Private routes
router.post('/', authenticateToken, upload.single('image'), createPost);
router.get('/feed/timeline', authenticateToken, getFeedPosts);
router.put('/:postId', authenticateToken, upload.single('image'), updatePost);
router.delete('/:postId', authenticateToken, deletePost);
router.post('/:postId/like', authenticateToken, toggleLike);

module.exports = router;
