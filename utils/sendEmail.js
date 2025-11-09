const sendEmail = async ({ to, subject, text }) => {
  console.log(`[Email] To: ${to}, Subject: ${subject}, Text: ${text}`);
  // لاحقًا يمكن دمج nodemailer أو أي خدمة بريدية
};

module.exports = { sendEmail };
