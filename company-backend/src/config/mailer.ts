import nodemailer, { Transporter } from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const smtpPort = Number(process.env.SMTP_PORT);
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  // use secure true for port 465, false otherwise
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    // allow self-signed certs in development but keep logging
    rejectUnauthorized: process.env.NODE_ENV === 'production',
  },
});
// Verify transporter and log result
transporter.verify((error) => {
  if (error) {
    console.error('Mailer Error:', error);
  } else {
    console.log('Mailer Ready');
  }
});

export default transporter;
