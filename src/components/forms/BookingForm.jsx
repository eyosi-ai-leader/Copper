"use client";
import { useEffect, useState } from "react";

const times = ["5:00 pm", "6:00 pm", "7:00 pm", "8:00 pm", "9:00 pm"];
const guests = ["2", "3", "4", "5–8"];
const areas = ["Cocktail room", "Taproom", "Patio"];

const input = "w-full rounded-lg border border-line bg-bg px-3 py-3 text-ink";

function Field({ label, error, className = "", children }) {
  return (
    <label className={`grid gap-1.5 text-sm font-medium ${className}`}>
      {label}
      {children}
      {error && <span className="text-[13px] font-normal text-accent">{error}</span>}
    </label>
  );
}

export default function BookingForm() {
  const [state, setState] = useState({ loading: false, ok: false, message: "", errors: {} });
  const [today, setToday] = useState(undefined);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ loading: true, ok: false, message: "", errors: {} });
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setState({ loading: false, ok: json.ok, message: json.message, errors: json.errors || {} });
      if (json.ok) form.reset();
    } catch {
      setState({ loading: false, ok: false, message: "Something went wrong. Please try again.", errors: {} });
    }
  }

  const { errors } = state;
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4 rounded-2xl border border-line bg-card p-7 sm:grid-cols-2">
      <Field label="Name" error={errors.name}>
        <input name="name" autoComplete="name" required className={input} />
      </Field>
      <Field label="Phone or email" error={errors.contact}>
        <input name="contact" required className={input} />
      </Field>
      <Field label="Date" error={errors.date}>
        <input type="date" name="date" min={today} required className={input} />
      </Field>
      <Field label="Time" error={errors.time}>
        <select name="time" className={input}>{times.map((t) => <option key={t}>{t}</option>)}</select>
      </Field>
      <Field label="Guests" error={errors.guests}>
        <select name="guests" className={input}>{guests.map((g) => <option key={g}>{g}</option>)}</select>
      </Field>
      <Field label="Seating" error={errors.area}>
        <select name="area" className={input}>{areas.map((a) => <option key={a}>{a}</option>)}</select>
      </Field>
      <Field label="Notes" className="sm:col-span-2">
        <textarea name="notes" rows={2} placeholder="Allergies, birthdays, high chairs" className={input} />
      </Field>

      <button
        type="submit"
        disabled={state.loading}
        className="rounded-full bg-lime px-6 py-3 font-semibold text-plum hover:brightness-110 disabled:opacity-60 sm:col-span-2"
      >
        {state.loading ? "Sending…" : "Request booking"}
      </button>

      {state.message && (
        <p
          role="status"
          className={`rounded-lg p-3.5 font-medium sm:col-span-2 ${state.ok ? "bg-[#2fd48c] text-plum" : "bg-accent/15 text-accent"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}