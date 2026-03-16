import { motion } from "framer-motion";

function ProjectCard({ title, location, capacity, image, imageName }) {
  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <img
        src={image}
        alt={`${title} in ${location}`}
        className="h-52 w-full object-cover"
      />
      <div className="space-y-2 p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">
          {imageName}
        </p>
        <h3 className="font-heading text-lg font-semibold text-dark">
          {title}
        </h3>
        <p className="text-sm text-slate-600">{location}</p>
        <p className="text-sm font-semibold text-secondary">
          Capacity: {capacity}
        </p>
      </div>
    </motion.article>
  );
}

export default ProjectCard;
