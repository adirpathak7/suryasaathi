import { motion } from "framer-motion";
import { ArrowRight, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "../assets/images/heroImg.png";

function Hero() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="section-shell grid items-center gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/25 px-4 py-2 text-sm font-semibold text-dark">
            <Zap size={16} className="text-accent" />
            Powering Gujarat with Clean Solar Energy
          </span>

          <h1 className="mt-5 font-heading text-4xl font-extrabold leading-tight text-dark sm:text-5xl lg:text-6xl">
            Reliable Solar Solutions for Your Home and Business
          </h1>

          <p className="mt-6 max-w-xl text-base text-slate-600 sm:text-lg">
            SuryaSaathi delivers high-performance solar systems with thoughtful
            design, expert installation, and long-term support you can trust.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-green-700"
            >
              Get Free Site Visit
              <ArrowRight size={18} />
            </Link>
            <a
              href="https://wa.me/918469991767"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 font-semibold text-dark transition hover:border-accent hover:text-accent"
            >
              WhatsApp Consultation
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div
            className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-primary/40 blur-2xl"
            aria-hidden="true"
          />
          <img
            src="https://res.cloudinary.com/druzdz5zn/image/upload/v1773679321/heroImg_tzl87r.png"
            alt="Solar panels installed on a rooftop under sunlight"
            className="w-full rounded-3xl border border-slate-200 bg-white p-3 shadow-solar"
          />
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
