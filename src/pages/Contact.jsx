import { motion } from "framer-motion";
import { MapPin, MessageCircle, PhoneCall } from "lucide-react";

function Contact() {
  return (
    <section className="section-shell py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
          Contact SuryaSaathi
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
          Reach out for a free consultation, site inspection, and a customized
          solar proposal.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <h2 className="font-heading text-2xl font-bold">Address</h2>
            <p className="mt-3 inline-flex items-start gap-2 text-sm leading-6 text-slate-600">
              <MapPin size={16} className="mt-1 text-accent" />
              <span>
                195, Hariom Nagar
                <br />
                Pandesara
                <br />
                Surat, Gujarat 394221
              </span>
            </p>
          </div>

          <div>
            <h3 className="font-heading text-xl font-semibold">Phone</h3>
            <a
              href="tel:+918469991767"
              className="mt-2 inline-block text-sm font-semibold text-secondary hover:text-green-700"
            >
              +91 8469991767
            </a>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+918469991767"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-white transition hover:bg-orange-600"
            >
              <PhoneCall size={17} />
              Call Now
            </a>
            <a
              href="https://wa.me/918469991767"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-5 py-2.5 font-semibold text-white transition hover:bg-green-700"
            >
              <MessageCircle size={17} />
              WhatsApp Chat
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <iframe
            title="Google Maps placeholder for SuryaSaathi location"
            src="https://maps.google.com/maps?q=195%20Hariom%20Nagar%20Pandesara%20Surat&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-72 w-full rounded-xl border-0 sm:h-full"
          />
        </div>
      </div>

      
      {/* <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"> */}
        {/* <h2 className="font-heading text-2xl font-bold">Send Us a Message</h2>
        <p className="mt-2 text-sm text-slate-600">
          This frontend form is ready for future backend/API integration.
        </p> */}

        {/* Frontend-only submit handler; wire this to a Node.js API endpoint in future iterations. */}
        {/* <form
          className="mt-6 grid gap-4 md:grid-cols-2"
          onSubmit={(event) => event.preventDefault()}
        >
          <label className="text-sm font-medium text-slate-700">
            Full Name
            <input
              type="text"
              name="name"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-secondary"
              placeholder="Enter your name"
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700">
            Phone Number
            <input
              type="tel"
              name="phone"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-secondary"
              placeholder="Enter your phone number"
              required
            />
          </label>

          <label className="text-sm font-medium text-slate-700 md:col-span-2">
            Message
            <textarea
              name="message"
              rows="4"
              className="mt-1 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-secondary"
              placeholder="Tell us about your solar requirement"
              required
            />
          </label>

          <button
            type="submit"
            className="md:col-span-2 rounded-full bg-dark px-6 py-3 text-sm font-semibold text-light transition hover:bg-slate-700"
          >
            Submit Inquiry
          </button>
        </form> */}
      {/* </div> */}
    </section>
  );
}

export default Contact;
