import { motion } from "framer-motion";
import {
  Github,
  Instagram,
  Twitter,
  Linkedin,
  Dribbble,  
  Box,       
  Layers
} from "lucide-react";


export default function Contact() {
  const customEase = [0.6, 0.01, 0.05, 0.95];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
    <motion.section
      id="contact"
      className="mt-50 flex flex-col justify-end items-center text-center px-6 bg-[var(--bg-main)]"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={container}
    >
      <motion.p 
        className="text-[var(--light-col)] font-mono text-sm mb-4"
        variants={fadeIn}
      >
        04. What's Next?
      </motion.p>
      <motion.h2 
        className="text-[clamp(40px,5vw,60px)] font-bold text-[var(--text-light)] mb-6"
        variants={fadeUp}
      >
        Get In Touch
      </motion.h2>

      <motion.p 
        className="max-w-xl text-[var(--text-lighter)] text-base leading-relaxed mb-12"
        variants={fadeUp}
      >
        Although I'm not currently looking for any new opportunities, my inbox
        is always open. Whether you have a question or just want to say hi,
        I'll try my best to get back to you!
      </motion.p>

      <a
        href="mailto:preetynegi32.com"
        className="font-mono px-5 py-3 rounded btn2 tracking-wider"
      >
        Say Hello
      </a>
      {/* Mobile Social Icons */}
<motion.div
  className="
   mt-50
   mb-3
   md:hidden
    flex justify-center gap-12
    
    text-[var(--text-lighter)]
  "
  variants={fadeIn}
>
  <a href="https://github.com" aria-label="GitHub">
    <Github className=" w-4 h-4 hover:text-[var(--light-col)] transition-colors" />
  </a>

  <a href="https://instagram.com" aria-label="Instagram">
    <Instagram className=" w-4 h-4 hover:text-[var(--light-col)] transition-colors" />
  </a>

  <a href="https://twitter.com" aria-label="Twitter">
    <Twitter className=" w-4 h-4 hover:text-[var(--light-col)] transition-colors" />
  </a>

  <a href="https://linkedin.com" aria-label="LinkedIn">
    <Linkedin className=" w-4 h-4 hover:text-[var(--light-col)] transition-colors" />
  </a>

  <a href="#" aria-label="Other">
   <Box className=" w-4 h-4 hover:text-[var(--light-col)] transition-colors" />
  </a>
    </motion.div> 
      <motion.footer 
        className="md:mt-50 mb-5 text-xs text-[var(--text-lighter)] font-mono"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay: 0.5,
          ease: customEase,
        }}
      >
        </motion.footer>
    </motion.section>
  );
}