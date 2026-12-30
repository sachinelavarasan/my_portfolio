import { NextRequest } from "next/server";

import { profile } from "../../../../constants/constants";
import { ApiResult, errorResult, withRateLimit } from "../../../../lib/api";

const MAX_BODY = 10_000;
const LIMITS = { name: 80, email: 254, message: 2000 };
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

// Best effort: each serverless instance has its own memory, so this slows abuse rather than stopping it.
const MAX_PER_IP = 3;
const IP_WINDOW_MS = 60 * 60 * 1000;
const sentByIp = new Map<string, number[]>();

const clientIp = (req: NextRequest) =>
  req.headers.get("x-nf-client-connection-ip") ??
  req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
  "unknown";

const recentSends = (ip: string, now: number) => {
  for (const [key, times] of sentByIp) {
    const recent = times.filter((t) => now - t < IP_WINDOW_MS);
    if (recent.length) sentByIp.set(key, recent);
    else sentByIp.delete(key);
  }
  return sentByIp.get(ip) ?? [];
};

// Blocks other websites from posting through a visitor's browser. Tools like curl send no Origin.
const isCrossSite = (req: NextRequest) => {
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    return new URL(origin).host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"));
  } catch {
    return true;
  }
};

const validate = (input: Record<string, unknown>) => {
  const read = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");
  const values = {
    name: read("name").replace(/\s+/g, " "),
    email: read("email"),
    message: read("message"),
  };
  const fields: Record<string, string> = {};
  if (!values.name) fields.name = "Name is required.";
  else if (values.name.length > LIMITS.name) fields.name = `Use at most ${LIMITS.name} characters.`;
  if (values.email.length > LIMITS.email || !EMAIL.test(values.email))
    fields.email = "Enter a valid email address.";
  if (values.message.length < 10) fields.message = "Write at least 10 characters.";
  else if (values.message.length > LIMITS.message)
    fields.message = `Use at most ${LIMITS.message} characters.`;
  return { values, fields };
};

const handle = async (req: NextRequest): Promise<ApiResult> => {
  if (isCrossSite(req)) return errorResult(403, "Cross-site requests are not allowed.");

  const raw = await req.text();
  if (raw.length > MAX_BODY) return errorResult(413, "Request body is too large.");

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return errorResult(400, "Body must be valid JSON.");
  }
  if (!input || typeof input !== "object" || Array.isArray(input))
    return errorResult(400, "Body must be a JSON object.");

  const data = input as Record<string, unknown>;
  // Honeypot: the form hides this field, so only bots fill it in.
  if (data.website) return errorResult(400, "Message rejected.");

  const { values, fields } = validate(data);
  if (Object.keys(fields).length) return errorResult(400, "Validation failed.", { fields });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to)
    return errorResult(503, `Message not sent: email delivery isn't set up. Please write to ${profile.email}.`);

  const ip = clientIp(req);
  const now = Date.now();
  const recent = recentSends(ip, now);
  if (recent.length >= MAX_PER_IP) {
    const retryAfter = Math.ceil((recent[0] + IP_WINDOW_MS - now) / 1000);
    return {
      ...errorResult(429, "You've sent several messages already. Please try again later.", { retryAfter }),
      headers: { "Retry-After": String(retryAfter) },
    };
  }
  // Reserve the slot before sending so parallel requests can't slip past the limit.
  sentByIp.set(ip, [...recent, now]);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `Portfolio message from ${values.name}`,
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Resend responded ${res.status}`);
  } catch (err) {
    console.error("contact: delivery failed:", err instanceof Error ? err.message : err);
    const slots = sentByIp.get(ip) ?? [];
    const index = slots.indexOf(now);
    if (index >= 0) sentByIp.set(ip, slots.filter((_, i) => i !== index));
    return errorResult(502, `Message not sent: the email service failed. Please write to ${profile.email}.`);
  }

  return { status: 202, body: { data: { status: "accepted", message: "Thanks! Your message is on its way." } } };
};

export const POST = (req: NextRequest) => withRateLimit(req, () => handle(req));
