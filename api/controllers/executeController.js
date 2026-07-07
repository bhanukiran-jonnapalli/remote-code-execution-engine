const { executeCode } = require("../services/codeExecutor");

console.log("executeCode is:", executeCode);

async function executeController(req, res) {
  if (req.body && req.body.language && req.body.code) {
    const data = await executeCode(req.body.language, req.body.code);
    res.json(data);
  } else {
    res.status(400).json({ message: "language and code are required" });
  }
}

module.exports = { executeController };
