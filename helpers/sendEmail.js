import nodemailer from "nodemailer";
import "dotenv/config";

const { EMAIL_USER, EMAIL_PASS } = process.env;

const config = {
  host: "smtp.ukr.net",
  port: 465,
  secure: true,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
};

const transporter = nodemailer.createTransport(config);

const sendEmail = async (data) => {
  const emailOptions = { ...data, from: EMAIL_USER };
  await transporter.sendMail(emailOptions);
  return true;
};

export default sendEmail;