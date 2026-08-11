import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaChartLine,
  FaLightbulb,
  FaRedo,
  FaHome,
} from "react-icons/fa";
import Loader from "../components/Loader";
import MainLayout from "../layouts/MainLayout";

function Feedback() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <MainLayout>
        <div className="text-center mt-20">
          No feedback available.
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>

      <div className="max-w-5xl mx-auto space-y-8">

        {/* SCORE */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-xl p-10 text-center"
        >

          <FaChartLine className="mx-auto text-6xl text-indigo-600" />

          <h1 className="text-4xl font-bold mt-5">
            Interview Report
          </h1>

          <div className="mt-10">

            <div className="w-44 h-44 rounded-full bg-gradient-to-r from-green-500 to-indigo-600 mx-auto flex items-center justify-center text-white text-5xl font-bold shadow-2xl">

              {state.score}

            </div>

            <p className="text-gray-500 mt-5">
              Overall Performance Score
            </p>

          </div>

        </motion.div>

        {/* FEEDBACK */}

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-2xl font-bold flex items-center gap-3">

              <FaCheckCircle className="text-green-600"/>

              Strengths

            </h2>

            <ul className="mt-6 space-y-4">

              {state.strengths.map((item,index)=>(
                <li key={index}>
                  ✅ {item}
                </li>
              ))}

            </ul>

          </div>

          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-2xl font-bold">

              📚 Improvements

            </h2>

            <ul className="mt-6 space-y-4">

              {state.improvements.map((item,index)=>(
                <li key={index}>
                  ⚠ {item}
                </li>
              ))}

            </ul>

          </div>

        </div>

        {/* AI FEEDBACK */}

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <h2 className="text-2xl font-bold flex items-center gap-3">

            <FaLightbulb className="text-yellow-500"/>

            AI Recommendation

          </h2>

          <p className="mt-6 text-gray-700 leading-8">

            {state.feedback}

          </p>

        </div>

        {/* BUTTONS */}

        <div className="flex flex-wrap justify-center gap-6">

          <button
            onClick={()=>navigate("/create-interview")}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl"
          >
            <FaRedo className="inline mr-2"/>
            Retake Interview
          </button>

          <button
            onClick={()=>navigate("/dashboard")}
            className="bg-gray-800 hover:bg-black text-white px-8 py-3 rounded-xl"
          >
            <FaHome className="inline mr-2"/>
            Dashboard
          </button>

        </div>

      </div>

    </MainLayout>
  );
}

export default Feedback;