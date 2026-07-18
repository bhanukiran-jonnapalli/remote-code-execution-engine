const { executionQueue } = require("../../shared/queue");

// console.log("executeCode is:", executeCode); 

async function executeController(req, res) {
  if (req.body && req.body.language && req.body.code) {
  const { language, code } = req.body
  const job = await executionQueue.add('execute', { language, code })
    res.json({ jobId : job.id, status: 'queued' });
  } else {
    res.status(400).json({ message: "language and code are required" });
  }
}

module.exports = { executeController };
