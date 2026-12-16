const express = require('express')
const sequelize = require('./Conexion/bd')

const app = express() 

app.use(express.json())

app.listen(5000, () => {
    console.log('ejecutando backend')
})