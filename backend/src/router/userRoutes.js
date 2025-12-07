const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const upload = require('../middleware/upload');
const {
  getUserProfile,
  updateProfile,
  uploadAvatar,
  uploadCoverImage,
  toggleFollow,
  getSuggestedUsers,
  searchUsers
} = require('../controller/userController');

// Public routes
router.get('/search', searchUsers);
router.get('/:username', getUserProfile);

// Private routes
router.put('/profile', authenticateToken, validate(schemas.updateProfile), updateProfile);
router.post('/avatar', authenticateToken, upload.single('avatar'), uploadAvatar);
router.post('/cover', authenticateToken, upload.single('cover'), uploadCoverImage);
router.post('/:userId/follow', authenticateToken, toggleFollow);
router.get('/suggested/users', authenticateToken, getSuggestedUsers);

module.exports = router;
