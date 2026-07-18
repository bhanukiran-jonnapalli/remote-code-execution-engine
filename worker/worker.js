const { Worker } = require('bullmq');
const { executeCode } = require('../api/services/codeExecutor')
const { connection } = require('../shared/queue/index')


const worker = new Worker('execution', async(job)=>{

    const {language, code} = job.data;

    let result = await executeCode(language,code); //Worker waits → nobody is blocked → user already got jobId and moved on

    return result;
}, {connection});

worker.on('completed', (job, result) => {
  console.log(`Job ${job.id} completed:`, result)
})

worker.on('failed', (job, error) => {
  console.log(`Job ${job.id} failed:`, error.message)
})

console.log('Worker started, waiting for jobs...')  