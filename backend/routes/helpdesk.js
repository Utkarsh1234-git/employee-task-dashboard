
const express = require("express");
const router = express.Router();

const helpdeskTasks = require("../data/helpdeskTasks");

// Get all Helpdesk tasks
router.get("/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    source: "Helpdesk",
    total: helpdeskTasks.length,
    tasks: helpdeskTasks
  });
});

module.exports = router;
