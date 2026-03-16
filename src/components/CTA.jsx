import { ArrowRight, MessageCircle, PhoneCall } from "lucide-react";

function CTA() {
  return (
    <section className="section-shell py-16">
      <div className="rounded-3xl bg-gradient-to-r from-dark via-slate-800 to-dark px-6 py-12 text-center text-light sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Take the next step
        </p>
        <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
          Switch to Solar with SuryaSaathi Today
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-200 sm:text-base">
          Talk to our team for a free assessment and discover the right solar
          setup for your property.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href="tel:+918469991767"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-dark transition hover:-translate-y-0.5 hover:bg-yellow-300"
          >
            <PhoneCall size={18} />
            Call Now
            <ArrowRight size={18} />
          </a>
          <a
            href="https://wa.me/918469991767"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 font-semibold text-light transition hover:border-primary hover:text-primary"
          >
            <MessageCircle size={18} />
            WhatsApp Chat
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
