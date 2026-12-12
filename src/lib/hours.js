import { hours } from "@/data/hours";

export function formatHour(h) {
  const x = h % 24;
  const suffix = x >= 12 ? "pm" : "am";
  return `${x % 12 || 12} ${suffix}`;
}

export function getOpenStatus(now = new Date()) {
  const d = now.getDay();
  const h = now.getHours() + now.getMinutes() / 60;
  const today = hours[d];
  const prev = hours[(d + 6) % 7];

  // still open from yesterday's late night?
  if (prev.open !== null && prev.close > 24 && h < prev.close - 24) {
    return { isOpen: true, label: `Open now until ${formatHour(prev.close)}` };
  }
  // open today?
  if (today.open !== null && h >= today.open && h < today.close) {
    return { isOpen: true, label: `Open now until ${formatHour(today.close)}` };
  }
  // opens later today?
  if (today.open !== null && h < today.open) {
    return { isOpen: false, label: `Closed now. Opens today at ${formatHour(today.open)}` };
  }
  // find the next open day
  for (let i = 1; i <= 7; i++) {
    const next = hours[(d + i) % 7];
    if (next.open !== null) {
      const when = i === 1 ? "tomorrow" : next.name;
      return { isOpen: false, label: `Closed now. Opens ${when} at ${formatHour(next.open)}` };
    }
  }
  return { isOpen: false, label: "Closed" };
}