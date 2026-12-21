import ProjectCard from "./Projects/ProjectCard";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
const projects = [
{
  title: "DevConnect", 
  description:
    "A static front-end website for a social platform built for engineers featuring UI flows for following users, publishing articles and group discussions, built entirely with HTML, CSS, and JavaScript.",
  tech: ["HTML5", "CSS3", "JavaScript"],
  github: "https://github.com/preetinegi20/taskONe",
  // external: "https://preetinegi20.github.io/taskONe/",
},
  {
    title: "FinTrack",
   description:
    "A personal finance dashboard for tracking transactions and budgets, with interactive pie and bar charts for spending breakdowns. global state managed via Context API, and a REST API handling transaction and budget CRUD operations.",
   tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/preetinegi20/financeFrontend",
    // external: "#",
  },
  {
    title: "RideFlow",
     description:
    "A ride-hailing platform with separate rider and captain (driver) flows, including ride requests, live status updates, and role-based dashboards. Built with a MERN stack and a Node/Express API modeling real-world two-sided marketplace logic.",
  tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/preetinegi20/uberclone",
    // external: "#",
  },
  {
   title: "The Daily Feed", 
  description:
    "A news and article publishing platform where users can create, browse, and read posts. Built with a MERN stack, featuring a Node/Express REST API for article CRUD operations and MongoDB for content storage.",
  tech: ["React", "Node.js", "Express", "MongoDB", "JavaScript"],
    github: "https://github.com/preetinegi20/Appfrontend",
    external: "https://frontend-p50nvouuc-preetinegi20s-projects.vercel.app/",
  }, 
  {
    title: "Bubble Hit",  
  description:
    "A browser-based game where player hit randomly positioned target against a c ountdown timer. Each successful hit sets the next target and updates the score, built entirely with vanilla JavaScript DOM manipulation, no game engine or framework.",
  tech: ["JavaScript", "HTML5", "CSS3"],
    github: "https://github.com/preetinegi20/bubbleHit",
    external: "https://preetinegi20.github.io/bubbleHit/",
  }, 
];

export default function OtherProjects() {
  const [visible, setVisible] = useState(6);
  const customEase = [0.6, 0.01, 0.05, 0.95];

  return (
    <section id="work" className="max-w-4xl  md:w-2xl lg:w-4xl  mx-auto px-6 py-40 text-center">
      
      <motion.h2 
        className="md:text-[30px] text-[25px] font-bold text-[var(--text-lighter)] mb-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{
          duration: 0.7,
          ease: customEase,
        }}
      >
        Other Noteworthy Projects
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.6,
          delay: 0.2,
          ease: customEase,
        }}
      >
        {/* <NavLink
          to="/archive"
          className="text-[var(--light-col)] font-mono text-sm special-border"
        >
          view the archive
        </NavLink> */}
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
        <AnimatePresence>
          {projects.slice(0, visible).map((project, i) => (
            <ProjectCard key={project.id || i} project={project} index={i} />
          ))}
        </AnimatePresence>
      </div>

      {visible < projects.length && (
        <motion.button
          onClick={() => setVisible((v) => v + 3)}
          className="mt-16 font-mono px-2 md:px-4 py-2 md:text-sm text-xs rounded btn2 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: customEase,
            delay: 0.3,
          }}
          whileTap={{ scale: 0.98 }}
        >
          Show More
        </motion.button>
      )}
    </section>
  );
}
