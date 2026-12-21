import { motion } from "framer-motion";

export default function ProjectImage({ project, reverse }) {
  const customEase = [0.6, 0.01, 0.05, 0.95];

  return (
    <motion.div
      className={`
        relative md:col-span-7
        ${reverse ? "md:col-start-6" : "md:col-start-1"}
      `}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.7,
        ease: customEase,
      }}
    >
      <motion.div 
        className="relative overflow-hidden group"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full opacity-80 group-hover:opacity-100 transition duration-300"
        />
        <motion.div 
          className="absolute inset-0 bg-[var(--small-common-dark-bg)] md:bg-[var(--light-col)]/10  transition"
          initial={{ opacity: 1 }}
          whileHover={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </motion.div>
  );
}