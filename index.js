const {app,hostName,PORT} = require('./app');

app.listen(PORT,hostName,() => {
    const URL = `http://${hostName}:${PORT}`
    console.log(`Server is running at ${URL}`)
})