import React from "react";
import { motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";
import "./Hero.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.5 }
  }
};

const textVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: "easeOut" } }
};

const imageVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: { 
    scale: 1, opacity: 1,
    transition: { duration: 1, ease: "backOut" }
  }
};

const Hero = () => {
  return (
    <motion.section 
      className="hero"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Left Content */}
      <div className="hero-content">
        <motion.h1 variants={textVariants}>
          Hi, I'm <span>UQBA</span>
        </motion.h1>
        <motion.h2 variants={textVariants}>
          A Passionate <span>Frontend Developer</span>
        </motion.h2>
        <motion.p variants={textVariants}>
          I design and build modern, elegant, and fully responsive web applications with outclass animations and VIP styling. 
        </motion.p>

        <motion.div className="hero-buttons" variants={textVariants}>
          <motion.a 
            href="#contact" 
            className="btn btn-primary"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            Hire Me <FaArrowRight className="icon" />
          </motion.a>
          <motion.a 
            href="#projects" 
            className="btn btn-secondary"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            View Projects <FaDownload className="icon" />
          </motion.a>
        </motion.div>
      </div>

      {/* Right Image */}
      <motion.div 
        className="hero-image"
        variants={imageVariants}
        animate={{ 
          y: [0, -15, 0], 
          transition: { duration: 4, repeat: Infinity } 
        }}
      >
        <img src='/profile.png' alt="UQBA" />
        <div className="glow"></div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;
