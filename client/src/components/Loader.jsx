import { motion } from "framer-motion";
import { FaRobot } from "react-icons/fa";

function Loader() {
  return (
    <div className="min-h-[300px] flex flex-col justify-center items-center">

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <FaRobot className="text-6xl text-indigo-600" />
      </motion.div>

      <p className="mt-5 text-xl font-semibold text-gray-600">
        AI is thinking...
      </p>

    </div>
  );
}

export default Loader;