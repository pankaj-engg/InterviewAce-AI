const Interview = require("../models/Interview");

exports.getDashboard = async (req, res) => {
  try {

    const interviews = await Interview.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    const totalInterviews = interviews.length;

    const totalScore = interviews.reduce(
      (sum, interview) => sum + interview.score,
      0
    );

    const averageScore =
      totalInterviews > 0
        ? Math.round(totalScore / totalInterviews)
        : 0;

    const highestScore =
      totalInterviews > 0
        ? Math.max(...interviews.map((i) => i.score))
        : 0;

    const lowestScore =
      totalInterviews > 0
        ? Math.min(...interviews.map((i) => i.score))
        : 0;

    const latestInterview =
      totalInterviews > 0 ? interviews[0] : null;

    res.json({
      totalInterviews,
      averageScore,
      highestScore,
      lowestScore,
      latestInterview,
    });

  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};