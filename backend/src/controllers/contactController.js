const ContactMessage = require("../models/ContactMessage");
const sendEmail = require("../utils/sendEmail");

exports.createMessage = async (req, res, next) => {
  try {
    const message = await ContactMessage.create(req.body);
    await sendEmail({
      to: process.env.COMPANY_EMAIL || "AIREXPRESSERVICES@gmail.com",
      subject: `Contact form: ${message.subject}`,
      text: `${message.name} (${message.email}) wrote:\n\n${message.message}`,
    });
    res.status(201).json({ message: "Message received. Our team will contact you soon." });
  } catch (error) {
    next(error);
  }
};
