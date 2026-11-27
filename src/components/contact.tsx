"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Copy, Send } from "lucide-react";
import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { profile } from "@/data/portfolio";
import { contactSchema, type ContactFields } from "@/lib/contact";

type Turnstile = {
  render: (
    element: HTMLElement,
    options: Record<string, string | ((token: string) => void)>,
  ) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

export function CopyEmail() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <button
      className="icon-button"
      type="button"
      aria-label="Copy email address"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setStatus("Email copied");
        } catch {
          setStatus("Copy unavailable");
        }
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setStatus(""), 2500);
      }}
    >
      {status === "Email copied" ? <Check size={16} /> : <Copy size={16} />}
      <span className={status ? "copy-feedback" : "sr-only"} role="status">
        {status}
      </span>
    </button>
  );
}

export function ContactForm({ siteKey }: { siteKey?: string }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFields>({ resolver: zodResolver(contactSchema) });
  const [token, setToken] = useState("");
  const [feedback, setFeedback] = useState("");
  const [verificationError, setVerificationError] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);

  const renderWidget = useCallback(() => {
    if (
      !siteKey ||
      !container.current ||
      !window.turnstile ||
      widget.current !== null
    )
      return;
    widget.current = window.turnstile.render(container.current, {
      sitekey: siteKey,
      action: "portfolio_contact",
      theme: "auto",
      size: "flexible",
      callback: (value) => {
        setToken(value);
        setVerificationError(false);
      },
      "expired-callback": () => setToken(""),
      "error-callback": () => {
        setToken("");
        setVerificationError(true);
      },
    });
  }, [siteKey]);

  useEffect(
    () => () => {
      if (widget.current !== null) window.turnstile?.remove(widget.current);
      widget.current = null;
    },
    [],
  );

  async function submit(fields: ContactFields) {
    if (!siteKey || !token) return;
    setFeedback("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, token }),
      });
      const result = await response.json();
      setFeedback(result.message);
      if (response.ok) reset();
    } catch {
      setFeedback(
        "Could not submit your message. Please try again or email me directly.",
      );
    } finally {
      setToken("");
      if (widget.current !== null) window.turnstile?.reset(widget.current);
    }
  }

  return (
    <form
      className="contact-form panel"
      onSubmit={handleSubmit(submit)}
      noValidate
      aria-label="Send a message"
    >
      <h3>Send a message</h3>
      {!siteKey && (
        <p className="form-note" id="form-offline">
          The form is currently offline. Please email me directly.
        </p>
      )}
      <fieldset
        disabled={!siteKey || isSubmitting}
        aria-describedby={!siteKey ? "form-offline" : undefined}
      >
        <div className="form-row">
          <label htmlFor="contact-name">
            Name
            <input
              id="contact-name"
              autoComplete="name"
              maxLength={100}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <small id="name-error">{errors.name.message}</small>
            )}
          </label>
          <label htmlFor="contact-email">
            Email
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              maxLength={254}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <small id="email-error">{errors.email.message}</small>
            )}
          </label>
        </div>
        <label htmlFor="contact-subject">
          Subject
          <input
            id="contact-subject"
            maxLength={140}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
            {...register("subject")}
          />
          {errors.subject && (
            <small id="subject-error">{errors.subject.message}</small>
          )}
        </label>
        <label htmlFor="contact-message">
          Message
          <textarea
            id="contact-message"
            rows={4}
            maxLength={2000}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <small id="message-error">{errors.message.message}</small>
          )}
        </label>
        {siteKey && (
          <>
            <div ref={container} />
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
              strategy="lazyOnload"
              onReady={renderWidget}
              onError={() => setVerificationError(true)}
            />
          </>
        )}
        {verificationError && (
          <p className="form-note" role="status">
            Verification is unavailable. Please email me directly.
          </p>
        )}
        <button
          className="button button-primary"
          disabled={!token || isSubmitting}
          type="submit"
        >
          <Send size={16} /> {isSubmitting ? "Sending…" : "Send message"}
        </button>
      </fieldset>
      <p className="form-feedback" role="status">
        {feedback}
      </p>
    </form>
  );
}
