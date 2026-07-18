const { executionQueue } = require("../../shared/queue");

async function executeController(req, res) {
  if (req.body && req.body.language && req.body.code) {
    const { language, code } = req.body;
    const job = await executionQueue.add("execute", { language, code });
    res.json({ jobId: job.id, status: "queued" });
  } else {
    res.status(400).json({ message: "language and code are required" });
  }
}

async function getJobStatus(req, res) {
  const job = await executionQueue.getJob(req.params.id);
  if (!job) {
    return res.status(404).json({ message: "Job not found" });
  }

  const state = await job.getState();
  const result = job.returnvalue;
  res.json({ id: req.params.id, state, result });
}

module.exports = { executeController, getJobStatus };
