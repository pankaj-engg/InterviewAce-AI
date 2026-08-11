import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import { AuthContext } from "../context/AuthContext";
import API from "../api/api";

function Login() {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post("/auth/login", formData);

      login(res.data.token);

      toast.success("Welcome back!");

      navigate("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-700 via-purple-700 to-cyan-500 flex items-center justify-center p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl max-w-6xl w-full grid md:grid-cols-2 overflow-hidden"
      >

        {/* LEFT PANEL */}

        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-900 text-white p-12">

          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
            }}
            className="mb-8"
          >
            <FaRobot size={70} />
          </motion.div>

          <h1 className="text-5xl font-extrabold">
            InterviewAce AI
          </h1>

          <p className="mt-5 text-lg text-indigo-100 leading-8">
            Practice mock interviews powered by AI,
            receive instant feedback,
            and become interview-ready.
          </p>

          <div className="mt-12 space-y-5">

            <div className="bg-white/10 rounded-2xl p-5">
              🤖 AI Generated Interviews
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              📊 Performance Dashboard
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              🎯 Personalized Feedback
            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="p-10 md:p-12">

          <h2 className="text-4xl font-bold text-gray-800">
            Welcome Back 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Continue your AI interview journey.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            {/* EMAIL */}

            <div>

              <label className="text-sm font-semibold">
                Email
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 ring-indigo-500">

                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="ml-3 w-full outline-none bg-transparent"
                />

              </div>

            </div>

            {/* PASSWORD */}

            <div>

              <label className="text-sm font-semibold">
                Password
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 ring-indigo-500">

                <FaLock className="text-gray-400" />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter password"
                  required
                  className="ml-3 w-full outline-none bg-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-2xl hover:scale-110 transition"
                >
                  {showPassword ? "🤖" : "🙈"}
                </button>

              </div>

            </div>

            {/* LOGIN BUTTON */}

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-bold shadow-xl"
            >
              {loading ? "Logging in..." : "Login"}
            </motion.button>

          </form>

          <p className="mt-8 text-center text-gray-600">

            Don't have an account?

            <Link
              to="/register"
              className="ml-2 text-indigo-600 font-bold hover:underline"
            >
              Register
            </Link>

          </p>

        </div>

      </motion.div>

    </div>
  );
}

export default Login;