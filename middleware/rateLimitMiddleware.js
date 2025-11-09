const User = require('../models/User');

const rateLimit = async (req, res, next) => {
  const { email } = req.body;
  if (!email) return next();

  const user = await User.findOne({ email });
  if (!user) return next();

  if (user.failedLoginAttempts >= 5) {
    return res.status(429).json({ message: 'Account locked due to too many failed login attempts' });
  }

  next();
};

const incrementFailedAttempts = async (email) => {
  const user = await User.findOne({ email });
  if (!user) return;
  user.failedLoginAttempts = (user.failedLoginAttempts || 0) + 1;
  await user.save();
};

const resetFailedAttempts = async (user) => {
  user.failedLoginAttempts = 0;
  await user.save();
};

module.exports = { rateLimit, incrementFailedAttempts, resetFailedAttempts };
