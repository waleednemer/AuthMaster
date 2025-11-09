const express = require('express');
const router = express.Router();

// Controllers
const { socialAuth } = require('../controllers/socialAuthController');

// Middleware متقدمة (اختياري) يمكن إضافته لاحقًا
// const protect = require('../middleware/authMiddleware');
// const mfaProtect = require('../middleware/mfaMiddleware');
// const authorize = require('../middleware/roleMiddleware');

// Route: تسجيل الدخول عبر المصادقة الاجتماعية
router.post('/login', socialAuth);

// يمكن إضافة مسارات أخرى لاحقًا، مثل تسجيل خروج أو مزامنة بيانات اجتماعية

module.exports = router;
