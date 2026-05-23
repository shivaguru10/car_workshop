import { siteConfig } from "@/config/site";

export type BookingWhatsAppFields = {
  name?: string;
  phone?: string;
  car?: string;
  service?: string;
  date?: string;
  pickupDrop?: string;
  message?: string;
};

export function buildWhatsAppUrl(message = siteConfig.whatsappDefaultMessage) {
  const phone = siteConfig.contact.phone.replace(/\D/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildBookingMessage(fields: BookingWhatsAppFields) {
  const lines = [
    "Hi Prime Auto Works, I would like to book a car service appointment.",
    fields.name ? `Name: ${fields.name}` : undefined,
    fields.phone ? `Phone: ${fields.phone}` : undefined,
    fields.car ? `Car: ${fields.car}` : undefined,
    fields.service ? `Service required: ${fields.service}` : undefined,
    fields.date ? `Preferred date: ${fields.date}` : undefined,
    fields.pickupDrop ? `Pickup & drop: ${fields.pickupDrop}` : undefined,
    fields.message ? `Message: ${fields.message}` : undefined,
  ].filter(Boolean);

  return lines.join("\n");
}
