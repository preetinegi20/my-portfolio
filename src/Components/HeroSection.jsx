import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const socialLinks = [
    { icon: 'github', url: 'https://github.com/preetinegi20', label: 'GitHub' },
    { icon: 'instagram', url: 'https://instagram.com', label: 'Instagram' },
    { icon: 'twitter', url: 'https://twitter.com', label: 'Twitter' },
    { icon: 'linkedin', url: 'https://www.linkedin.com/in/itspreetinegi/', label: 'LinkedIn' },
    { icon: 'codepen', url: 'https://codepen.io', label: 'CodePen' },
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden tracking-wider">
      <motion.div 
        className="fixed left-5 bottom-0  flex-col items-center z-10 fixed-anchors hidden md:flex"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        {socialLinks.map((link, index) => (
          <motion.a
            key={link.icon}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--para-text)]"
            variants={fadeInUp}
            transition={{ 
              delay: index * 0.08,
              duration: 0.5,
              ease: [0.6, 0.01, 0.05, 0.95]
            }}
            aria-label={link.label}
          >
            {link.icon === 'github' && (
              <svg className="w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            )}
            {link.icon === 'instagram' && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            )}
            {link.icon === 'twitter' && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            )}
            {link.icon === 'linkedin' && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            )}
            {link.icon === 'codepen' && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2"></polygon>
                <line x1="12" y1="22" x2="12" y2="15.5"></line>
                <polyline points="22 8.5 12 15.5 2 8.5"></polyline>
                <polyline points="2 15.5 12 8.5 22 15.5"></polyline>
                <line x1="12" y1="2" x2="12" y2="8.5"></line>
              </svg>
            )}
          </motion.a>
        ))}
        <motion.div 
          className="w-[1px] h-24 text-light mt-3"
          style={{ backgroundColor: 'var(--para-text)' }}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 96, opacity: 1 }}
          transition={{ 
            delay: 0.6, 
            duration: 0.8,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        />
      </motion.div>

      <div className="fixed right-5 bottom-0 md:flex flex-col items-center gap-6 z-10 hidden">
        <motion.a
          href="mailto:preetynegi32@gmail.com"
          className=""
          style={{ writingMode: 'vertical-rl' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.5, 
            duration: 0.6,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          <span className="tracking-widest text-sm font-mono text-[var(--para-text)] mail--dark-col">preetynegi32@gmail.com</span>
        </motion.a>
        <motion.div 
          className="w-[1px] h-24"
          style={{ backgroundColor: 'var(--para-text)' }}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 96, opacity: 1 }}
          transition={{ 
            delay: 0.7, 
            duration: 0.8,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        />
      </div>

      <div className="max-w-4xl px-8 md:px-16 lg:px-24">
        <motion.p 
          className="--light-col font-mono text-sm md:text-base mb-5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.1, 
            duration: 0.7,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          Hi, my name is
        </motion.p>

        <motion.h1 
          className="text-[#ccd6f6] text-4xl md:text-5  xl lg:text-6xl font-bold mb-3"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.2, 
            duration: 0.7,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          Preeti Negi.
        </motion.h1>

        <motion.p 
          className="text-[var(--para-text)] text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.3, 
            duration: 0.7,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          I build things for the web.
        </motion.p>

        <motion.p 
          className="text-[var(--para-text)] text-base max-w-2xl font-medium leading-relaxed mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.4, 
            duration: 0.7,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          I'm a PHP/Laravel Developer building and maintaining web applications for global tech publications. 
          I specialize in creating secure APIs, server-side logic, and database solutions. 
          Currently focused on delivering accessible, user-friendly products at{' '}
          <a 
            href="https://apsensys.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="--light-col special-border"
          >
            Apsensys Media
          </a>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: 0.5, 
            duration: 0.7,
            ease: [0.6, 0.01, 0.05, 0.95]
          }}
        >
          <a 
        href="mailto:preetynegi32.com" >
            <button className='px-6 py-3 rounded btn2 tracking-wider text-xs'>Hire Me!</button>
          </a>
        </motion.div>
      </div>
    </div>
  );
}