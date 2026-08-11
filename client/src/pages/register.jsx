import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUser, FaRobot } from "react-icons/fa";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

import API from "../api/api";

function Register() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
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

      await API.post("/auth/register", formData);

      toast.success("Registration Successful!");

      navigate("/login");

    } catch (err) {

      toast.error(
        err.response?.data?.message || "Registration Failed"
      );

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

        {/* LEFT */}

        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-indigo-700 via-purple-700 to-indigo-900 text-white p-12">

          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="mb-8"
          >
            <FaRobot size={70} />
          </motion.div>

          <h1 className="text-5xl font-extrabold">
            Join InterviewAce AI
          </h1>

          <p className="mt-5 text-lg text-indigo-100 leading-8">
            Build confidence, practice interviews,
            and receive AI-powered feedback that helps
            you land your dream job.
          </p>

          <div className="mt-12 space-y-5">

            <div className="bg-white/10 rounded-2xl p-5">
              🚀 Unlimited AI Interviews
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              📊 Detailed Performance Reports
            </div>

            <div className="bg-white/10 rounded-2xl p-5">
              🎯 Improve Every Attempt
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="p-10 md:p-12">

          <h2 className="text-4xl font-bold text-gray-800">
            Create Account 🚀
          </h2>

          <p className="text-gray-500 mt-2">
            Start your AI interview journey today.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-6"
          >

            <div>

              <label className="text-sm font-semibold">
                Full Name
              </label>

              <div className="flex items-center mt-2 border rounded-xl px-4 py-3 focus-within:ring-2 ring-indigo-500">

                <FaUser className="text-gray-400" />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="ml-3 w-full outline-none bg-transparent"
                />

              </div>

            </div>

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
                  placeholder="Create password"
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

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-bold shadow-xl"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </motion.button>

          </form>

          <p className="mt-8 text-center text-gray-600">

            Already have an account?

            <Link
              to="/login"
              className="ml-2 text-indigo-600 font-bold hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </motion.div>

    </div>
  );
}

export default Register;