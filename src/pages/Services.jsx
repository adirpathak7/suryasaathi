import { motion } from "framer-motion";
import { Building2, Home, Lightbulb, SunMedium, Wrench } from "lucide-react";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

const iconMap = {
  SunMedium,
  Home,
  Building2,
  Wrench,
  Lightbulb,
};

function Services() {
  return (
    <section className="section-shell py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
          Our Solar Services
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
          We provide complete solar solutions for residential, commercial, and
          industrial needs with reliable service quality.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={iconMap[service.icon] || SunMedium}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
}

export default Services;
