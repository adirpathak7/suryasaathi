import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

function Projects() {
  return (
    <section className="section-shell py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <h1 className="font-heading text-4xl font-extrabold sm:text-5xl">
          Projects & Gallery
        </h1>
        <p className="mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
          Explore our solar project examples, including rooftop systems, home
          installations, commercial deployments, and solar plant setups.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
