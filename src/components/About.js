import React from "react";
import { motion } from "framer-motion";

const About = ({ animateOvals = false }) => {
  return (
    <section id="about" className="about">
      <h2>Know About Me</h2>
     <p>
        I quite enjoy to explore how to building web applications that are functional and visually
        appealing. I specialize in Java, React, HTML, CSS, and JavaScript.
      </p> 
      <motion.div
        className="detail-oval"
        initial={animateOvals ? { scale: 0 } : {}}
        animate={animateOvals ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0 }}
        whileHover={{ scale: 1.05 }}
      >
        <strong>Full Name:</strong> Pauline Mae A. Ceballos
      </motion.div>
      <motion.div
        className="detail-oval"
        initial={animateOvals ? { scale: 0 } : {}}
        animate={animateOvals ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        whileHover={{ scale: 1.05 }}
      >
        <strong>Age:</strong> 20
      </motion.div>
      <motion.div
        className="detail-oval"
        initial={animateOvals ? { scale: 0 } : {}}
        animate={animateOvals ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
      >
        <strong>Gender:</strong> Female
      </motion.div>
      <motion.div
        className="detail-oval"
        initial={animateOvals ? { scale: 0 } : {}}
        animate={animateOvals ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
      >
        <strong>Course:</strong> Bachelor of Science in Computer Science
      </motion.div>
    </section>
  );
};

export default About;
