import { clienteService} from '../services/cliente.service'
import { type Request, type Response } from 'express'
import { CriarCliente } from '../types/interface'

class ClienteController  {
    async getAll(_req:Request, res:Response){
            try {
                const data = await clienteService.getAll()
                return res.json(data)
            } catch (error) {
                console.log(error)
            }
    }
    async create(req: CriarCliente , res: Response){
        try {
            const clienteInfo = req
            const data = await clienteService.create(clienteInfo)
            return res.json(data)
        } catch (error) {
            console.log(error)
        }
    }
}

export const clienteController = new ClienteController()