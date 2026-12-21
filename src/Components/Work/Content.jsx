import { Github, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export default function Content({ project, reverse }) {
  const customEase = [0.6, 0.01, 0.05, 0.95];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: customEase,
      },
    },
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: customEase,
      },
    },
  };

  return (
    <motion.div
      className={`absolute md:col-span-6 z-10 md:p-0 p-4
        ${reverse ? "md:col-start-1 text-left" : "md:col-start-7 text-right"}
      `}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
    >
      <motion.p
        className="text-[var(--light-col)] font-mono text-sm mb-1"
        variants={fadeIn}
      >
        Featured Project
      </motion.p>

      <motion.h3
        className="text-[var(--text-light)] md:text-2xl text-2xl font-bold mb-4"
        variants={fadeUp}
      >
        {project.title}
      </motion.h3>

      <motion.div
        className="
    md:bg-[var(--common-dark-bg)]
    rounded text-[14px] text-start text-[13px]
    text-[var(--text-lighter)]
    tracking-wide leading-[1.6]
    mb-4
    md:shadow-lg
    md:hover:shadow-2xl
  "
        variants={fadeUp}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3 }}
      >
        {project.description}
      </motion.div>

      <motion.ul
        className={`flex flex-wrap gap-4 font-mono text-sm mb-6 ${
          reverse ? "justify-start" : "justify-end"
        }`}
        variants={fadeIn}
      >
        {project.tech.map((tech, index) => (
          <motion.span
            key={tech}
            className="text-[var(--dark-col)] text-[11px] font-bold md:font-fine"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.08,
              duration: 0.5,
              ease: customEase,
            }}
          >
            {tech}
          </motion.span>
        ))}
      </motion.ul>

      <motion.div
        className={`flex gap-4 ${reverse ? "justify-start" : "justify-end"}`}
        variants={fadeIn}
      >
        <motion.a
          target="_blank"
          href={project.github}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <Github size={20} className="text-[var(--light-col)]" />
        </motion.a>
        <motion.a
          target="_blank"
          href={project.external}
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <ExternalLink size={20} className="text-[var(--light-col)]" />
        </motion.a>
      </motion.div>
    </motion.div>
  );
}
