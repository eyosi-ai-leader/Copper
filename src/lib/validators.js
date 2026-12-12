export function isEmail(value) {
  return typeof value === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isPhone(value) {
  return typeof value === "string" && value.replace(/\D/g, "").length >= 7;
}

const AREAS = ["Cocktail room", "Taproom", "Patio"];
const GUESTS = ["2", "3", "4", "5–8"];

// returns an object of field errors; empty object means valid
export function validateBooking(b) {
  const errors = {};
  if (!b?.name || b.name.trim().length < 2) errors.name = "Enter your name.";
  if (!isEmail(b?.contact) && !isPhone(b?.contact)) errors.contact = "Enter a valid phone number or email.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b?.date || "")) errors.date = "Choose a date.";
  else if (b.date < new Date().toISOString().slice(0, 10)) errors.date = "Choose a date in the future.";
  if (!b?.time) errors.time = "Choose a time.";
  if (!GUESTS.includes(b?.guests)) errors.guests = "Choose the number of guests.";
  if (!AREAS.includes(b?.area)) errors.area = "Choose a seating area.";
  return errors;
}