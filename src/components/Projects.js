import React from "react";
import { motion } from "framer-motion";

const projectList = [
  { name: "E-commerce App", description: "A React app that allows users to browse and buy pet products." },
  { name: "Task Manager", description: "A productivity app that manages task like for students." },
  { name: "Portfolio Site", description: "This portfolio website." },
];

const Projects = ({ animateItems = false }) => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1 }}
    >
      <h2>My Projects</h2>
      <ul>
        {projectList.map((project, index) => (
          <motion.li
            key={index}
            initial={animateItems ? { scale: 0 } : {}}
            animate={animateItems ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, x: 5 }}
          >
            <strong>{project.name}</strong> — {project.description}
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};

export default Projects;
