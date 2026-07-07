const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");

async function executeCode(language, code) {
  const fileName = `temp_${Date.now()}.js`;
  const filePath = path.join(process.cwd(), "temp", fileName);

  fs.writeFileSync(filePath, code);

  return new Promise((resolve, reject) => {
    const child = spawn("node", [filePath]);
    let output = "";
    let error = "";

    child.stdout.on("data", (chunk) => {
      output += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      error += chunk.toString();
    });

    child.on("close", (exitCode) => {
      fs.unlinkSync(filePath);

      resolve({ output, error, exitCode });
    });
  });
}

module.exports = { executeCode };
