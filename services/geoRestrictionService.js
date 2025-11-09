const checkIP = (req, res, next) => {
  const allowed = ["127.0.0.1", "::1"];
  const ip = req.ip.replace("::ffff:", "");

  if (!allowed.includes(ip)) {
    return res.status(403).json({ message: `Blocked IP: ${ip}` });
  }

  next();
};

module.exports = checkIP;
