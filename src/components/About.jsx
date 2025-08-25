import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./About.css";

const About = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const numParticles = 100;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
      });
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 215, 0, 0.8)";
        ctx.shadowColor = "gold";
        ctx.shadowBlur = 20;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      requestAnimationFrame(animate);
    }

    animate();
    window.addEventListener("resize", () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <section className="about">
      <canvas ref={canvasRef}></canvas>

      <div className="about-content" id="about">
        <motion.h2
          className="about-title"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          About Me
        </motion.h2>

        <motion.p
          className="about-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        >
          I’m <span className="highlight">UQBA</span>, a passionate{" "}
          <span className="highlight">Frontend Developer</span> with strong
          skills in web design, development, and creative graphics. I love
          building stunning, responsive, and VIP-styled websites that truly
          stand out.
        </motion.p>

        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
        >
          {[
            { title: "Web Design", percent: "90%" },
            { title: "Web Development", percent: "65%" },
            { title: "Graphic Design", percent: "85%" },
          ].map((skill, i) => (
            <div key={i} className="stat-card">
              <h3>{skill.title}</h3>
              <p>{skill.percent}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
