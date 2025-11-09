let blacklistedTokens = [];

const blacklistToken = (token) => {
  blacklistedTokens.push(token);
};

const isBlacklisted = (token) => {
  return blacklistedTokens.includes(token);
};

module.exports = { blacklistToken, isBlacklisted };
