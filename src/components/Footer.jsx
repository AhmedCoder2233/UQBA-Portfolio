import React from "react";
import { motion } from "framer-motion";
import "./Footer.css"

const Footer = () => {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
    >
      <p>© {new Date().getFullYear()} Your Portfolio. All Rights Reserved.</p>
    </motion.footer>
  );
};

export default Footer;
