import nodemailer from "nodemailer";

/**
 * Vercel Serverless Function — POST /api/contact
 *
 * Validates and forwards contact form submissions as email via Gmail SMTP.
 * Runs entirely serverless — no persistent process, no external server needed.
 */
export default async function handler(req, res) {
  // ── CORS preflight ──────────────────────────────────────────────────────────
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // ── Method guard ────────────────────────────────────────────────────────────
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // ── Parse body ──────────────────────────────────────────────────────────────
  const { name, email, message } = req.body || {};

  // ── Server-side validation ──────────────────────────────────────────────────
  const errors = [];

  if (!name || typeof name !== "string" || name.trim().length < 2) {
    errors.push({ field: "name", message: "Name must be at least 2 characters" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email.trim())) {
    errors.push({ field: "email", message: "Must be a valid email address" });
  }

  if (!message || typeof message !== "string" || message.trim().length < 10) {
    errors.push({ field: "message", message: "Message must be at least 10 characters" });
  }

  if (message && message.trim().length > 5000) {
    errors.push({ field: "message", message: "Message must be under 5000 characters" });
  }

  if (errors.length > 0) {
    return res.status(422).json({ error: "Validation failed", details: errors });
  }

  // ── Sanitise values (strip HTML tags) ───────────────────────────────────────
  const sanitise = (str) => str.trim().replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const safeName    = sanitise(name);
  const safeEmail   = email.trim().toLowerCase();
  const safeMessage = sanitise(message);

  // ── Check env vars ──────────────────────────────────────────────────────────
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("Missing EMAIL_USER or EMAIL_PASS environment variables");
    return res.status(500).json({ error: "Server email configuration is missing" });
  }

  // ── Nodemailer transport (created per-invocation — serverless safe) ─────────
  const transporter = nodemailer.createTransport({
    host: "smtp-mail.outlook.com",
    port: 587,
    secure: false, // STARTTLS
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
    tls: {
      ciphers: "SSLv3", // Required for Outlook SMTP compatibility
    },
  });

  const recipient = process.env.EMAIL_TO || process.env.EMAIL_USER;

  const mailOptions = {
    from: `Portfolio Contact <${process.env.EMAIL_USER}>`,  // Outlook dislikes quoted display names
    to: recipient,
    replyTo: safeEmail,
    subject: `💌 New message from ${safeName} — Portfolio`,
    text: [
      `Name:    ${safeName}`,
      `Email:   ${safeEmail}`,
      ``,
      `Message:`,
      safeMessage,
    ].join("\n"),
    html: `
      <div style="font-family:system-ui,sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#7c3aed">New Portfolio Contact</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr>
            <td style="padding:8px;font-weight:bold;width:80px">Name</td>
            <td style="padding:8px">${safeName}</td>
          </tr>
          <tr style="background:#f5f5f5">
            <td style="padding:8px;font-weight:bold">Email</td>
            <td style="padding:8px"><a href="mailto:${safeEmail}">${safeEmail}</a></td>
          </tr>
        </table>
        <h3 style="margin-top:24px;color:#374151">Message</h3>
        <div style="background:#f9fafb;border-left:4px solid #7c3aed;padding:16px;white-space:pre-wrap;border-radius:4px">${safeMessage}</div>
        <p style="margin-top:24px;font-size:12px;color:#9ca3af">Sent from satyam-kathait.vercel.app via Outlook SMTP</p>
      </div>
    `,
  };

  // ── Send ────────────────────────────────────────────────────────────────────
  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ message: "Message sent successfully!" });
  } catch (err) {
    console.error("Nodemailer error:", err.message);
    return res.status(500).json({ error: "Failed to send message. Please try again later." });
  }
}
