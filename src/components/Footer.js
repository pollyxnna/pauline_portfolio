import React from "react";
import { motion } from "framer-motion";

const Footer = ({ animateContent = false }) => {
  return (
    <motion.footer
      id="contacts"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <motion.p
        initial={animateContent ? { scale: 0 } : {}}
        animate={animateContent ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0 }}
      >
        📧 Contact me at: <a href="email">maye.polly0428@gmail.com</a>
      </motion.p>
      <motion.p
        initial={animateContent ? { scale: 0 } : {}}
        animate={animateContent ? { scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        📧 Mobile No: 09708406626
      </motion.p>
    </motion.footer>
  );
};

export default Footer;
