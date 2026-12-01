
const express = require("express");
const router = express.Router();

const crmTasks = require("../data/crmTasks");

// Get all CRM tasks
router.get("/tasks", (req, res) => {
  res.status(200).json({
    success: true,
    source: "CRM",
    total: crmTasks.length,
    tasks: crmTasks
  });
});

module.exports = router;
