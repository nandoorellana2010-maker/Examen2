const express = require('express')
const cors = require('cors')
const sequelize = require('./Conexion/bd')
const Product = require('./Modelos/Product')

const app = express() 

app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000']
}))
app.use(express.json())

app.get('/avg-product-by-categorycode', async (req, resp) => {

    try {
        const result = await Product.findAll({
            attributes: [
                'categoryCode',
                [sequelize.fn('AVG', sequelize.col('value')), 'promedio_productos'],
            ],
            group: ['categoryCode']
        })

        resp.status(200).json(result)
    } catch (error) {
        console.error('Error al consultar promedios por categoría:', error)
        resp.status(500).json({ mensaje: 'Ocurrió un error al consultar los promedios' })
    }
});

app.get('/count-product-by-familycode', async (req, resp) => {

    try {
        const result = await Product.findAll({
            attributes: [
                'familyCode',
                [sequelize.fn('COUNT', sequelize.col('*')), 'Productos por Marca'],
            ],
            group: ['familyCode']
        })

        resp.status(200).json(result)
    } catch (error) {
        console.error('Error al consultar cantidad de productos marca:', error)
        resp.status(500).json({ mensaje: 'Ocurrió un error al consultar la cantidad de productos por marca' })
    }
});

app.listen(5000, () => {
    console.log('ejecutando backend')
})