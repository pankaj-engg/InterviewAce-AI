import { Link } from "react-router-dom";
import { FaRobot } from "react-icons/fa";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white">

      <FaRobot className="text-8xl" />

      <h1 className="text-8xl font-bold mt-6">
        404
      </h1>

      <p className="mt-4 text-xl">
        Looks like our AI couldn't find this page.
      </p>

      <Link
        to="/dashboard"
        className="mt-8 bg-white text-indigo-700 px-8 py-3 rounded-xl font-bold"
      >
        Back to Dashboard
      </Link>

    </div>
  );
}

export default NotFound;