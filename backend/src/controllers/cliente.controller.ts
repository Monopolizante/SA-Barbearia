import { clienteService} from '../services/cliente.service.js'
import { type Request, type Response } from 'express'
import { ClienteLoginInfo, CriarCliente } from '../types/interface.js'

class ClienteController  {
    async getAll(_req:Request, res:Response){
        try {
            const data = await clienteService.getAll()
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
    async login(req: Request<Record<string, never>, unknown, ClienteLoginInfo>, res: Response){
        try {
            const loginInfo = req.body
            console.log(loginInfo)
            const data = await clienteService.login(loginInfo)
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
    async create(req: Request<Record<string, never>, unknown, CriarCliente>, res: Response){
        try {
            const createInfo = req.body
            const data = await clienteService.create(createInfo)
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
}

export const clienteController = new ClienteController()