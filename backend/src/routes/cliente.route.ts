import express, {Router, type Response, type Request} from 'express'
import { clienteService} from '../services/cliente.service'
import {clienteController} from '../controllers/cliente.controller'

export const clienteRouter = Router()

clienteRouter.get("/", clienteController.getAll)
clienteRouter.post("/create", clienteController.create)

