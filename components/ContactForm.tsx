"use client";

import { FormEvent, useState } from "react";

import { API_URL } from "@/lib/api";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(`${API_URL}/posts/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: `Message from ${name} (${email})`,
          body: message,
          userId: 1,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass =
    "w-full rounded-lg border border-line bg-white p-3 outline-none focus:border-brand";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-card border border-line bg-surface p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium">
          Name
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
            className={`mt-1 ${fieldClass}`}
          />
        </label>

        <label className="block text-sm font-medium">
          Email
          <input
            required
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={`mt-1 ${fieldClass}`}
          />
        </label>
      </div>

      <label className="block text-sm font-medium">
        Message
        <textarea
          required
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Your message..."
          className={`mt-1 min-h-32 ${fieldClass}`}
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="text-sm font-medium text-green-600" role="status">
          ✓ Your message was sent. Thank you!
        </p>
      )}

      {status === "error" && (
        <p className="text-sm font-medium text-danger" role="alert">
          Could not send the message. Please try again.
        </p>
      )}
    </form>
  );
}