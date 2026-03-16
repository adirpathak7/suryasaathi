import { motion } from "framer-motion";

function ServiceCard({ icon: Icon, title, description }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="glass-card rounded-2xl border border-white/70 p-6 shadow-solar"
    >
      <div className="inline-flex rounded-xl bg-secondary/15 p-3 text-secondary">
        <Icon size={22} />
      </div>
      <h3 className="mt-4 font-heading text-xl font-semibold text-dark">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </motion.article>
  );
}

export default ServiceCard;
