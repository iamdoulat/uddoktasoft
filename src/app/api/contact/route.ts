import { NextResponse } from "next/server";
import {
  createCaptchaChallenge,
  verifyCaptchaChallenge,
} from "@/lib/contact-captcha";
import {
  checkRateLimit,
  dispatchFormSubmission,
  EMAIL_REGEX,
  escapeHtml,
  getClientIp,
  subscribeToVboutForm,
} from "@/lib/form-delivery";

interface ContactRequestBody {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  topic?: unknown;
  selectedProduct?: unknown;
  message?: unknown;
  website_url?: unknown;
  captchaToken?: unknown;
  captchaAnswer?: unknown;
}

function normalizeField(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

export async function GET(request: Request) {
  const clientIp = getClientIp(request);
  const rate = checkRateLimit(`contact-challenge:${clientIp}`, 30, 5 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many challenge requests. Please wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSeconds) } }
    );
  }

  const challenge = createCaptchaChallenge();
  return NextResponse.json(
    { ok: true, challenge },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  );
}

export async function POST(request: Request) {
  let body: ContactRequestBody;
  try {
    body = (await request.json()) as ContactRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Silent honeypot check for automated spam bots
  if (typeof body.website_url === "string" && body.website_url.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      referenceId: "UDS-RECEIVED",
      message: "Your inquiry has been received.",
    });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(`contact:${clientIp}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const name = normalizeField(body.name, 120);
  const email = normalizeField(body.email, 160);
  const company = normalizeField(body.company, 140);
  const topic = normalizeField(body.topic, 140) || "General Inquiry";
  const selectedProduct = normalizeField(body.selectedProduct, 100);
  const message = normalizeField(body.message, 2500);
  const captchaToken = normalizeField(body.captchaToken, 512);
  const captchaAnswer = normalizeField(body.captchaAnswer, 64);

  if (name.length < 2) {
    return NextResponse.json(
      { error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return NextResponse.json(
      { error: "Please share at least 10 characters about your project or demo request." },
      { status: 400 }
    );
  }

  const captchaCheck = verifyCaptchaChallenge(captchaToken, captchaAnswer);
  if (!captchaCheck.valid) {
    return NextResponse.json(
      { error: captchaCheck.reason, captchaFailed: true },
      { status: 400 }
    );
  }

  const html = `
    <h2>New Uddokta Soft Website Inquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p>
    <p><strong>Topic:</strong> ${escapeHtml(topic)}</p>
    <p><strong>Selected Product / Service:</strong> ${escapeHtml(selectedProduct || "General / Custom Project")}</p>
    <hr />
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
  `;

  const text = [
    "New Uddokta Soft Website Inquiry",
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || "Not provided"}`,
    `Topic: ${topic}`,
    `Product / Service: ${selectedProduct || "General / Custom Project"}`,
    "",
    message,
  ].join("\n");

  try {
    const [result, vboutSubscribed] = await Promise.all([
      dispatchFormSubmission({
        subject: `[Uddokta Soft] ${topic} — ${name}`,
        html,
        text,
        replyTo: email,
        payload: {
          type: "contact-inquiry",
          name,
          email,
          company,
          topic,
          selectedProduct,
          message,
        },
        localFile: "inquiries.ndjson",
      }),
      subscribeToVboutForm({ name, email }).catch((vboutErr) => {
        console.error("VBOUT auto-subscribe failed:", vboutErr);
        return false;
      }),
    ]);

    return NextResponse.json({
      ok: true,
      referenceId: result.referenceId,
      channel: result.channel,
      vboutSubscribed,
      message: "Your inquiry has been submitted to the Uddokta Soft team.",
    });
  } catch (err) {
    console.error("Contact delivery failed:", err);
    return NextResponse.json(
      {
        error:
          "Unable to dispatch your inquiry automatically right now. Please email sales@uddoktasoft.com directly.",
      },
      { status: 503 }
    );
  }
}
