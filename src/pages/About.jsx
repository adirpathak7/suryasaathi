import { motion } from "framer-motion";
import { BadgeCheck, Sun } from "lucide-react";
import RahulPal from "../assets/images/founder-rahul-pal.png";

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45 },
};

function About() {
  return (
    <section className="section-shell py-14 sm:py-20">
      <motion.div {...reveal}>
        <p className="inline-flex items-center gap-2 rounded-full bg-primary/25 px-4 py-2 text-sm font-semibold text-dark">
          <Sun size={16} />
          About SuryaSaathi
        </p>

        <h1 className="mt-4 font-heading text-4xl font-extrabold sm:text-5xl">
          Building a Brighter, Cleaner Future
        </h1>

        <p className="mt-5 max-w-3xl text-base text-slate-600 sm:text-lg">
          SuryaSaathi is a Surat-based solar energy company dedicated to
          delivering clean, reliable, and cost-effective solar solutions. We
          help homes and businesses transition to renewable energy by designing
          efficient solar systems that reduce electricity costs while
          contributing to a greener future.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {/* Founder Section */}
        <motion.article
          {...reveal}
          className="rounded-2xl border border-slate-200 bg-white p-6"
        >
          <h2 className="font-heading text-2xl font-bold">
            Founder Information
          </h2>

          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Founder Image */}
            <img
              src="https://res.cloudinary.com/druzdz5zn/image/upload/v1773679162/founder-rahul-pal_jpmmvu.png"
              alt="Rahul Pal - Founder of SuryaSaathi"
              className="h-32 w-32 rounded-xl object-cover shadow-md"
            />

            <div>
              <p className="text-sm font-semibold text-slate-800">Rahul Pal</p>

              <p className="text-sm text-secondary font-medium">
                Electrical Engineer
              </p>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                Rahul Pal is an experienced Electrical Engineer with strong
                practical knowledge in solar energy systems and electrical
                infrastructure. With hands-on industry experience in solar
                installation, system design, and maintenance, he founded
                SuryaSaathi with the vision of making solar energy more
                accessible, efficient, and reliable for homes and businesses.
              </p>
            </div>
          </div>
        </motion.article>

        {/* Mission Section */}
        <motion.article
          {...reveal}
          className="rounded-2xl border border-slate-200 bg-white p-6"
        >
          <h2 className="font-heading text-2xl font-bold">Our Mission</h2>

          <p className="mt-4 text-sm leading-6 text-slate-600">
            Our mission at SuryaSaathi is to accelerate the adoption of
            renewable energy by delivering high-quality solar solutions that are
            reliable, affordable, and sustainable.
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            We aim to empower homeowners and businesses with clean energy
            systems that reduce electricity costs while protecting the
            environment. Through expert engineering, transparent consultation,
            and dependable service, we strive to build long-term relationships
            with every client we serve.
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            At SuryaSaathi, our goal is simple — to help communities move
            towards a smarter and greener energy future powered by the sun.
          </p>
        </motion.article>
      </div>

      {/* Trust Section */}
      <motion.article
        {...reveal}
        className="mt-6 rounded-2xl border border-slate-200 bg-white p-6"
      >
        <h2 className="font-heading text-2xl font-bold">
          Why SuryaSaathi is Trustworthy
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {[
            "End-to-end solar project execution handled by skilled professionals",
            "Transparent consultation with practical, ROI-focused solutions",
            "Strong technical expertise in solar design, installation, and maintenance",
          ].map((point) => (
            <div key={point} className="rounded-xl bg-slate-50 p-4">
              <BadgeCheck size={18} className="text-secondary" />
              <p className="mt-2 text-sm leading-6 text-slate-600">{point}</p>
            </div>
          ))}
        </div>
      </motion.article>
    </section>
  );
}

export default About;
