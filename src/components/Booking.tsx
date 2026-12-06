import { useMemo, useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  bookingServiceGroups,
  emptyBookingForm,
  preferredTimeSlots,
  type BookingFormErrors,
  type BookingFormValues,
  type BookingRequest,
} from "../data/booking";
import {
  formatDisplayDate,
  localTodayIso,
  submitBookingRequest,
  validateBookingForm,
} from "../lib/booking";
import { MagneticButton } from "./MagneticButton";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-xs text-[#8a3b48]">
      {message}
    </p>
  );
}

export function Booking() {
  const minDate = useMemo(() => localTodayIso(), []);
  const [values, setValues] = useState<BookingFormValues>(emptyBookingForm);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [loading, setLoading] = useState(false);
  const [request, setRequest] = useState<BookingRequest | null>(null);

  const update = (field: keyof BookingFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateBookingForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    try {
      const created = await submitBookingRequest(values);
      setRequest(created);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setValues(emptyBookingForm);
    setErrors({});
    setRequest(null);
  };

  return (
    <section
      id="booking"
      className="relative overflow-hidden bg-grad-booking px-5 py-28 text-ivory md:px-12 lg:py-36"
    >
      <div className="section-blend section-blend-top bg-gradient-to-b from-[#e8d6c5] to-transparent opacity-70" />
      <p
        aria-hidden
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 font-serif text-[28vw] italic leading-none text-ivory/[0.04]"
      >
        Atelier
      </p>

      <div className="relative mx-auto max-w-[980px]">
        <div className="text-center">
          <motion.p
            className="text-[11px] uppercase tracking-[0.4em] text-gold"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Reservations
          </motion.p>
          <motion.h2
            className="mt-8 font-serif text-4xl leading-[0.95] text-ivory md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            YOUR MOMENT OF
            <em className="mt-2 block font-normal text-coral">BEAUTY AWAITS.</em>
          </motion.h2>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-champagne md:text-base">
            Take a little time for yourself. Tell us what you need, choose your
            preferred date, and let us take care of the rest.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {request ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mx-auto mt-14 max-w-2xl rounded-[1.6rem] border border-ivory/15 bg-ivory px-6 py-10 text-center text-plum shadow-[0_30px_80px_rgba(51,37,34,0.28)] md:px-12"
            >
              <p className="text-[11px] uppercase tracking-[0.32em] text-rose">
                Demo request
              </p>
              <h3 className="mt-4 font-serif text-3xl leading-tight md:text-5xl">
                YOUR REQUEST HAS BEEN RECEIVED!
              </h3>
              <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-charcoal/80">
                Thank you for choosing us. Your appointment request has been
                recorded in this demo experience.
              </p>
              <dl className="mx-auto mt-8 grid max-w-md gap-3 rounded-2xl bg-blush/50 px-5 py-5 text-left text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.18em] text-[10px] text-mauve">
                    Name
                  </dt>
                  <dd className="font-medium text-espresso">{request.fullName}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.18em] text-[10px] text-mauve">
                    Service
                  </dt>
                  <dd className="font-medium text-espresso">{request.service}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.18em] text-[10px] text-mauve">
                    Date
                  </dt>
                  <dd className="font-medium text-espresso">
                    {formatDisplayDate(request.preferredDate)}
                  </dd>
                </div>
                {request.preferredTime ? (
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.18em] text-[10px] text-mauve">
                      Time
                    </dt>
                    <dd className="font-medium text-espresso">
                      {request.preferredTime}
                    </dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-taupe">
                This is a demo booking form. Your request has not been sent to
                the salon yet.
              </p>
              <div className="mt-8 flex justify-center">
                <MagneticButton variant="luxe" onClick={reset}>
                  Book another appointment
                </MagneticButton>
              </div>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              noValidate
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mx-auto mt-14 min-w-0 rounded-[1.75rem] border border-ivory/15 bg-[linear-gradient(180deg,rgba(255,247,242,0.96),rgba(244,217,217,0.92))] p-5 shadow-[0_30px_80px_rgba(51,37,34,0.28)] md:p-10"
            >
              <div className="grid gap-5 md:grid-cols-2">
                <label className="block text-left">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Full name
                  </span>
                  <input
                    className="luxe-field"
                    name="fullName"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    value={values.fullName}
                    onChange={(e) => update("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "err-name" : undefined}
                    required
                  />
                  <FieldError id="err-name" message={errors.fullName} />
                </label>

                <label className="block text-left">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Phone number
                  </span>
                  <input
                    className="luxe-field"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="Enter your mobile number"
                    value={values.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "err-phone" : undefined}
                    required
                  />
                  <FieldError id="err-phone" message={errors.phone} />
                </label>

                <label className="block text-left">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Select service
                  </span>
                  <select
                    className="luxe-field"
                    name="service"
                    value={values.service}
                    onChange={(e) => update("service", e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "err-service" : undefined}
                    required
                  >
                    <option value="">Choose a service</option>
                    {bookingServiceGroups.map((group) => (
                      <optgroup key={group.label} label={group.label}>
                        {group.options.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <FieldError id="err-service" message={errors.service} />
                </label>

                <label className="block text-left">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Preferred date
                  </span>
                  <input
                    className="luxe-field"
                    name="preferredDate"
                    type="date"
                    min={minDate}
                    value={values.preferredDate}
                    onChange={(e) => update("preferredDate", e.target.value)}
                    aria-invalid={Boolean(errors.preferredDate)}
                    aria-describedby={errors.preferredDate ? "err-date" : undefined}
                    required
                  />
                  <FieldError id="err-date" message={errors.preferredDate} />
                </label>

                <label className="block text-left">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Preferred time
                    <span className="ml-2 tracking-[0.12em] text-mauve">Optional</span>
                  </span>
                  <select
                    className="luxe-field"
                    name="preferredTime"
                    value={values.preferredTime}
                    onChange={(e) => update("preferredTime", e.target.value)}
                  >
                    <option value="">No preferred time</option>
                    {preferredTimeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-left md:col-span-2">
                  <span className="mb-2 block text-[11px] font-medium uppercase tracking-[0.24em] text-plum">
                    Additional message
                    <span className="ml-2 tracking-[0.12em] text-mauve">Optional</span>
                  </span>
                  <textarea
                    className="luxe-field"
                    name="message"
                    placeholder="Anything you'd like us to know?"
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                  />
                </label>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4">
                <MagneticButton type="submit" variant="luxe" className="px-10 py-4" loading={loading}>
                  Request an appointment
                </MagneticButton>
                <p className="max-w-md text-center text-xs leading-relaxed text-taupe">
                  This is a frontend demo. Submitting records your request in this
                  page only — it is not sent to the salon.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
