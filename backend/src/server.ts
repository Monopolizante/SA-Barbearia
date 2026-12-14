import express from 'express'
import cors from 'cors'
import "dotenv/config"
import { clienteRouter } from './routes/cliente.route.js'
import { cargosRouter } from './routes/cargos.route.js'
import { errorHandler, notFoundHandler } from './middleware/error.middleware.js'

const port = Number(process.env.PORT) || 3000
const app = express()

app.use(express.json())

const allowedOrigin = process.env.CORS_ORIGIN
app.use(cors(allowedOrigin ? { origin: allowedOrigin } : undefined))

app.use("/cargos", cargosRouter)
app.use("/cliente", clienteRouter)

app.use(notFoundHandler)
app.use(errorHandler)

app.listen(port, () => {
    console.log(`Listening on http://localhost:${port}`)
})

