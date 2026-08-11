const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const interviewController = require("../controllers/interviewController");

router.post("/create", authMiddleware, interviewController.createInterview);

router.post("/generate", authMiddleware, interviewController.generateQuestions);

router.get("/history", authMiddleware, interviewController.getUserInterviews);

router.post(
  "/submit",
  authMiddleware,
  interviewController.submitInterview
);
router.get(
  "/:id",
  authMiddleware,
  interviewController.getInterviewById
);
router.delete(
  "/:id",
  authMiddleware,
  interviewController.deleteInterview
);

module.exports = router;