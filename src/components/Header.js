import React from "react";
import { motion } from "framer-motion";

const Header = () => {
  return (
    <motion.header
      className="header"
      whileHover={{ scale: 1.05, rotate: 2 }} // Animate on hover
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <h1>Welcome to my Portfolio</h1>
      <p>I am Pauline Ceballos, a current 3rd year at University of Cabuyao (Pamantasan ng Cabuyao).</p>
    </motion.header>
  );
};

export default Header;
