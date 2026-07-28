import { Router } from "express";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isEmailConfigured, sendContactEmail } from "../lib/mailer.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const messagesFile = path.join(__dirname, "..", "data", "messages.json");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const router = Router();

router.post("/", async (req, res) => {
  const { name, email, message } = req.body ?? {};

  const errors = {};
  if (!name || typeof name !== "string" || !name.trim()) {
    errors.name = "Name is required.";
  }
  if (!email || typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
    errors.email = "A valid email address is required.";
  }
  if (!message || typeof message !== "string" || !message.trim()) {
    errors.message = "Message is required.";
  } else if (message.trim().length > 5000) {
    errors.message = "Message is too long (max 5000 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  const submission = {
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString(),
  };

  try {
    if (isEmailConfigured) {
      await sendContactEmail(submission);
    } else {
      await appendMessageToFile(submission);
    }
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Failed to process contact submission:", err);
    return res.status(500).json({
      success: false,
      errors: { form: "Something went wrong while sending your message. Please try again later." },
    });
  }
});

async function appendMessageToFile(submission) {
  let existing = [];
  try {
    const raw = await fs.readFile(messagesFile, "utf-8");
    existing = JSON.parse(raw);
  } catch {
    existing = [];
  }
  existing.push(submission);
  await fs.writeFile(messagesFile, JSON.stringify(existing, null, 2), "utf-8");
}

export default router;
