import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function BookingCTA() {
  return (
    <section className="section-y">
      <Container>
        <div className="overflow-hidden rounded-2xl border border-brand-red/30 bg-radial-red p-5 shadow-glow md:p-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase text-red-200">Book your inspection</p>
            <h2 className="section-title mt-3">
              Ready for a cleaner, safer, better-running car?
            </h2>
            <p className="body-copy mt-3 max-w-2xl">
              Share your car brand, model, service need, and preferred date. We will confirm the next available slot.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href={buildWhatsAppUrl()} rel="noopener noreferrer" target="_blank">
                Book on WhatsApp
              </Button>
              <Button href="/contact" variant="secondary">
                Open Booking Form
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
