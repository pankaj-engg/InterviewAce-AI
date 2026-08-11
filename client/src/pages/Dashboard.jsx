import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import API from "../api/api";
import MainLayout from "../layouts/MainLayout";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
function Dashboard() {
  <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-cyan-600 rounded-3xl p-10 text-white shadow-xl">

<h1 className="text-5xl font-bold">
👋 Welcome Back
</h1>

<p className="mt-4 text-xl opacity-90">
Keep practicing consistently and let AI help you crack your dream interview.
</p>

<div className="flex gap-4 mt-8 flex-wrap">

<div className="bg-white/20 px-5 py-3 rounded-xl">
🔥 {data.totalInterviews} Interviews
</div>

<div className="bg-white/20 px-5 py-3 rounded-xl">
🏆 {data.highestScore}% Best Score
</div>

<div className="bg-white/20 px-5 py-3 rounded-xl">
🎯 {data.averageScore}% Average
</div>

</div>

</div>
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const tips = [
  {
    title: "Communicate Clearly",
    text: "Interviewers don't only evaluate correctness. They also assess how clearly you explain your thinking."
  },
  {
    title: "Think Before You Answer",
    text: "Take 10–15 seconds to organize your thoughts before answering technical questions."
  },
  {
    title: "Use Real Projects",
    text: "Whenever possible, support your answers with examples from projects you've actually built."
  },
  {
    title: "Be Honest",
    text: "If you don't know something, explain how you would approach learning or solving it."
  },
  {
    title: "Practice Out Loud",
    text: "Speaking your answers aloud improves confidence and communication during interviews."
  },
  {
    title: "Know Your Resume",
    text: "Every project and skill on your resume is fair game. Be prepared to discuss each one."
  }
];

const randomTip = tips[Math.floor(Math.random() * tips.length)];

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get("/dashboard");
        setData(res.data);
      } catch (err) {
        console.log(err);
      }

      setLoading(false);
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <div className="text-center text-2xl mt-20">
          Loading Dashboard...
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-4xl font-bold">
            Welcome Back 👋
          </h1>

          <p className="text-gray-500 mt-2">
            Let's crack your next interview.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          <StatCard
            title="Total Interviews"
            value={data.totalInterviews}
            icon="📚"
            color="bg-blue-100"
          />

          <StatCard
            title="Average Score"
            value={`${data.averageScore}%`}
            icon="🎯"
            color="bg-green-100"
          />

          <StatCard
            title="Highest Score"
            value={data.highestScore}
            icon="🏆"
            color="bg-yellow-100"
          />

          <StatCard
            title="Lowest Score"
            value={data.lowestScore}
            icon="📉"
            color="bg-red-100"
          />
        </div>
<SectionCard title="💡 AI Tip of the Day">

  <h3 className="text-xl font-semibold text-indigo-600 mb-3">
    {randomTip.title}
  </h3>

  <p className="text-gray-600 leading-8">
    {randomTip.text}
  </p>

</SectionCard>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">
              Latest Interview
            </h2>

            {data.latestInterview ? (
              <div className="space-y-3">
                <p>
                  <strong>Role:</strong>{" "}
                  {data.latestInterview.role}
                </p>

                <p>
                  <strong>Difficulty:</strong>{" "}
                  {data.latestInterview.difficulty}
                </p>

                <p>
                  <strong>Score:</strong>{" "}
                  {data.latestInterview.score}
                </p>
              </div>
            ) : (
              <p>No Interview Yet.</p>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">
              Quick Actions
            </h2>

            <div className="grid gap-4">

  <Link
    to="/create-interview"
    className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 hover:scale-105 transition"
  >
    <h3 className="text-xl font-bold">
      🚀 Create Interview
    </h3>

    <p className="opacity-90 mt-2">
      Generate a new AI-powered mock interview.
    </p>
  </Link>

  <Link
    to="/history"
    className="bg-slate-800 text-white rounded-2xl p-5 hover:scale-105 transition"
  >
    <h3 className="text-xl font-bold">
      📜 Interview History
    </h3>

    <p className="opacity-90 mt-2">
      Review your previous interviews and scores.
    </p>
  </Link>

</div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;