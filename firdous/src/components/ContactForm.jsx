"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setError(json.error || "Something went wrong. Try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("sent");
    } catch {
      setError("Network problem. Check your connection and try again.");
      setStatus("error");
    }
  }

  const field =
    "mt-2 w-full rounded-md border border-line bg-surface px-4 py-3 outline-none transition-colors focus:border-accent";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <label className="block font-medium">
        Name
        <input name="name" type="text" required autoComplete="name" className={field} />
      </label>

      <label className="block font-medium">
        Email
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>

      <label className="block font-medium">
        Message
        <textarea name="message" rows={5} required maxLength={2000} className={field} />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-md bg-accent px-6 py-3 font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      <p role="status" className="min-h-6">
        {status === "sent" && <span className="text-accent">Message sent. I&apos;ll reply soon.</span>}
        {status === "error" && <span className="text-red-500">{error}</span>}
      </p>
    </form>
  );
}
