const runners = {
    javascript : {
        image : 'node:22',
        command : 'node',
        extension : 'js'
    },
    python : {
        image : 'python:3.11',
        command : 'python3',
        extension : 'py'
    }
}


module.exports = { runners };