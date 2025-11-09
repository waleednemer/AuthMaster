const { verifyMFAToken } = require("../services/mfaService");

const mfaProtect = (req, res, next) => {
  if (!req.user?.mfaEnabled) return next();

  const token = req.headers["x-mfa-token"];
  if (!token) return res.status(401).json({ message: "MFA token required" });

  const ok = verifyMFAToken(req.user.mfaSecret, token);
  if (!ok) return res.status(401).json({ message: "Invalid MFA token" });

  next();
};

module.exports = mfaProtect;
