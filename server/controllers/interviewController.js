const Interview = require("../models/Interview");
const {

generateQuestions: generateAIQuestions,

evaluateAnswers,

} = require("../utils/gemini");
// CREATE interview
exports.createInterview = async (req, res) => {
  try {
    res.json({ message: "create working" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET history
exports.getUserInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.json({
      count: interviews.length,
      interviews,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// GET interview by ID
exports.getInterviewById = async (req, res) => {
  try {
    const interview = await Interview.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    res.json(interview);

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
// DELETE interview by ID
exports.deleteInterview = async (req, res) => {
  try {
    const interview = await Interview.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!interview) {
      return res.status(404).json({
        message: "Interview not found",
      });
    }

    res.json({
      message: "Interview deleted successfully",
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};
// AI generate + save
exports.generateQuestions = async (req, res) => {
  try {
    const { role, difficulty } = req.body;

    const data = await generateAIQuestions(role, difficulty);

    const interview = await Interview.create({
      user: req.user.id,
      role,
      difficulty,
      questions: data.questions,
      answers: [],
      score: 0,
      feedback: "",
    });

    res.json({
  message: "AI interview generated successfully",
  interview,
});


  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
// SUBMIT interview
exports.submitInterview = async (req, res) => {

try {

const { interviewId, answers } = req.body;

const interview = await Interview.findById(interviewId);

if (!interview) {

return res.status(404).json({ message: "Interview not found" });

}

const evaluation = await evaluateAnswers(

interview.role,

interview.questions,

answers

);

interview.answers = answers;

interview.score = evaluation.score;

interview.feedback = {
  overall: evaluation.feedback,
  strengths: evaluation.strengths,
  improvements: evaluation.improvements,
};

await interview.save();

res.json({

message: "Interview evaluated successfully",

score: evaluation.score,

feedback: evaluation.feedback,

strengths: evaluation.strengths,

improvements: evaluation.improvements,

interview,

});

} catch (err) {

res.status(500).json({ error: err.message });

}

};