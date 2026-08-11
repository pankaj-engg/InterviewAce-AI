import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaBrain,
  FaRocket,
  FaLightbulb,
} from "react-icons/fa";

import API from "../api/api";
import MainLayout from "../layouts/MainLayout";
import toast from "react-hot-toast";

function CreateInterview() {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [loading, setLoading] = useState(false);

  const generateInterview = async () => {
    if (!role.trim()) {
      toast.error("Please enter a job role");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/interview/generate", {
        role,
        difficulty,
      });

      toast.success("Interview Generated!");

      navigate(`/interview/${res.data.interviewId}`);
    } catch (err) {
      toast.error("Failed to generate interview");
    } finally {
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl p-10"
        >

          <div className="text-center mb-10">

            <FaBrain className="mx-auto text-6xl text-indigo-600 mb-4" />

            <h1 className="text-4xl font-bold">
              Create AI Interview
            </h1>

            <p className="text-gray-500 mt-3">
              Let AI generate a personalized mock interview.
            </p>

          </div>

          <div className="space-y-8">

            <div>

              <label className="font-semibold flex items-center gap-2 mb-3">

                <FaBriefcase />

                Job Role

              </label>

              <input
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Frontend Developer"
                className="w-full border rounded-xl p-4 focus:ring-2 ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="font-semibold mb-4 block">
                Difficulty
              </label>

              <div className="grid grid-cols-3 gap-4">

                {["Easy", "Medium", "Hard"].map((level) => (

                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`rounded-xl p-4 font-semibold transition ${
                      difficulty === level
                        ? "bg-indigo-600 text-white"
                        : "bg-gray-100 hover:bg-indigo-100"
                    }`}
                  >
                    {level}
                  </button>

                ))}

              </div>

            </div>

            <div className="bg-indigo-50 rounded-2xl p-6">

              <div className="flex gap-3">

                <FaLightbulb className="text-yellow-500 text-2xl" />

                <div>

                  <h3 className="font-bold">
                    AI Tip
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Choose Medium difficulty for placement preparation.
                  </p>

                </div>

              </div>

            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={generateInterview}
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl py-4 font-bold text-lg shadow-xl"
            >
              {loading ? (
                "Generating..."
              ) : (
                <>
                  <FaRocket className="inline mr-2" />
                  Generate Interview
                </>
              )}
            </motion.button>

          </div>

        </motion.div>

      </div>
    </MainLayout>
  );
}

export default CreateInterview;