import express, {Request, Response} from 'express'
import { clienteRouter } from './routes/cliente.route.js'
import { cargosRouter } from './routes/cargos.route.js'
import "dotenv/config"
const port = 3000
const app = express()


app.use(express.json())

app.use("/cargos", cargosRouter)
app.use("/cliente", clienteRouter)

app.listen(3000, () => {
    console.log(`Listening on http://localhost:${port}`)
})

