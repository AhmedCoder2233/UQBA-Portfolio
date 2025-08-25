import React from "react";
import { motion } from "framer-motion";
import "./Projects.css";

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <motion.h2
        className="projects-title"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        My <span>Projects</span>
      </motion.h2>

      <motion.div
        className="project-card"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="project-image">
          {/* yaha apni project image ka path dalna */}
          <img src="/project.png" alt="Project" />
        </div>
        <div className="project-content">
          <h3>PrintMax Design</h3>
          <p>
            A modern printing website with animations, elegant UI, and full
            e-commerce functionality. Built with React, Framer Motion, and
            custom CSS.
          </p>
          <a href="https://pizza-website-henna.vercel.app" target="_blank" rel="noreferrer" className="project-btn">
            View Project
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
