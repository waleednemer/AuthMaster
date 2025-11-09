const logActivity = (userId, action) => {
  console.log(`[Activity] User: ${userId} Action: ${action} Time: ${new Date().toISOString()}`);
};

module.exports = { logActivity };
