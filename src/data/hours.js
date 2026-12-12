// open/close are 24-hour numbers. A close above 24 means after midnight (25 = 1 am).
export const hours = [
  { day: 0, name: "Sunday",    open: 12,   close: 22 },
  { day: 1, name: "Monday",    open: null, close: null }, // closed
  { day: 2, name: "Tuesday",   open: 16,   close: 23 },
  { day: 3, name: "Wednesday", open: 16,   close: 23 },
  { day: 4, name: "Thursday",  open: 16,   close: 24 },
  { day: 5, name: "Friday",    open: 14,   close: 25 },
  { day: 6, name: "Saturday",  open: 12,   close: 25 },
];

export const happyHour = { days: [2, 3, 4, 5], start: 16, end: 18 };