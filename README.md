1st Commit

git add .
git commit -m "feat: phase 1 - basic code execution engine

- POST /execute accepts language and code
- spawns child process to execute JS code
- captures stdout, stderr and exit code
- returns execution result as JSON
- GET /health endpoint

2nd Commit

git add .
git commit -m "feat: phase 2 - docker isolated execution

- code now runs inside node:22 container
- bind mount temp/ folder into container as /code
- container destroyed after execution with --rm
- machine filesystem protected from user code"

git push

3rd commit

git add .
git commit -m "feat: phase 3 - queue based execution

- added BullMQ queue in shared/queue/index.js
- worker picks up jobs and executes via Docker
- API returns jobId instantly instead of waiting
- moved shared/ and worker/ to project root
- Redis running via Docker container"

git push

Tell me when it's pushed.

4th commit

git add .
git commit -m "feat: phase 3 - GET /job/:id endpoint

- getJobStatus controller fetches job from Redis
- returns state (queued/active/completed/failed) and result
- full queue flow working end to end"

git push


git add .
git commit -m "feat: phase 4 - multi-language support via runner map

- added shared/runner/languageRunner.js with image/command/extension per language
- codeExecutor now looks up runner by language instead of hardcoding node:22
- fixed export/require mismatch (project is CommonJS, not ESM)
- added guard clause for unsupported languages, returns 200 with error message (not a system failure)
- fixed stdout vs stderr confusion: docker image-pull logs land on stderr even on success
- clear error field when exitCode is 0, keep it when non-zero
- consistent result shape across all branches: { output, exitCode, error } always present
- added child.on('error') handler for cases where docker itself fails to spawn
- verified working end-to-end: javascript, python, and unsupported-language paths"

git push