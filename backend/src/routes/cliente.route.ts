import { Router } from 'express'
import { clienteController } from '../controllers/cliente.controller'
import ValidarLogin from '../middleware/auth.middleware'

export const clienteRouter = Router()

// Públicas
clienteRouter.post("/login", clienteController.login)
clienteRouter.post("/", clienteController.create)

// Protegidas (exigem Authorization: Bearer <token>)
clienteRouter.get("/", ValidarLogin, clienteController.getAll)
