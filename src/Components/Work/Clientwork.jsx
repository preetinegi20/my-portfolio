import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react"; 
const clientWork = [
  {
    category: "E-Commerce",
    title: "ApsensysCare",
    description:
      "Full-scale e-commerce platform with a comprehensive admin panel for managing products, orders, inventory, and payment processing.",
    tech: ["React", "PHP", "MySQL", "Bootstrap", "REST APIs"],
    url: "apsensyscare.com",
    external: "https://apsensyscare.com/",
  },
  {
    category: "Digital Magazine",
    title: "The Silicon Review",
    description:
      "Global business and technology magazine publishing leadership stories, industry insights, and company features for professionals.",
    tech: ["PHP", "Custom CMS", "Bootstrap", "MySQL"],
    url: "thesiliconreview.com",
    external: "https://thesiliconreview.com/",
  },
  {
    category: "Business Media",
    title: "CIO Bulletin",
    description:
      "Business media platform sharing leadership perspectives, technology trends, and executive insights for CIOs and senior professionals.",
    tech: ["JavaScript", "PHP", "AJAX", "jQuery", "Bootstrap", "CMS", "MySQL"],
    url: "ciobulletin.com",
    external: "https://ciobulletin.com/",
  },
  
];

function ClientCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={project.external}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-lg border border-[var(--para-text)]/15 bg-[var(--bg-card,rgba(255,255,255,0.02))] overflow-hidden"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.6, 0.01, 0.05, 0.95] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-[var(--para-text)]/10 bg-black/10">
         
        <div className="ml-3 flex-1 flex items-center gap-2 rounded-md bg-black/20 px-3 py-1">
          <span className="text-[14px] font-mono  truncate  text-[var(--light-col)]">
            {project.url}
          </span>
        </div>
        <ArrowUpRight
          size={19}
          className="text-[var(--para-text)]/50 transition-all duration-300 group-hover:text-[var(--light-col)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </div>

      {/* Body */}
      <div className="p-6 relative">
        <span className="font-mono text-[12px] tracking-wider uppercase text-[var(--text-lighter)]/60">
          {project.category}
        </span>
        <h3 className="mt-1 text-[var(--text-lighter)] text-lg font-semibold">
          {project.title}
        </h3>
        <p className="mt-2 leading-relaxed text-[15px] text-[var(--para-text)] font-semibold">
          {project.description}
        </p>

        {/* Tech stack — slides up on hover instead of sitting static */}
        <motion.div
          className="mt-4 flex flex-wrap gap-2"
          initial={false}
          animate={{ opacity: 1, y: 0 }}
        >
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono font-bold text-[13px] px-2 py-1 rounded border border-[var(--para-text)]/20 text-[var(--dark-col)]/70 transition-colors duration-300 group-hover:border-[var(--para-text)]/40 group-hover:text-[var(--text-lighter)]"
            >
              {t}
            </span>
          ))}
        </motion.div>
      </div>
 
    </motion.a>
  );
}

export default function ClientWork() {
  const customEase = [0.6, 0.01, 0.05, 0.95];

  return (
    <section id="work" className="max-w-4xl md:w-2xl lg:w-4xl mx-auto px-6 md:py-32">
      <motion.div
        className="flex items-center gap-4 mb-12"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: customEase }}
      >
        <h2 className="text-[var(--text-lighter)] md:text-[30px] text-[25px] font-bold whitespace-nowrap tracking-wide">
          <motion.span
            className="--light-col font-mono mr-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: customEase }}
          >
            03.
          </motion.span>
          Work I'm currently maintaining
        </h2>
        <motion.div
          className="h-px w-72 bg-[var(--para-text)]/40 origin-left"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: customEase }}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clientWork.map((project, i) => (
          <ClientCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}