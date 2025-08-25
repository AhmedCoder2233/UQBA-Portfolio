import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub, FaTwitter, FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

const navVariants = {
  hidden: { y: -80, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1, 
    transition: { duration: 1, ease: "easeOut" } 
  }
};

const linkVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 }
  })
};

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  return (
    <motion.header 
      className="header"
      variants={navVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Logo */}
      <motion.div 
        className="logo"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: "backOut" }}
      >
        <span>U</span>QBA
      </motion.div>

      {/* Hamburger Button (Mobile) */}
      <div className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* Navigation */}
      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <ul>
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              custom={i}
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              whileHover={{ scale: 1.2, color: "#d4af37" }}
              onClick={() => setMenuOpen(false)} // close on click
            >
            <a href={`#${link.toLowerCase()}`} className="decor">{link}</a>
            </motion.li>
          ))}
        </ul>
      </nav>

      {/* Social Icons */}
      <div className="social-icons">
        <motion.a 
          href="#" 
          whileHover={{ scale: 1.3, rotate: 10 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <FaLinkedin />
        </motion.a>
        <motion.a 
          href="#" 
          whileHover={{ scale: 1.3, rotate: -10 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <FaGithub />
        </motion.a>
        <motion.a 
          href="#" 
          whileHover={{ scale: 1.3, rotate: 10 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <FaTwitter />
        </motion.a>
      </div>
    </motion.header>
  );
};

export default Header;
