"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus({ type: "loading", message: "" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setStatus({ type: data.ok ? "ok" : "error", message: data.message });
      if (data.ok) e.target.reset();
    } catch {
      setStatus({ type: "error", message: "Something went wrong. Please try again." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-wrap gap-2">
      <input
        type="email"
        name="email"
        required
        placeholder="you@example.com"
        aria-label="Email address"
        className="min-w-[180px] flex-1 rounded-lg border border-cream/30 bg-white/10 px-3 py-3 text-cream placeholder:text-cream/50"
      />
      <button
        type="submit"
        disabled={status.type === "loading"}
        className="rounded-full bg-lime px-6 py-3 font-semibold text-plum hover:brightness-110 disabled:opacity-60"
      >
        {status.type === "loading" ? "Sending…" : "Sign up"}
      </button>
      {status.message && (
        <p role="status" className={`w-full ${status.type === "ok" ? "text-lime" : "text-pink"}`}>
          {status.message}
        </p>
      )}
    </form>
  );
}