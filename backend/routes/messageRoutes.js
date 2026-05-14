const express = require('express');
const router = express.Router();
const { submitMessage, getMessages } = require('../controllers/messageController');
const auth = require('../middleware/auth');

router.post('/', submitMessage);
router.get('/', auth, getMessages);

module.exports = router;
