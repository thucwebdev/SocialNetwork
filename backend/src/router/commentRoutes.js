const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const {
  createComment,
  getComments,
  deleteComment,
  toggleCommentLike
} = require('../controller/commentController');

// All routes are related to posts
router.post('/posts/:postId/comments', authenticateToken, validate(schemas.createComment), createComment);
router.get('/posts/:postId/comments', getComments);
router.delete('/comments/:commentId', authenticateToken, deleteComment);
router.post('/comments/:commentId/like', authenticateToken, toggleCommentLike);

module.exports = router;
