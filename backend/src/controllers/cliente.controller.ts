import { clienteService} from '../services/cliente.service'
import { type Request, type Response } from 'express'
import { ClienteInfo, CriarCliente } from '../types/interface'

class ClienteController  {
    async getAll(_req:Request, res:Response){
        const data = await clienteService.getAll()
        type typeData = typeof data
        if ( //adicionar ){
            console.log(data)
            return res.status(200).json(data)
            } else {
                return res.status(500).json({error: data})
            }
    }
    async create(req: Request<CriarCliente> , res: Response){
        try {
            const clienteInfo = req.body
            const data = await clienteService.create(clienteInfo)
            return res.json(data)
        } catch (error) {
            console.log(error)
        }
    }
}

export const clienteController = new ClienteController()