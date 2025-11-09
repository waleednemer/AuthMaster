const express = require('express');
const router = express.Router();
const { registerUser, loginUser, logoutUser, resetPassword } = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', protect, logoutUser);
router.put('/reset-password', resetPassword);

module.exports = router;
