import { hairStudio, nailStudio, skinAndBeauty } from "./services";

/**
 * Appointment form configuration.
 * Time values are preferred request slots for the demo form — not published salon hours.
 * Replace this list when real availability is known.
 */
export const preferredTimeSlots = [
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
] as const;

export type BookingServiceGroup = {
  label: string;
  options: string[];
};

export const bookingServiceGroups: BookingServiceGroup[] = [
  {
    label: "Hair Studio",
    options: ["Hair Studio", ...hairStudio.map((item) => item.name)],
  },
  {
    label: "Skin & Beauty",
    options: ["Skin & Beauty", ...skinAndBeauty.map((item) => item.name)],
  },
  {
    label: "Nail Studio",
    options: ["Nail Studio", ...nailStudio.map((item) => item.name)],
  },
];

export type BookingRequest = {
  fullName: string;
  phone: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  createdAt: string;
  status: "demo";
};

export const emptyBookingForm = {
  fullName: "",
  phone: "",
  service: "",
  preferredDate: "",
  preferredTime: "",
  message: "",
};

export type BookingFormValues = typeof emptyBookingForm;
export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;
