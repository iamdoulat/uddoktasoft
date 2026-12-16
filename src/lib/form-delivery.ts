import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { SITE_CONFIG } from "@/lib/seo";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rateLimitStore = new Map<string, number[]>();

export type DeliveryChannel = "resend" | "webhook" | "local-queue";

export interface DeliveryResult {
  channel: DeliveryChannel;
  referenceId: string;
}

export function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function checkRateLimit(
  key: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(key) ?? []).filter(
    (ts) => now - ts < windowMs
  );

  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((windowMs - (now - oldest)) / 1000)
    );
    rateLimitStore.set(key, timestamps);
    return { allowed: false, retryAfterSeconds };
  }

  timestamps.push(now);
  rateLimitStore.set(key, timestamps);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidHttpsUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

async function deliverViaResend({
  subject,
  html,
  text,
  replyTo,
}: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return false;

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Uddokta Soft <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject,
      html,
      text,
      ...(replyTo ? { reply_to: replyTo } : {}),
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend API error (${res.status}): ${errText}`);
  }
  return true;
}

async function deliverViaWebhook(payload: Record<string, unknown>): Promise<boolean> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl || !isValidHttpsUrl(webhookUrl)) return false;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    throw new Error(`Webhook delivery error (${res.status})`);
  }
  return true;
}

async function persistLocalSubmission(
  fileName: string,
  payload: Record<string, unknown>
): Promise<void> {
  const dataDir = path.join(process.cwd(), ".data");
  await mkdir(dataDir, { recursive: true });
  const targetPath = path.join(dataDir, fileName);
  await appendFile(targetPath, `${JSON.stringify(payload)}\n`, "utf8");
}

export async function subscribeToVboutForm({
  name = "",
  email,
}: {
  name?: string;
  email: string;
}): Promise<boolean> {
  const cleanEmail = email.trim();
  if (!EMAIL_REGEX.test(cleanEmail)) return false;

  const parts = name.trim().split(/\s+/).filter(Boolean);
  const firstName = parts[0] ?? "";
  const lastName = parts.length > 1 ? parts.slice(1).join(" ") : "";

  const formData = new FormData();
  if (firstName) {
    formData.append("vbout_EmbedForm[field][806316]", firstName);
  }
  if (lastName) {
    formData.append("vbout_EmbedForm[field][806317]", lastName);
  }
  formData.append("vbout_EmbedForm[field][806318]", cleanEmail);
  formData.append("_format", "json");

  const res = await fetch(
    "https://www.vbt.io/embedcode/submit/203563/?_format=json&vbtlng=en",
    {
      method: "POST",
      headers: {
        Origin: "https://uddoktasoft.com",
        Referer: "https://uddoktasoft.com/contact",
      },
      body: formData,
      signal: AbortSignal.timeout(6000),
    }
  );

  if (!res.ok) {
    throw new Error(`VBOUT submit failed (${res.status})`);
  }

  try {
    const json = (await res.json()) as { status?: string };
    return json.status === "success" || res.ok;
  } catch {
    return res.ok;
  }
}

/**
 * Dispatches a form submission to configured providers (Resend email and/or HTTPS webhook)
 * or persists cleanly to `.data/<localFile>` when no external provider key is configured yet.
 */
export async function dispatchFormSubmission({
  subject,
  html,
  text,
  replyTo,
  payload,
  localFile,
}: {
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  payload: Record<string, unknown>;
  localFile: string;
}): Promise<DeliveryResult> {
  const referenceId = `UDS-${Date.now().toString(36).toUpperCase()}`;
  const enrichedPayload = {
    ...payload,
    referenceId,
    submittedAt: new Date().toISOString(),
  };

  let sentChannel: DeliveryChannel | null = null;

  try {
    if (await deliverViaResend({ subject, html, text, replyTo })) {
      sentChannel = "resend";
    }
  } catch (err) {
    console.error("Resend delivery failed, falling back:", err);
  }

  try {
    if (await deliverViaWebhook(enrichedPayload)) {
      sentChannel = sentChannel ?? "webhook";
    }
  } catch (err) {
    console.error("Webhook delivery failed, falling back:", err);
  }

  if (sentChannel) {
    return { channel: sentChannel, referenceId };
  }

  await persistLocalSubmission(localFile, enrichedPayload);
  return { channel: "local-queue", referenceId };
}
