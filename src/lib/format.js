export function money(n) {
  return `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// reads the parts straight from the string, so the day never shifts with time zones
export function eventDate(iso) {
  const [, m, d] = iso.split("-").map(Number);
  return { day: d, month: MONTHS[m - 1] };
}

export function formatDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(Math.floor(s / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`;
}