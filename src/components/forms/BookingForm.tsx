"use client";

import { FormEvent, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { services } from "@/data/services";
import { buildBookingMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type BookingState = {
  name: string;
  phone: string;
  car: string;
  service: string;
  date: string;
  pickupDrop: string;
  message: string;
};

const initialState: BookingState = {
  name: "",
  phone: "",
  car: "",
  service: "",
  date: "",
  pickupDrop: "",
  message: "",
};

export function BookingForm() {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = useMemo(() => services.map((service) => service.title), []);

  function updateField(field: keyof BookingState, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function validate() {
    const nextErrors: Partial<Record<keyof BookingState, string>> = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name";
    if (!/^[0-9+\-\s]{8,16}$/.test(values.phone.trim())) nextErrors.phone = "Enter a valid phone number";
    if (!values.car.trim()) nextErrors.car = "Enter car brand or model";
    if (!values.service) nextErrors.service = "Choose a service";
    if (!values.date) nextErrors.date = "Choose a preferred date";
    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitted(Object.keys(nextErrors).length === 0);
  }

  const whatsappUrl = buildWhatsAppUrl(buildBookingMessage(values));

  return (
    <form className="premium-panel p-4 md:p-6" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-4 md:grid-cols-2">
        <Input
          error={errors.name}
          label="Name"
          name="name"
          onChange={(event) => updateField("name", event.target.value)}
          placeholder="Your name"
          value={values.name}
        />
        <Input
          error={errors.phone}
          inputMode="tel"
          label="Phone number"
          name="phone"
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="+91..."
          value={values.phone}
        />
        <Input
          error={errors.car}
          label="Car brand / model"
          name="car"
          onChange={(event) => updateField("car", event.target.value)}
          placeholder="BMW 3 Series, Swift, Creta..."
          value={values.car}
        />
        <Select
          error={errors.service}
          label="Service required"
          name="service"
          onChange={(event) => updateField("service", event.target.value)}
          options={serviceOptions}
          value={values.service}
        />
        <Input
          error={errors.date}
          label="Preferred date"
          name="date"
          onChange={(event) => updateField("date", event.target.value)}
          type="date"
          value={values.date}
        />
        <Select
          label="Pickup & drop required"
          name="pickupDrop"
          onChange={(event) => updateField("pickupDrop", event.target.value)}
          options={["Yes, please confirm availability", "No, I will visit the workshop"]}
          value={values.pickupDrop}
        />
        <div className="md:col-span-2">
          <Textarea
            label="Message"
            name="message"
            onChange={(event) => updateField("message", event.target.value)}
            placeholder="Share symptoms, warning lights, or special requests"
            value={values.message}
          />
        </div>
      </div>
      {submitted ? (
        <p className="mt-4 rounded-2xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-100">
          Form looks ready. Use the WhatsApp quick-book button to send these details now.
        </p>
      ) : null}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-2xl border border-brand-red bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-red-500"
          type="submit"
        >
          Validate Form
        </button>
        <Button href={whatsappUrl} rel="noopener noreferrer" target="_blank" variant="secondary">
          Quick Book on WhatsApp
        </Button>
      </div>
    </form>
  );
}
