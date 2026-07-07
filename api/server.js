const express = require("express");
const app = express();

app.use(express.json());
const executeRouter = require("./routes/execute");
app.use("/api", executeRouter);

app.get("/health", (req, res) => {
  return { status: "ok" };
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

module.exports = app;
