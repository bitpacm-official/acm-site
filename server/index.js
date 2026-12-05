import "dotenv/config";
import express from "express";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json({ limit: "20kb" }));
if (process.env.CORS_ORIGIN) {
  app.use((req, res, next) => {
    res.set({ "Access-Control-Allow-Origin": process.env.CORS_ORIGIN, "Access-Control-Allow-Headers": "Content-Type", "Access-Control-Allow-Methods": "POST,OPTIONS" });
    return req.method === "OPTIONS" ? res.sendStatus(204) : next();
  });
}
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 587), secure: process.env.SMTP_SECURE === "true",
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});
const hits = new Map();
const clean = (v) => String(v ?? "").replace(/[\r\n]+/g, " ").trim();

app.post("/api/contact", async (req, res) => {
  const now = Date.now(), recent = (hits.get(req.ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return res.status(429).json({ error: "Too many messages. Try again later." });
  hits.set(req.ip, [...recent, now]);
  const { name, email, message, website } = req.body || {};
  if (website) return res.json({ ok: true }); // honeypot caught a bot
  if (!clean(name) || !/^\S+@\S+\.\S+$/.test(String(email)) || String(message ?? "").trim().length < 5 || String(message).length > 4000)
    return res.status(400).json({ error: "Invalid input." });
  try {
    await transport.sendMail({
      from: `"${clean(name).replace(/"/g, "")} via website" <${process.env.SMTP_USER}>`,
      replyTo: String(email), to: process.env.MAIL_TO,
      subject: `Website message from ${clean(name)}`, text: `${message}\n\nFrom: ${clean(name)} <${email}>`,
    });
    res.json({ ok: true });
  } catch (err) { console.error(err); res.status(502).json({ error: "Could not send mail." }); }
});
app.listen(process.env.PORT || 3001, () => console.log("Mail server on port", process.env.PORT || 3001));
