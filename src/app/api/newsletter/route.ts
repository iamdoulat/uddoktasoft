import { NextResponse } from "next/server";
import {
  checkRateLimit,
  dispatchFormSubmission,
  EMAIL_REGEX,
  escapeHtml,
  getClientIp,
  subscribeToVboutForm,
} from "@/lib/form-delivery";

interface NewsletterRequestBody {
  email?: unknown;
  website_url?: unknown;
}

export async function POST(request: Request) {
  let body: NewsletterRequestBody;
  try {
    body = (await request.json()) as NewsletterRequestBody;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  if (typeof body.website_url === "string" && body.website_url.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Thanks! You're subscribed for updates.",
    });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(`newsletter:${clientIp}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many attempts. Please try again shortly." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  const email =
    typeof body.email === "string" ? body.email.trim().slice(0, 160) : "";

  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  try {
    const [result, vboutSubscribed] = await Promise.all([
      dispatchFormSubmission({
        subject: `[Uddokta Soft] Newsletter Subscription — ${email}`,
        html: `<p>New newsletter subscriber: <strong>${escapeHtml(email)}</strong></p>`,
        text: `New newsletter subscriber: ${email}`,
        replyTo: email,
        payload: {
          type: "newsletter-subscription",
          email,
        },
        localFile: "newsletter.ndjson",
      }),
      subscribeToVboutForm({ email }).catch((vboutErr) => {
        console.error("VBOUT newsletter subscribe failed:", vboutErr);
        return false;
      }),
    ]);

    return NextResponse.json({
      ok: true,
      referenceId: result.referenceId,
      channel: result.channel,
      vboutSubscribed,
      message: "Thanks! You're subscribed for updates.",
    });
  } catch (err) {
    console.error("Newsletter delivery failed:", err);
    return NextResponse.json(
      { error: "Unable to save subscription right now. Please try again later." },
      { status: 503 }
    );
  }
}
