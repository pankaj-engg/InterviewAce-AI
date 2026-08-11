const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },

    questions: [
      {
        type: String,
      },
    ],

    answers: [
      {
        type: String,
      },
    ],

    score: {
      type: Number,
      default: 0,
    },

    feedback: {
  overall: {
    type: String,
    default: "",
  },
  strengths: [
    {
      type: String,
    },
  ],
  improvements: [
    {
      type: String,
    },
  ],
 },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Interview", interviewSchema);