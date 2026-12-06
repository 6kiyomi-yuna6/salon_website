import type { BookingFormErrors, BookingFormValues, BookingRequest } from "../data/booking";

const INDIAN_MOBILE = /^(?:\+91|91|0)?[6-9]\d{9}$/;

export function localTodayIso(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

export function isFutureOrToday(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return false;
  return isoDate >= localTodayIso();
}

export function isValidIndianMobile(value: string): boolean {
  const compact = value.trim().replace(/[\s-]/g, "");
  return INDIAN_MOBILE.test(compact);
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your mobile number.";
  } else if (!isValidIndianMobile(values.phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number, optionally with +91.";
  }

  if (!values.service) {
    errors.service = "Please select a service.";
  }

  if (!values.preferredDate) {
    errors.preferredDate = "Please choose a preferred date.";
  } else if (!isFutureOrToday(values.preferredDate)) {
    errors.preferredDate = "Please choose today or a future date.";
  }

  return errors;
}

export function formatDisplayDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  if (!year || !month || !day) return isoDate;
  return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Frontend-only booking handler.
 * Swap the body of this function for an API request later without changing the form UI.
 */
export async function submitBookingRequest(
  values: BookingFormValues,
): Promise<BookingRequest> {
  const request: BookingRequest = {
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    service: values.service,
    preferredDate: values.preferredDate,
    preferredTime: values.preferredTime,
    message: values.message.trim(),
    createdAt: new Date().toISOString(),
    status: "demo",
  };

  await new Promise((resolve) => window.setTimeout(resolve, 720));
  return request;
}
