import FeaturedProjects from "./Projects/FeaturedProjects";
import { useState } from "react";

const projects = [
{
  id: 1,
  featured: true,
  title: "DocSync", 
  description:
    "A real-time collaborative document editor with live cursors, presence indicators, and conflict-free multi-user editing. Built a custom rich-text engine on Tiptap with collaborative extensions, backed by Convex for real-time data sync and Clerk for authentication.",
  tech: ["Next.js", "Convex", "Liveblocks", "Tiptap", "Clerk", "shadcn/ui"],
  image: "/DocSync.png",
  github: "https://github.com/yourusername/your-repo",
  external: "https://your-live-demo-url.com",
},
   {
  id: 2,
  featured: false, 
  title: "Go Chew Grills",
  description:
    "A responsive restaurant website showcasing a categorized menu of beverages, snacks, and desserts, built with vanilla HTML, CSS, and JavaScript. Focused on clean UI, smooth interactions, and mobile-first responsive layouts without relying on any frontend framework.",
  tech: ["HTML5", "CSS3", "JavaScript"],
  image: "/go-chew-grills.png",
  github: "https://github.com/preetinegi20/coffeeeBlend#",
  external: "https://preetinegi20.github.io/coffeeeBlend/",
},
    {
    id: 3,
    featured: true,
    title: "Halcyon Theme",
    description:
      "A minimal, dark blue theme for VS Code, Sublime Text, Atom, iTerm, and more. Available on Visual Studio Marketplace, Package Control, Atom Package Manager, and npm.",
    tech: ["VS Code", "Sublime Text", "Atom", "iTerm2", "Hyper"],
    image: "/halcyon.png",  
    github: "#",
    external: "#",
  }
];

import { motion } from "framer-motion";

export default function Projects() {
  const [visible, setVisible] = useState(2);

  const customEase = [0.6, 0.01, 0.05, 0.95];

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.7,
        ease: customEase,
      },
    },
  };

  return (
    <section id="work" className="max-w-4xl  md:w-2xl lg:w-4xl  mx-auto px-6 md:py-32">
      
      <motion.div
        className="flex items-center gap-4 mb-12"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-[var(--text-lighter)] md:text-[30px] text-[25px] font-bold whitespace-nowrap tracking-wide">
          <motion.span 
            className="--light-col font-mono mr-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: customEase }}
          >
          </motion.span>
          Some things i've build
        </h2>
        <motion.div
          className="h-px w-72 bg-[var(--para-text)]/40 origin-left"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: customEase }}
        />
      </motion.div>

      <div className="space-y-32">
            {projects.slice(0, visible).map((project, i) => (
              <FeaturedProjects
                key={project.id}
                project={project}
                reverse={i % 2 !== 0}
              />
            ))}

        
        <motion.div 
          className="flex justify-end mt-[-5rem]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.6,
            ease: customEase,
            delay: 0.2,
          }}
        >
      {visible < projects.length && (
        <motion.button
          onClick={() => setVisible(v => v + 2)}
          className="font-mono px-2  md:px-4    py-2 md:text-sm text-xs rounded btn2 tracking-wider"
        >
          Load More
        </motion.button>
      )}

        </motion.div>
      </div>
    </section>
  );
}
