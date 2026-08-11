import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Loader from "../components/Loader";
import API from "../api/api";
import MainLayout from "../layouts/MainLayout";

function Interview() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [interview, setInterview] = useState(null);

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [answers, setAnswers] = useState([]);

  useEffect(() => {
    fetchInterview();
  }, []);

  const fetchInterview = async () => {
    try {
      const res = await API.get(`/interview/${id}`);

      setInterview(res.data);

      setAnswers(
        new Array(res.data.questions.length).fill("")
      );
    } catch (err) {
      toast.error("Failed to load interview");
    }

    setLoading(false);
  };

  const handleAnswer = (value) => {
    const copy = [...answers];
    copy[currentQuestion] = value;
    setAnswers(copy);
  };

  const nextQuestion = () => {
    if (currentQuestion < interview.questions.length - 1)
      setCurrentQuestion(currentQuestion + 1);
  };

  const previousQuestion = () => {
    if (currentQuestion > 0)
      setCurrentQuestion(currentQuestion - 1);
  };

  const submitInterview = async () => {
    try {
      const res = await API.post("/interview/submit", {
        interviewId: id,
        answers,
      });

      toast.success("Interview Submitted");

      navigate(`/feedback/${id}`, {
        state: res.data,
      });

    } catch (err) {
      toast.error("Submission Failed");
    }
  };

  if (loading)
    return (
      <MainLayout>
        Loading...
      </MainLayout>
    );

  const progress =
    ((currentQuestion + 1) /
      interview.questions.length) *
    100;

  return (
    <MainLayout>

      <div className="max-w-5xl mx-auto">

        <div className="bg-white rounded-3xl shadow-xl p-10">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-3xl font-bold">

                {interview.role}

              </h1>

              <p className="text-gray-500">

                {interview.difficulty}

              </p>

            </div>

            <div className="text-xl font-semibold">

              {currentQuestion + 1} /
              {interview.questions.length}

            </div>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-3 mt-8">

            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          <motion.div
            key={currentQuestion}
            initial={{
              opacity: 0,
              x: 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            className="mt-12"
          >

            <h2 className="text-2xl font-bold">

              Question {currentQuestion + 1}

            </h2>

            <p className="mt-5 text-lg">

              {
                interview.questions[
                  currentQuestion
                ]
              }

            </p>

            <textarea
              rows={8}
              value={
                answers[currentQuestion]
              }
              onChange={(e) =>
                handleAnswer(e.target.value)
              }
              placeholder="Type your answer..."
              className="w-full mt-8 border rounded-2xl p-5 outline-none focus:ring-2 ring-indigo-500"
            />

          </motion.div>

          <div className="flex justify-between mt-10">

            <button
              onClick={previousQuestion}
              disabled={currentQuestion === 0}
              className="px-6 py-3 rounded-xl bg-gray-300"
            >
              Previous
            </button>

            {currentQuestion ===
            interview.questions.length - 1 ? (

              <button
                onClick={submitInterview}
                className="px-8 py-3 rounded-xl bg-green-600 text-white"
              >
                Submit Interview
              </button>

            ) : (

              <button
                onClick={nextQuestion}
                className="px-8 py-3 rounded-xl bg-indigo-600 text-white"
              >
                Next
              </button>

            )}

          </div>

        </div>

      </div>

    </MainLayout>
  );
}

export default Interview;