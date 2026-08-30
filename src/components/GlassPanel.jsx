import { motion } from "framer-motion";

function GlassPanel({ children, className = "", hover = false }) {
  return (
    <motion.div
      className={`glass-panel ${className}`.trim()}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
    >
      {children}
    </motion.div>
  );
}

export default GlassPanel;
