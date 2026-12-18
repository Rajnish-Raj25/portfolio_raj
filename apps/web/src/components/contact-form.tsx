"use client";

import { ArrowUpRight, LoaderCircle } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

type SubmissionState =
  | "idle"
  | "loading"
  | "success"
  | "error"
  | "rate-limited";

type SubmissionAttempt = { fingerprint: string; idempotencyKey: string };

const apiBaseUrl =
  (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1")
    .replace(/\/+$/, "");

function createIdempotencyKey(): string {
  if (typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export function ContactForm({ email }: { email: string }) {
  const [submissionState, setSubmissionState] =
    useState<SubmissionState>("idle");
  const submissionAttempt = useRef<SubmissionAttempt | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState("loading");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      company: String(formData.get("company") ?? "").trim() || undefined,
      inquiryType: String(formData.get("inquiryType") ?? ""),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    const fingerprint = JSON.stringify(payload);
    if (submissionAttempt.current?.fingerprint !== fingerprint) {
      submissionAttempt.current = {
        fingerprint,
        idempotencyKey: createIdempotencyKey(),
      };
    }

    try {
      const response = await fetch(`${apiBaseUrl}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Idempotency-Key": submissionAttempt.current.idempotencyKey,
        },
        body: JSON.stringify(payload),
      });

      if (response.status === 429) {
        setSubmissionState("rate-limited");
        return;
      }

      if (!response.ok) {
        throw new Error(`Contact submission failed with status ${response.status}`);
      }

      form.reset();
      submissionAttempt.current = null;
      setSubmissionState("success");
    } catch (error) {
      console.error("Unable to submit contact form.", error);
      setSubmissionState("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div aria-hidden="true" className="honeypot-field">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          tabIndex={-1}
          type="text"
        />
      </div>
      <div className="form-field-grid">
        <label className="form-field">
          <span>Name</span>
          <input
            autoComplete="name"
            maxLength={120}
            name="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className="form-field">
          <span>Email</span>
          <input
            autoComplete="email"
            maxLength={254}
            name="email"
            placeholder="you@example.com"
            required
            type="email"
          />
        </label>
      </div>
      <div className="form-field-grid">
        <label className="form-field">
          <span>Company <span className="optional-label">Optional</span></span>
          <input
            autoComplete="organization"
            maxLength={180}
            name="company"
            placeholder="Company or team"
          />
        </label>
        <label className="form-field">
          <span>Inquiry type</span>
          <select defaultValue="" name="inquiryType" required>
            <option disabled value="">
              Choose a topic
            </option>
            <option value="opportunity">Role or opportunity</option>
            <option value="collaboration">Project collaboration</option>
            <option value="question">General question</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>
      <label className="form-field">
        <span>Subject</span>
        <input
          maxLength={200}
          name="subject"
          placeholder="What would you like to discuss?"
          required
        />
      </label>
      <label className="form-field">
        <span>Message</span>
        <textarea
          maxLength={5000}
          minLength={10}
          name="message"
          placeholder="Share a little context..."
          required
          rows={5}
        />
      </label>
      <div className="form-submit-row">
        <button
          className="button-primary"
          disabled={submissionState === "loading"}
          type="submit"
        >
          {submissionState === "loading" ? (
            <>
              <LoaderCircle aria-hidden="true" className="loading-icon" size={15} />
              Sending...
            </>
          ) : (
            <>
              Send message <ArrowUpRight aria-hidden="true" size={15} />
            </>
          )}
        </button>
        <span aria-live="polite" className="form-status" role="status">
          {submissionState === "success"
            ? "Thanks — your message was sent."
            : null}
          {submissionState === "error" ? (
            <>
              Message could not be sent. Please{" "}
              <a href={`mailto:${email}`}>email me directly</a>.
            </>
          ) : null}
          {submissionState === "rate-limited"
            ? "Too many attempts. Please wait a few minutes and try again."
            : null}
        </span>
      </div>
      <p className="form-privacy-note">
        Your details are used only to respond to your inquiry.
      </p>
    </form>
  );
}
