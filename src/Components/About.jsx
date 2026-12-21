import React from "react";
import { motion } from "framer-motion";

export default function About() {

  const customEase = [0.6, 0.01, 0.05, 0.95];
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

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

  return (
    <section
      id="about"
      className="max-w-4xl  md:w-2xl lg:w-4xl mx-auto px-6 md:py-22 text-[#8892b0]"
    >
      <motion.div
        className="flex items-center gap-4 mb-12"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeUp}
      >
        <h2 className="text-[var(--text-lighter)] text-[30px] font-bold whitespace-nowrap tracking-wide">
          <motion.span
            className="--light-col font-mono mr-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: customEase }}
          >
            01.
          </motion.span>
          About me
        </h2>
        <motion.div
          className="h-px w-72 bg-[var(--para-text)]/40 origin-left"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4, ease: customEase }}
        />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 md:gap-8 gap-12 ">
        <motion.div
          className="md:col-span-2 space-y-2 text-[16px] font-medium leading-relaxed"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={container}
        >
          <motion.p variants={fadeUp}>
            Hello! My name is Preeti and I I’m a fullstack Developer currently working at <span>  <a 
            href="https://apsensys.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="--light-col special-border"
          >
            Apsensys Media
          </a></span>, where I contribute to maintaining and enhancing multiple live production platforms.
            My role involves working across both frontend and backend layers, handling feature improvements, performance updates, and system management for media and ecommerce applications.
            I actively manage media websites, ensuring stability, content updates, and smooth functionality. In addition, I developed the complete admin panel for an ecommerce platform, 
            implementing backend logic using PHP and managing database operations with MySQL.This includes handling product, order workflows
            and improving the overall structure for better maintainability.
              
            
          </motion.p>

          <motion.p variants={fadeUp}>
            Working in a production environment has strengthened my understanding of real-world development practices i.e {" "}
            <span className="--light-col">clean code structure,</span>,{" "}
            <span className="--light-col">debugging,</span>,{" "}
            <span className="--light-col"> cross-team collaboration, </span>, and{" "}
            <span className="--light-col">maintaining scalable systems.</span>.
          </motion.p>

          <motion.p variants={fadeUp}>
          I’m focused on continuously improving my technical depth while contributing to {" "}
            <span className="--light-col"> reliable, </span>performance-driven applications.
          </motion.p>

          <motion.p variants={fadeUp}>
            Here are a few technologies I've been working with recently:
          </motion.p>

          <motion.ul
            className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm font-mono pt-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={container}
          >
            {[
              "JavaScript (ES6+)",
              "React",
              "Node.js",
              "laravel",
            ].map((tech, index) => (
              <motion.li
                key={tech}
                className="flex items-center gap-2"
                variants={fadeInLeft}
                transition={{
                  delay: index * 0.08,
                  duration: 0.5,
                  ease: customEase,
                }}
              >
                <span className="--light-col">▸</span>
                {tech}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          className="group w-fit mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: customEase, delay: 0.2 }}
        >
          <motion.div
            className="aboutImg"
          >
            <motion.img
              src="public/profile.png"
              alt="Profile"
              className="w-75 h-75 md:w-74 md:h-68 object-cover"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}