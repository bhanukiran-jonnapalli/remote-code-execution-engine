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
