import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";
import { contactConfig } from "@/lib/contact-config";
import { z } from "zod";

const submissionSchema = contactSchema.extend({
  token: z.string().min(1).max(2048),
});
const maxBody = 16 * 1024;

function error(message: string, status: number) {
  return NextResponse.json({ message }, { status });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const decoder = new TextDecoder();
  let length = 0;
  let body = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBody) {
        await reader.cancel();
        throw new RangeError("Request body limit exceeded");
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }

  return JSON.parse(body + decoder.decode());
}

export async function POST(request: Request) {
  const config = contactConfig();
  if (!config)
    return error("The contact form is offline. Please email me directly.", 503);
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return error("Submit the form from the portfolio.", 403);
  if (
    request.headers.get("content-type")?.split(";")[0].trim() !==
    "application/json"
  ) {
    return error("Send a JSON request.", 415);
  }

  let payload: unknown;
  try {
    payload = await readBody(request);
  } catch (cause) {
    return cause instanceof RangeError
      ? error("Message is too large.", 413)
      : error("Invalid request.", 400);
  }

  const result = submissionSchema.safeParse(payload);
  if (!result.success)
    return error("Check the fields and complete the verification.", 400);
  const { token, name, email, subject, message } = result.data;

  try {
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({ secret: config.secret, response: token }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!verification.ok)
      return error(
        "Verification is temporarily unavailable. Please try again.",
        502,
      );
    const check = await verification.json();
    if (check.success !== true || check.action !== "portfolio_contact") {
      return error("Verification expired or failed. Please try again.", 403);
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${config.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: config.from,
        to: [config.to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `From ${name} <${email}>\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok)
      return error(
        "The email service could not accept your message. Please email me directly.",
        502,
      );
    return NextResponse.json({
      message: "Your message was accepted by the email service.",
    });
  } catch {
    return error(
      "The contact service is temporarily unavailable. Please email me directly.",
      502,
    );
  }
}
