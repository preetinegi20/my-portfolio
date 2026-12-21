import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);
  const customEase = [0.6, 0.01, 0.05, 0.95];
  const [menuOpen, setMenuOpen] = useState(false);
useEffect(() => {
  if (menuOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }

  return () => {
    document.body.style.overflow = "auto";
  };
}, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
        setIsHidden(true);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

const navItems = [
  { num: "01.", label: "About", href: "/#about" },
  { num: "02.", label: "Experience", href: "/#experience" },
  { num: "03.", label: "Work", href: "/#work" },
  { num: "04.", label: "Contact", href: "/#contact" },
];


  const container = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const linkItem = {
    hidden: { opacity: 0, y: -20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: customEase,
      },
    },
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, x: "100%" },
    show: { 
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: customEase,
      },
    },
    exit: { 
      opacity: 0,
      x: "100%",
      transition: {
        duration: 0.4,
        ease: customEase,
      },
    },
  };

  const mobileNavItem = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
    },
  };

  const mobileContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.15,
      },
    },
  };

  return (
    <motion.header
      className={`
        fixed top-0 left-0 right-0 z-50 w-full px-6 md:px-12 py-8
        flex justify-between items-center
        transition-all duration-300 ease-in-out
        ${isScrolled ? "backdrop-blur-md shadow-lg" : "bg-transparent"}
        ${isHidden ? "-translate-y-full" : "translate-y-0"}
      `}
      initial="hidden"
      animate="show"
    >
      <div></div>

      <motion.button
        className="md:hidden z-50 flex flex-col gap-1.5 w-8 cursor-pointer"
        onClick={() => setMenuOpen(!menuOpen)}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.span
          className="block h-[2px] bg-[var(--light-col)] origin-center"
          animate={{
            rotate: menuOpen ? 45 : 0,
            y: menuOpen ? 8 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
        <motion.span
          className="block h-[2px] bg-[var(--light-col)]"
          animate={{
            opacity: menuOpen ? 0 : 1,
          }}
          transition={{ duration: 0.2 }}
        />
        <motion.span
          className="block h-[2px] bg-[var(--light-col)] origin-center"
          animate={{
            rotate: menuOpen ? -45 : 0,
            y: menuOpen ? -8 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        />
      </motion.button>

      <motion.nav 
        className="hidden md:flex items-center gap-12 text-xs"
        variants={container}
      >
        <motion.ul 
          className="flex list-none gap-12 items-center leading-none tracking-wider"
          variants={container}
        >
          {navItems.map((item) => (
            <motion.li
              key={item.label}
              variants={linkItem}
            >
              <a href={item.href} className="anch">
                <span className="--light-col">{item.num}</span>
                {item.label}
              </a>
            </motion.li>
          ))}
        </motion.ul>

        <motion.button
          className="px-4 py-2 rounded btn"
          variants={linkItem}
        >
          Resume
        </motion.button>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="show"
            exit="exit"
            className="absolute p-8 pt-15 top-0 bg-[#0e1f30] right-0 flex flex-col items-start justify-center gap-8 md:hidden w-[60vw] "
          >
            <motion.div
              variants={mobileContainer}
              initial="hidden"
              animate="show"
              className="flex flex-col gap-6"
            >
              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-wider anch"
                  variants={mobileNavItem}
                >
                  <span className="--light-col font-mono mr-2">{item.num}</span>
                  {item.label}
                </motion.a>
              ))}

              <button
                className="md:py-3 rounded btn mt-4 text-sm p-2"
                variants={mobileNavItem}
                onClick={() => setMenuOpen(false)}
              >
                Resume
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}