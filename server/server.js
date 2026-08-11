const cors = require("cors");
const express = require("express");
const dotenv = require("dotenv");
const dashboardRoutes = require("./routes/dashboard");

dotenv.config();

const connectDB = require("./config/db");
connectDB();

const app = express();
app.use(express.json());
app.use(cors());

app.use(express.json());
// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/interview", require("./routes/interview"));
app.use("/api/dashboard", dashboardRoutes);
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});