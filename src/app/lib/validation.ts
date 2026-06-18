import { addBusinessDays, format, startOfDay } from "date-fns";

export function normalizeEmail(email?: string) {
  return email?.trim().toLowerCase() ?? "";
}

export function normalizePhone(phone?: string) {
  const digits = phone?.replace(/\D/g, "") ?? "";
  if (!digits) {
    return "";
  }

  if (digits.startsWith("0")) {
    return `+27${digits.slice(1)}`;
  }

  if (digits.startsWith("27")) {
    return `+${digits}`;
  }

  return phone?.trim() ?? "";
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone: string) {
  return /^\+?\d{10,15}$/.test(phone);
}

export function nextBusinessDay(date = new Date()) {
  return startOfDay(addBusinessDays(date, 1));
}

export function minCollectionDateValue(date = new Date()) {
  return format(nextBusinessDay(date), "yyyy-MM-dd");
}
