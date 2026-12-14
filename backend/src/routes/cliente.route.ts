import { Router } from 'express'
import { clienteController } from '../controllers/cliente.controller.js'
import { AutorizarCargos, payloadJWT, ValidarLogin } from '../middleware/auth.middleware.js'

export const clienteRouter = Router()

clienteRouter.post("/login", clienteController.login)
clienteRouter.post("/create", clienteController.create)

clienteRouter.get("/me", ValidarLogin, (req, res) => {
    const authReq = req as payloadJWT
    if (!authReq.user) return res.status(401).json({ message: "Usuário não autenticado" })
    return clienteController.getById({ ...req, params: { id: authReq.user.id_cliente } } as never, res)
})

clienteRouter.put("/me", ValidarLogin, (req, res) => {
    const authReq = req as payloadJWT
    if (!authReq.user) return res.status(401).json({ message: "Usuário não autenticado" })
    const selfReq = { ...req, params: { id: authReq.user.id_cliente } } as never
    return clienteController.update(selfReq, res)
})

clienteRouter.get("/", ValidarLogin, AutorizarCargos("Administrador", "Recepcionista"), clienteController.getAll)
clienteRouter.get("/:id", ValidarLogin, AutorizarCargos("Administrador", "Recepcionista"), clienteController.getById)
clienteRouter.put("/:id", ValidarLogin, AutorizarCargos("Administrador", "Recepcionista"), clienteController.update)
clienteRouter.delete("/:id", ValidarLogin, AutorizarCargos("Administrador"), clienteController.delete)
