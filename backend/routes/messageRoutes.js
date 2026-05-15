const express = require('express');
const router = express.Router();
const { submitMessage, getMessages, deleteMessage } = require('../controllers/messageController');
const auth = require('../middleware/auth');

router.post('/', submitMessage);
router.get('/', auth, getMessages);
router.delete('/:id', auth, deleteMessage);

module.exports = router;
