import { Request, Response } from "express";
import crypto from "crypto";
import ejs from "ejs";
import path from "path";
import transporter from "../config/mailer"; 
import { encrypt, decrypt } from "../utils/encryptDecrypr";

// Hashes for allowed types (keeps existing behavior)
const hashForType1 = crypto.createHash("sha256").update("1").digest("hex");
const hashForType2 = crypto.createHash("sha256").update("2").digest("hex");

export const validateType = (type: string) => {
  const hashedType = crypto.createHash("sha256").update(`${type}`).digest("hex");
  if (hashedType !== hashForType1 && hashedType !== hashForType2) {
    return false;
  }
  return hashedType;
};

// Prepare details for both company and client emails
export const prepareEmailDetails = (hashedType: string, name: string, message: string) => {
  const encryptedMessage = encrypt(message);
  const encryptedName = encrypt(name);

  const decryptedMessage = decrypt(encryptedMessage);
  const decryptedName = decrypt(encryptedName);

  // Use RECEIVER_EMAIL from env as the company inbox
  const companyReceipt = process.env.RECEIVER_EMAIL || "";
  let companySubject = "New contact form submission";
  let clientSubject = "Thanks for contacting BedouiElec";

  if (hashedType === hashForType1) {
    companySubject = "Subject for Type 1";
    clientSubject = "Thank you — we've received your Type 1 request";
  } else if (hashedType === hashForType2) {
    companySubject = "Subject for Type 2";
    clientSubject = "Thank you — we've received your Type 2 request";
  }

  return { companyReceipt, companySubject, clientSubject, decryptedMessage, decryptedName };
};

// Generate HTML from a named template in the Templates folder
export const generateHtmlContent = async (
  templateFile: string,
  decryptedName: string,
  decryptedMessage: string,
  sender: string
) => {
  const templatePath = path.join(__dirname, '..', 'Templates', templateFile);
  return ejs.renderFile(templatePath, {
    name: decryptedName,
    message: decryptedMessage,
    sender,
  });
};

// Generic send function that uses SMTP_USER as the authenticated from address
export const sendEmail = async (fromAddress: string, toAddress: string, subject: string, html: string, replyTo?: string) => {
  // Simple retry: try twice before failing
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      await transporter.sendMail({
        from: fromAddress,
        to: toAddress,
        subject,
        html,
        replyTo: replyTo || undefined,
      });
      if (attempt > 1) console.log(`sendEmail succeeded on attempt ${attempt}`);
      return { success: true };
    } catch (error: any) {
      console.error(`sendEmail attempt ${attempt} failed:`, error && error.message ? error.message : error);
      if (attempt === 2) return { success: false, error: error.message };
      // small backoff
      await new Promise((r) => setTimeout(r, 500));
    }
  }
};

export const handleEmailRequest = async (req: any, res: any) => {
  console.log(`Incoming ${req.method} ${req.originalUrl} payload:`, req.body);
  const { type, sender, name, message } = req.body;

  const hashedType = validateType(type);
  if (!hashedType) {
    return res.status(400).json({ error: "Invalid or tampered type parameter." });
  }

  const { companyReceipt, companySubject, clientSubject, decryptedMessage, decryptedName } = prepareEmailDetails(hashedType, name, message);

  // Use authenticated SMTP user as the 'from' for outgoing mails
  const smtpUser = process.env.SMTP_USER || 'no-reply@yourdomain.com';

  if (!companyReceipt) {
    return res.status(500).json({ error: 'Company receiver email (RECEIVER_EMAIL) is not configured.' });
  }

  try {
    // 1) Send to company: from is smtpUser, replyTo is the client's email so staff can reply directly
    const companyHtml = await generateHtmlContent('companyEmailTemplate.ejs', decryptedName, decryptedMessage, sender);
  const companyResult = await sendEmail(smtpUser, companyReceipt, companySubject, companyHtml, sender);

    // 2) Send acknowledgement to client: from is smtpUser, to is the sender
    const clientHtml = await generateHtmlContent('emailTemplate.ejs', decryptedName, decryptedMessage, sender);
  const clientResult = await sendEmail(smtpUser, sender, clientSubject, clientHtml);

    if (companyResult && companyResult.success && clientResult && clientResult.success) {
      res.status(200).json({ message: "Email sent successfully" });
    } else {
      const details = { companyError: companyResult ? companyResult.error : 'no result', clientError: clientResult ? clientResult.error : 'no result' };
      res.status(500).json({ error: "One or more emails failed to send.", details });
    }
  } catch (error: any) {
    console.error("Error sending email:", error.message);
    res.status(500).json({ error: "Failed to send email.", details: error.message });
  }
};
