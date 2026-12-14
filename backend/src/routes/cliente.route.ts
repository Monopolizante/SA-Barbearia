import express, {Router, type Response, type Request} from 'express'
import { clienteService} from '../services/cliente.service'
import {clienteController} from '../controllers/cliente.controller'
import { ValidarLogin } from '../middleware/auth.middleware';

export const clienteRouter = Router()

clienteRouter.get("/", clienteController.getAll)
clienteRouter.post("/login", clienteController.login)
clienteRouter.post("/create", ValidarLogin, clienteController.create)
