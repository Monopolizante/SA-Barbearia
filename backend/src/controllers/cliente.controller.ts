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
            if (!loginInfo.nome_cliente || !loginInfo.senha) {
                return res.status(400).json({ message: "Nome e senha são obrigatórios" })
            }
            const data = await clienteService.login(loginInfo)
            return res.status(200).json({ token: data })
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao realizar login"
            const status = message === "Usuário não encontrado no banco de dados" || message === "Senha inválida" ? 401 : 500
            return res.status(status).json({ message })
        }
    }
    async create(req: Request<Record<string, never>, unknown, CriarCliente>, res: Response){
        try {
            const createInfo = req.body
            if (!createInfo.nome_cliente || !createInfo.telefone_cliente || !createInfo.data_nascimento || !createInfo.senha) {
                return res.status(400).json({ message: "Todos os campos são obrigatórios" })
            }
            const data = await clienteService.create(createInfo)
            return res.status(201).json(data)
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao criar cliente"
            const status = message.includes("duplicate") || message.includes("já existe") ? 409 : 500
            return res.status(status).json({ message })
        }
    }
}

export const clienteController = new ClienteController()