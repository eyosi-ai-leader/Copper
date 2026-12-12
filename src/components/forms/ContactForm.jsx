"use client";
import { useState } from "react";

const input = "w-full rounded-lg border border-line bg-bg px-3 py-3 text-ink";

export default function ContactForm() {
  const [s, setS] = useState({ loading: false, ok: false, message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setS({ loading: true, ok: false, message: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const j = await res.json();
      setS({ loading: false, ok: j.ok, message: j.message });
      if (j.ok) form.reset();
    } catch {
      setS({ loading: false, ok: false, message: "Something went wrong. Please try again." });
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <label className="grid gap-1.5 text-sm font-medium">Name<input name="name" required className={input} /></label>
      <label className="grid gap-1.5 text-sm font-medium">Email<input type="email" name="email" required className={input} /></label>
      <label className="grid gap-1.5 text-sm font-medium">Message<textarea name="message" rows={5} required className={input} /></label>
      <button disabled={s.loading} className="rounded-full bg-lime px-6 py-3 font-semibold text-plum disabled:opacity-60">
        {s.loading ? "Sending…" : "Send message"}
      </button>
      {s.message && <p role="status" className={s.ok ? "font-medium" : "text-accent"}>{s.message}</p>}
    </form>
  );
}