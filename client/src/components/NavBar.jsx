import { NavLink, useNavigate } from "react-router-dom";
import { FiHome, FiPlusCircle, FiClock, FiLogOut } from "react-icons/fi";
import { motion } from "framer-motion";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/login");

  };

  const linkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl transition ${
      isActive
        ? "bg-indigo-600 text-white"
        : "text-gray-600 hover:bg-gray-100"
    }`;

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200"
    >

      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-3xl font-extrabold text-indigo-600">

          🤖 InterviewAce AI

        </h1>

        <div className="flex gap-3">

          <NavLink to="/dashboard" className={linkStyle}>
            <FiHome />
            Dashboard
          </NavLink>

          <NavLink to="/create-interview" className={linkStyle}>
            <FiPlusCircle />
            Create
          </NavLink>

          <NavLink to="/history" className={linkStyle}>
            <FiClock />
            History
          </NavLink>

        </div>

        <div className="flex items-center gap-4">

          <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">

            P

          </div>

          <button
            onClick={logout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
          >
            <FiLogOut />
            Logout
          </button>

        </div>

      </div>

    </motion.nav>
  );
}

export default Navbar;