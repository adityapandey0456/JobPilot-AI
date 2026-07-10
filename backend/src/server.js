const express = require("express");
const cors = require("cors");
require("dotenv").config();
const jobRoutes =
require("./routes/jobRoutes");
const connectDB = require("./config/db");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const candidateRoutes =
require("./routes/candidateRoutes");
const autoApplyRoutes =
require("./routes/autoApplyRoutes");
const replyRoutes =
require("./routes/replyRoutes");
const analyticsRoutes =
require("./routes/analyticsRoutes");
const chatRoutes =
require("./routes/chatRoutes");
const app = express();

const applicationRoutes =
require("./routes/applicationRoutes");
// database connect
connectDB();


// middleware
app.use(cors());
app.use(express.json());


// test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "JobPilot AI Backend Running 🚀"
    });
});

const authRoutes =
require("./routes/authRoutes");


app.use(
"/api/auth",
authRoutes
);
const resumeRoutes =
require("./routes/resumeRoutes");


app.use(
"/api/resume",
resumeRoutes
);
const PORT = process.env.PORT || 5000;

app.use(
"/api/applications",
applicationRoutes
);
app.use(
"/api/dashboard",
dashboardRoutes
);
app.use(
"/api/resume",
resumeRoutes
);
app.use(
"/api/candidate",
candidateRoutes
);
app.use(

"/api/jobs",

jobRoutes

);
app.use(
"/api/auto-apply",
autoApplyRoutes
);
app.use(

"/api/replies",

replyRoutes

);
app.use(

"/api/analytics",

analyticsRoutes

);
app.use(
"/api/chat",
chatRoutes
);
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});