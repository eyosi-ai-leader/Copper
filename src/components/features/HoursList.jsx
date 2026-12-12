"use client";
import { useEffect, useState } from "react";
import { hours } from "@/data/hours";
import { formatHour } from "@/lib/hours";

const order = [1, 2, 3, 4, 5, 6, 0]; // Monday first

export default function HoursList() {
  const [today, setToday] = useState(null);
  useEffect(() => setToday(new Date().getDay()), []);

  return (
    <ul className="mt-7">
      {order.map((d) => {
        const h = hours[d];
        return (
          <li
            key={d}
            className={`flex justify-between border-b border-line py-3 ${today === d ? "font-semibold text-accent" : ""}`}
          >
            <span>{h.name}</span>
            <span>{h.open === null ? "Closed" : `${formatHour(h.open)} – ${formatHour(h.close)}`}</span>
          </li>
        );
      })}
    </ul>
  );
}