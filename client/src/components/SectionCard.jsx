import { motion } from "framer-motion";

function SectionCard({ title, children }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-3xl shadow-lg p-6"
    >
      <h2 className="text-2xl font-bold mb-5">
        {title}
      </h2>

      {children}
    </motion.div>
  );
}

export default SectionCard;