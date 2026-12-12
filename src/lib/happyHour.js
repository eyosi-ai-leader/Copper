import { happyHour } from "@/data/hours";

// Returns { active, ms }: time left if happy hour is on, or time until the next one.
export function getHappyHour(now = new Date()) {
  const { days, start, end } = happyHour;

  if (days.includes(now.getDay())) {
    const s = new Date(now);
    s.setHours(start, 0, 0, 0);
    const e = new Date(now);
    e.setHours(end, 0, 0, 0);
    if (now >= s && now < e) return { active: true, ms: e - now };
  }

  for (let i = 0; i <= 7; i++) {
    const t = new Date(now);
    t.setDate(t.getDate() + i);
    t.setHours(start, 0, 0, 0);
    if (days.includes(t.getDay()) && t > now) return { active: false, ms: t - now };
  }
  return null;
}