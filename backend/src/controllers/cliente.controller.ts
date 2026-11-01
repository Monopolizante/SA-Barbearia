import { clienteService} from '../services/cliente.service'
import { type Request, type Response } from 'express'

class ClienteController  {
    async getAll(_req:Request, res:Response){
            const data = await clienteService.getAll()
            return res.json(data)
    }
}

export const clienteController = new ClienteController()