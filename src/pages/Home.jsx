import { motion } from "framer-motion";
import {
  Award,
  Building2,
  Home as HomeIcon,
  Leaf,
  Lightbulb,
  ShieldCheck,
  SunMedium,
  Wallet,
  Wrench,
} from "lucide-react";
import { Link } from "react-router-dom";
import CTA from "../components/CTA";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import ServiceCard from "../components/ServiceCard";
import { projects } from "../data/projects";
import { services } from "../data/services";

const iconMap = {
  SunMedium,
  Home: HomeIcon,
  Building2,
  Wrench,
  Lightbulb,
};

const benefits = [
  {
    title: "Lower Electricity Bills",
    description:
      "Solar systems can significantly reduce monthly power expenses for homes and businesses.",
    icon: Wallet,
  },
  {
    title: "Cleaner Future",
    description:
      "Switching to solar reduces carbon emissions and supports long-term environmental sustainability.",
    icon: Leaf,
  },
  {
    title: "Reliable Power Output",
    description:
      "Modern panels and inverters deliver consistent energy with minimal maintenance requirements.",
    icon: ShieldCheck,
  },
];

const chooseUs = [
  "Experienced team for complete design-to-installation execution",
  "High-quality materials and transparent pricing",
  "On-time project delivery with dependable post-install support",
];

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45 },
};

function Home() {
  return (
    <>
      <Hero />

      <motion.section {...reveal} className="section-shell py-14 sm:py-20">
        <h2 className="section-title">Your Trusted Solar Partner in Surat</h2>
        <p className="section-copy">
          SuryaSaathi helps homeowners and businesses adopt efficient solar
          systems with practical design, dependable installation, and dedicated
          support.
        </p>
      </motion.section>

      <motion.section {...reveal} className="section-shell py-14 sm:py-20">
        <h2 className="section-title">Why Solar Energy Matters</h2>
        <p className="section-copy">
          Clean, cost-effective, and future-ready energy for every property.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="glass-card rounded-2xl border border-white/70 p-6 shadow-solar"
            >
              <div className="inline-flex rounded-xl bg-primary/30 p-3 text-dark">
                <Icon size={20} />
              </div>
              <h3 className="mt-4 font-heading text-xl font-semibold">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </motion.section>

      <motion.section {...reveal} className="section-shell py-14 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="section-title">Services We Offer</h2>
            <p className="section-copy">
              Comprehensive solar support from planning to maintenance.
            </p>
          </div>
          <Link
            to="/services"
            className="hidden text-sm font-semibold text-secondary hover:text-green-700 sm:inline-block"
          >
            View all services
          </Link>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <ServiceCard
              key={service.id}
              icon={iconMap[service.icon] || SunMedium}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </motion.section>

      <motion.section {...reveal} className="section-shell py-14 sm:py-20">
        <h2 className="section-title">Projects Showcase</h2>
        <p className="section-copy">
          A glimpse of the installations completed by our team.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </motion.section>

      <motion.section {...reveal} className="section-shell py-14 sm:py-20">
        <h2 className="section-title">Why Choose SuryaSaathi</h2>
        <p className="section-copy">
          Quality execution, transparent process, and long-term reliability.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {chooseUs.map((item) => (
            <article
              key={item}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <Award className="text-accent" size={20} />
              <p className="mt-3 text-sm leading-6 text-slate-600">{item}</p>
            </article>
          ))}
        </div>
      </motion.section>

      <CTA />

      <motion.section {...reveal} className="section-shell pb-16 pt-8 sm:pb-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="font-heading text-2xl font-bold">Quick Contact</h2>
          <p className="mt-2 text-sm text-slate-600">
            Call us directly for site inspections, pricing details, and system
            recommendations.
          </p>
          <a
            href="tel:+918469991767"
            className="mt-4 inline-block text-lg font-semibold text-secondary hover:text-green-700"
          >
            +91 8469991767
          </a>
        </div>
      </motion.section>
    </>
  );
}

export default Home;
