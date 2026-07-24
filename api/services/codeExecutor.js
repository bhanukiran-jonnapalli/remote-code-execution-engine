const { spawn } = require("child_process");
const fs = require("fs");
const path = require("path");
const { runners } = require("../../shared/runner/languageRunner");


async function executeCode(language, code) {

  const runner = runners[language];

  if(!runner){
    return { output: '', exitCode : 1, error : `Unsupported Language ${language}`};
  }
  const fileName = `temp_${Date.now()}.${runner.extension}`;
  const tempDir = path.join(process.cwd(), "temp");
  const filePath = path.join(process.cwd(), "temp", fileName);

  fs.writeFileSync(filePath, code);

  return new Promise((resolve, reject) => {
    // const child = spawn("docker", ["run", "--rm", "node:22", "node", filePath]);

    const child = spawn("docker", [
        "run",
        "--rm",
        "-v",
        `${tempDir}:/code`, // mount your temp folder as /code inside container
        runner.image,
        runner.command,
        `/code/${fileName}`, // path INSIDE the container
      ]);

    let output = "";
    let error = "";

    child.stdout.on("data", (chunk) => {
      output += chunk.toString();
    });

    child.stderr.on("data", (chunk) => {
      error += chunk.toString();
    });

    child.on("error", (err) => {
      resolve({ output: '', error: `Failed to start execution: ${err.message}`, exitCode: 1 });
    });
    child.on("close", (exitCode) => {
      fs.unlinkSync(filePath);

      if(exitCode === 0){
        resolve({ output, exitCode, error : '' });
      } else {
        resolve({ output, exitCode, error });
      }
    });
  });
}

module.exports = { executeCode };
