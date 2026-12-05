import nodemailer from "nodemailer";

const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});
const clean = (v) => String(v ?? "").replace(/[\r\n]+/g, " ").trim();

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ ok: true }); // honeypot caught a bot
  if (
    !clean(name) ||
    !/^\S+@\S+\.\S+$/.test(String(email)) ||
    String(message ?? "").trim().length < 5 ||
    String(message).length > 4000
  )
    return res.status(400).json({ error: "Invalid input." });
  try {
    await transport.sendMail({
      from: `"${clean(name).replace(/"/g, "")} via website" <${process.env.SMTP_USER}>`,
      replyTo: String(email),
      to: process.env.MAIL_TO,
      subject: `Website message from ${clean(name)}`,
      text: `${message}\n\nFrom: ${clean(name)} <${email}>`,
    });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(502).json({ error: "Could not send mail." });
  }
}