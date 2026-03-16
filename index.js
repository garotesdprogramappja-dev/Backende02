const express = require('express')
const app = express()
const controller = require('./controller/controller.js')
app.use("/api", controller)
const PORT = 3027

app.listen(3027, () => {
    console.log(`Servidor Rodando ${PORT}`);
})