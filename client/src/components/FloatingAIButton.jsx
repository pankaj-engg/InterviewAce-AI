import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaRobot } from "react-icons/fa";

const tips = [
  "Always explain your thought process before giving the final answer.",
  "Use real project examples whenever possible.",
  "Maintain eye contact during interviews.",
  "Clarify the problem before solving it.",
  "Mention time & space complexity in coding rounds.",
  "Think aloud while solving problems.",
  "Use the STAR method for HR questions.",
  "Summarize your answer in one sentence at the end."
];

function FloatingAIButton() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const nextTip = () => {
    setIndex((prev) => (prev + 1) % tips.length);
  };

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        onClick={() => setOpen(!open)}
        className="fixed bottom-8 right-8 w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-2xl z-50"
      >
        <FaRobot className="mx-auto text-2xl"/>
      </motion.button>

      <AnimatePresence>

      {open && (

      <motion.div
      initial={{opacity:0,y:30}}
      animate={{opacity:1,y:0}}
      exit={{opacity:0,y:30}}
      className="fixed bottom-28 right-8 w-80 bg-white rounded-3xl shadow-2xl p-6 z-50"
      >

      <h2 className="font-bold text-xl mb-3">
      🤖 AI Coach
      </h2>

      <p className="text-gray-600 leading-7">
      {tips[index]}
      </p>

      <button
      onClick={nextTip}
      className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-2"
      >
      Next Tip
      </button>

      </motion.div>

      )}

      </AnimatePresence>

    </>
  );
}

export default FloatingAIButton;