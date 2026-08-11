import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
// import Loader from "../components/Loader";
import API from "../api/api";
import MainLayout from "../layouts/MainLayout";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

function History() {
  const [loading, setLoading] = useState(true);
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await API.get("/interview");

      setInterviews(res.data.interviews);

    } catch (err) {
      toast.error("Failed to load history");
    }

    setLoading(false);
  };

  const deleteInterview = async (id) => {
    try {

      await API.delete(`/interview/${id}`);

      setInterviews(
        interviews.filter((item) => item._id !== id)
      );

      toast.success("Interview Deleted");

    } catch {

      toast.error("Delete Failed");

    }
  };

  if (loading)
    return (
      <MainLayout>
        <Loader />
      </MainLayout>
    );

  return (
    <MainLayout>

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-10">
          Interview History
        </h1>

        {interviews.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid md:grid-cols-2 gap-6">

            {interviews.map((item) => (

              <div
                key={item._id}
                className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition"
              >

                <h2 className="text-2xl font-bold">
                  {item.role}
                </h2>

                <p className="text-gray-500 mt-2">
                  {item.difficulty}
                </p>

                <div className="flex justify-between mt-6">

                  <span className="font-bold text-indigo-600">
                    {item.score}%
                  </span>

                  <span>
                    {new Date(
                      item.createdAt
                    ).toLocaleDateString()}
                  </span>

                </div>

                <div className="flex gap-3 mt-8">

                  <Link
                    to={`/feedback/${item._id}`}
                    className="flex-1 bg-indigo-600 text-white rounded-xl py-2 text-center"
                  >
                    View
                  </Link>

                  <button
                    onClick={() =>
                      deleteInterview(item._id)
                    }
                    className="flex-1 bg-red-500 text-white rounded-xl py-2"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </MainLayout>
  );
}

export default History;