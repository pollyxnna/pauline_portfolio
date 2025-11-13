import React from "react";
import { motion } from "framer-motion";

const Navbar = ({ onOpenModal }) => {
  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ul>
        <li>
          <button onClick={() => onOpenModal('about')}>About</button>
        </li>
        <li>
          <button onClick={() => onOpenModal('projects')}>Projects</button>
        </li>
        <li>
          <button onClick={() => onOpenModal('contacts')}>Contacts</button>
        </li>
      </ul>
    </motion.nav>
  );
};

export default Navbar;
