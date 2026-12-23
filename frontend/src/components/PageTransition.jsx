import { useEffect } from "react";
import { motion } from "framer-motion";

/* The first page arrives as finished HTML, so it must be visible at once.
   Only later in-app navigation fades in. */
let firstPage = true;

export default function PageTransition({ children }) {
  useEffect(() => {
    firstPage = false;
  }, []);

  return (
    <motion.div
      initial={firstPage ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
