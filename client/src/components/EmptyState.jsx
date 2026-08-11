import { FaInbox } from "react-icons/fa";
import { Link } from "react-router-dom";

function EmptyState() {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-12 text-center">

      <FaInbox className="mx-auto text-7xl text-indigo-400" />

      <h2 className="text-3xl font-bold mt-6">
        No Interviews Yet
      </h2>

      <p className="text-gray-500 mt-4">
        Create your first AI interview and start practicing.
      </p>

      <Link
        to="/create-interview"
        className="inline-block mt-8 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-xl"
      >
        Create Interview
      </Link>

    </div>
  );
}

export default EmptyState;