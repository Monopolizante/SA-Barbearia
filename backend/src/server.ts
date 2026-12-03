import express, {Request, Response} from 'express'
import { clienteRouter } from './routes/cliente.route'
const port = 3000
const app = express()


app.use(express.json())

app.use("/cliente", clienteRouter)



app.listen(3000, () => {
    console.log(`Listening on http://localhost:${port}`)
})

