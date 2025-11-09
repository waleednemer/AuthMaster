const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Routes
const authRoutes = require('./routes/authRoutes');
const socialAuthRoutes = require('./routes/socialAuthRoutes');
const userRoutes = require('./routes/userRoutes'); // دمج ملف userRoutes

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// Middleware المتقدمة والثانوية
const protect = require('./middleware/authMiddleware'); // JWT
const mfaProtect = require('./middleware/mfaMiddleware'); // MFA
const authorize = require('./middleware/roleMiddleware'); // RBAC
const { rateLimit } = require('./middleware/rateLimitMiddleware'); // حماية brute force
const { logActivity } = require('./utils/logger'); // تسجيل الأنشطة
const { checkIP } = require('./services/geoRestrictionService'); // تقييد IP
const { sendEmail } = require('./utils/sendEmail'); // إشعارات البريد

// Routes الأساسية
app.use('/api/auth', authRoutes);

// Routes المتقدمة: المصادقة الاجتماعية
app.use('/api/social', socialAuthRoutes);

// Routes الثانوية / الثانوية المتقدمة (userRoutes)
app.use('/api/users', userRoutes);

// مثال على مسار تسجيل الدخول مع حماية brute force
const { loginUser } = require('./controllers/authController');
app.post('/api/auth/login', rateLimit, loginUser);

// Middleware للـ404
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Middleware للأخطاء
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Server error', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
