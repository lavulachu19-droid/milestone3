
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

app.use(express.json());

// Database Connection
connectDB();

// Routes
const taskRoutes = require("./routes/taskRoutes");

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Task Management API is Running Successfully"
    });
});

app.use("/api/tasks", taskRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
