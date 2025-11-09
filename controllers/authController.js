const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// تسجيل مستخدم جديد
exports.registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await User.findOne({ email });
  if (existing) return res.status(400).json({ message: 'User already exists' });

  const user = await User.create({ name, email, password });
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  });
};

// تسجيل الدخول
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const isMatch = await user.matchPassword(password);
  if (!isMatch) return res.status(401).json({ message: 'Invalid credentials' });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id)
  });
};

// تسجيل الخروج (Client-side) => إرسال رسالة فقط
exports.logoutUser = async (req, res) => {
  res.json({ message: 'Logout successful. Please remove token on client.' });
};

// إعادة تعيين كلمة المرور (مؤقتة بدون بريد)
exports.resetPassword = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: 'User not found' });

  user.password = req.body.newPassword;
  await user.save();
  res.json({ message: 'Password reset successful' });
};
