require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify connection
transporter.verify((error, success) => {
  if (error) {
    console.log("Email Server Error:", error);
  } else {
    console.log("Email Server Ready ✅");
  }
});

const sendEmail = async (to, subject, text, html) => {
  try {
    const info = await transporter.sendMail({
      from: `"Zotato" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    });

    console.log("Email Sent ✅");
    console.log("Message ID:", info.messageId);

    return info;
  } catch (error) {
    console.error("Email Error ❌:", error);
    throw error;
  }
};


module.exports = { sendEmail };
