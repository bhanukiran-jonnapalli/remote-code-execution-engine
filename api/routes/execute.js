// routes/execute.js
const express = require("express");
const router = express.Router();
const {
  executeController,
  getJobStatus,
} = require("../controllers/executeController");

router.post("/execute", executeController);
router.get("/job/:id", getJobStatus);

module.exports = router;
