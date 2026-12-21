import { Github, ExternalLink, Folder } from "lucide-react";
import { motion } from "framer-motion";

export default function ProjectCard({ project, index }) {
  const customEase = [0.6, 0.01, 0.05, 0.95];

  return (
    <motion.div
      className="bg-[var(--common-dark-bg)] p-6 rounded-lg text-left shadow-lg group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: (index % 6) * 0.1,
        ease: customEase,
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      <div className="flex justify-between items-center mb-6">
        <motion.a
          whileHover={{ scale: 1.1, rotate: -5 }}
          transition={{ duration: 0.2 }}
        >
          <Folder className="text-[var(--light-col)]" size={30} />
        </motion.a>
        <div className="flex gap-4 text-[var(--text-lighter)]">
          {project.github && (
            <motion.a
              target="_blank"
              href={project.github}
              className="hover:text-[var(--light-col)]"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <Github size={18} />
            </motion.a>
          )}
          {project.external && (
            <motion.a
              target="_blank"
              href={project.external}
              className="hover:text-[var(--light-col)]"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <ExternalLink size={18} />
            </motion.a>
          )}
        </div>
      </div>

      <h3 className="text-[16px] font-semibold text-[var(--text-light)] mb-3 group-hover:text-[var(--light-col)] transition">
        {project.title}
      </h3>

      <p className="text-[var(--text-lighter)] text-sm leading-[1.4] mb-6">
        {project.description}
      </p>

      <ul className="flex flex-wrap gap-3 font-mono text-xs text-[var(--text-lighter)]">
        {project.tech.map((tech, i) => (
          <motion.li
            key={tech}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.3 + i * 0.05,
              duration: 0.4,
              ease: customEase,
            }}
          >
            {tech}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
