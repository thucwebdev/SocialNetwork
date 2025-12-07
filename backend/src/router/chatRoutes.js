const express = require('express');
const router = express.Router();
const { authenticateToken } = require('../middleware/auth');
const { validate, schemas } = require('../middleware/validation');
const {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  markMessagesAsRead
} = require('../controller/chatController');

// All routes are private
router.post('/conversations', authenticateToken, getOrCreateConversation);
router.get('/conversations', authenticateToken, getConversations);
router.get('/conversations/:conversationId/messages', authenticateToken, getMessages);
router.post('/conversations/:conversationId/messages', authenticateToken, validate(schemas.sendMessage), sendMessage);
router.put('/conversations/:conversationId/read', authenticateToken, markMessagesAsRead);

module.exports = router;
