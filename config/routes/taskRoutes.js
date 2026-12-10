
const express = require("express");
const router = express.Router();

const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// CREATE TASK
router.post("/", createTask);

// GET ALL TASKS
router.get("/", getTasks);

// TASK STATISTICS
router.get("/stats", getTaskStats);

// GET SINGLE TASK
router.get("/:id", getTaskById);

// UPDATE TASK
router.patch("/:id", updateTask);

// DELETE TASK
router.delete("/:id", deleteTask);

module.exports = router;
