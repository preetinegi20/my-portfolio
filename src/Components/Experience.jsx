import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const jobs = [
  {
    company: "UMENBot.io",
    role: "Frontend Developer (Landing Page Development)",
    duration: "2023",
    highlights: [
      "Developed and enhanced landing page UI using React",
      "Implemented routing using React Router for structured navigation",
      "Integrated Swiper.js for interactive sliders and carousel sections",
      "Used Lightbox for media previews and visual interactions",
      "Worked with Emotion for modular CSS-in-JS styling",
      "Handled animations and transitions for improved UX",
      "Contributed to components within a mixed architecture involving Backbone.js",
      "Ensured responsive and cross-browser compatibility"
    ],
  },
  {
    company: "WheedleTechnologies.ai",
    role: "Frontend Developer",
    duration: "2023",
    highlights: [
      "Built UI components using React and JavaScript",
      "Implemented client-side routing with React Router",
      "Integrated Framer Motion for smooth animations and transitions",
      "Created reusable components and structured layouts",
      "Worked on responsive design and performance optimization"
    ],
  },
  {
    company: "PurifierIndia.com",
    role: "Frontend Developer",
    duration: "2023",
    highlights: [
      "Developed frontend sections using React",
      "Configured React Router for navigation flow",
      "Built responsive product and landing page components",
      "Improved UI consistency and layout structuring",
      "Collaborated with backend team for dynamic content integration"
    ],
  },
  {
    company: "UMENIT.com",
    role: "Frontend Developer (Landing & Interactive UI)",
    duration: "2023",
    highlights: [
      "Implemented interactive landing page sections using JavaScript",
      "Integrated GSAP (Core + Advanced) for complex animations and transitions",
      "Used Swiper.js for sliders and interactive content sections",
      "Integrated LiveChat functionality for real-time user engagement",
      "Optimized animation performance and page responsiveness"
    ],
  },
  
];


export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const customEase = [0.6, 0.01, 0.05, 0.95];

  const activeJob = jobs[activeIndex];

  // Animation variants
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

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const fadeInLeft = {
    hidden: { opacity: 0, x: -20 },
    show: { 
      opacity: 1, 
      x: 0,
      transition: {
        duration: 0.6,
        ease: customEase,
      },
    },
  };

  // Content change animation
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: customEase,
      },
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <section
      id="experience"
      className="max-w-3xl  md:w-2xl lg:w-4xl  mx-auto px-6 py-40  text-[#8892b0]"
    >
      {/* Section Header */}
      <motion.div
        className="flex items-center gap-4 mb-12"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-[var(--text-lighter)] md:text-[30px] text-[25px]  font-bold whitespace-nowrap tracking-wide">
          <motion.span 
            className="--light-col font-mono mr-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: customEase }}
          >
            02.
          </motion.span>
          Where I've Worked
        </h2>
        <motion.div
          className="h-px w-72 bg-[var(--para-text)]/40 origin-left"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: customEase }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="flex flex-col md:flex-row gap-10"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        {/* Left Tabs */}
        <motion.div 
          className="relative flex flex-wrap md:flex-col overflow-x-hidden md:overflow-visible overflow-hidden"
          variants={fadeUp}
        >
          {/* Active Indicator */}
          <motion.span
            className="absolute left-0 top-0 w-[2px] h-10 bg-[var(--light-col)]"
            initial={{ y: 0 }}
            animate={{ y: activeIndex * 40 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />

          {jobs.map((job, index) => (
            <motion.button
              key={job.company}
              onClick={() => setActiveIndex(index)}
              className={`
                px-5 h-10 text-left font-mono text-sm whitespace-nowrap
                border-l-2 border-[#233554]
                transition-colors duration-200
                ${
                  activeIndex === index
                    ? "--light-col bg-[var(--light-col)]/15"
                    : "hover:bg-[var(--light-col)]/15 hover:--light-col"
                }
              `}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
                ease: customEase,
              }}
              whileTap={{ scale: 0.98 }}
            >
              {job.company}
            </motion.button>
          ))}
        </motion.div>

        {/* Right Content */}
        <motion.div 
          className="flex-1"
          variants={fadeUp}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={contentVariants}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <h3 className="text-[#ccd6f6] text-xl mb-1">
                {activeJob.role}{" "}
                <span className="--light-col">
                  @ {activeJob.company}
                </span>
              </h3>

              <p className="font-mono text-sm mb-6">
                {activeJob.duration}
              </p>

              <ul className="space-y-2">
                {activeJob.highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: i * 0.1,
                      duration: 0.5,
                      ease: customEase,
                    }}
                  >
                    <span className="--light-col mt-1">▸</span>
                    <span className="md:col-span-2 space-y-4 text-[15px] leading-relaxed text-[var(--para-text)]">
                      {item}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}