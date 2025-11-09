const { socialLogin } = require('../services/socialAuthService');
const generateToken = require('../utils/generateToken');

exports.socialAuth = async (req, res) => {
  const providerData = req.body; // { email, name, provider }
  const userData = await socialLogin(providerData);

  // إنشاء JWT
  res.json({
    _id: userData._id,
    name: userData.name,
    email: userData.email,
    token: generateToken(userData._id)
  });
};
