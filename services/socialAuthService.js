// مثال: مزامنة بيانات من Google/Facebook
const socialLogin = async (providerData) => {
  // providerData = { email, name, provider }
  // تحقق إذا موجود مسبقًا أو إنشاء مستخدم جديد
  // يمكن توسعته لاحقًا
  return providerData;
};

module.exports = { socialLogin };
