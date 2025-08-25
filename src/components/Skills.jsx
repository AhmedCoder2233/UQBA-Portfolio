import React from "react";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaBootstrap, FaCode, FaPaintBrush, FaLaptopCode } from "react-icons/fa";
import { SiJquery } from "react-icons/si";
import "./Skills.css";

const skillsData = [
  { name: "HTML", percent: 95, icon: <FaHtml5 /> },
  { name: "CSS", percent: 90, icon: <FaCss3Alt /> },
  { name: "JavaScript", percent: 55, icon: <FaJs /> },
  { name: "Bootstrap", percent: 80, icon: <FaBootstrap /> },
  { name: "Jquery", percent: 75, icon: <SiJquery /> },
];

const profSkills = [
  { name: "Web Design", percent: 90, icon: <FaPaintBrush /> },
  { name: "Web Development", percent: 65, icon: <FaLaptopCode /> },
  { name: "Graphic Design", percent: 85, icon: <FaCode /> },
];

const Skills = () => {
  return (
    <div className="skills-container" id="skills">
      <h2 className="skills-title">Coding Skills</h2>
      <div className="skills-grid">
        {skillsData.map((skill, index) => (
          <div key={index} className="skill-card">
            <span className="icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
            <motion.div
              className="progress-bar"
              initial={{ width: "0%" }}
              whileInView={{ width: `${skill.percent}%` }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              viewport={{ once: false }}
            />
            <span className="percent">{skill.percent}%</span>
          </div>
        ))}
      </div>

      <h2 className="skills-title">Professional Skills</h2>
      <div className="skills-grid">
        {profSkills.map((skill, index) => (
          <div key={index} className="skill-card">
            <span className="icon">{skill.icon}</span>
            <span className="skill-name">{skill.name}</span>
            <motion.div
              className="progress-bar"
              initial={{ width: "0%" }}
              whileInView={{ width: `${skill.percent}%` }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              viewport={{ once: false }}
            />
            <span className="percent">{skill.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
