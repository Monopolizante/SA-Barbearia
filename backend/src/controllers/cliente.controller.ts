import { clienteService } from '../services/cliente.service'
import { type Request, type Response } from 'express'
import { CriarCliente, LoginCliente } from '../types/interface'

class ClienteController {
    async getAll(_req: Request, res: Response) {
        try {
            const data = await clienteService.getAll()
            return res.status(200).json(data)
        } catch (error) {
            console.log(error)
            return res.status(500).json({ error: "Erro interno" })
        }
    }

    async create(req: Request<{}, {}, CriarCliente>, res: Response) {
        try {
            const { nome_cliente, telefone_cliente, email_cliente, senha, data_nascimento } = req.body ?? {}
            if (!nome_cliente || !telefone_cliente || !email_cliente || !senha || !data_nascimento) {
                return res.status(400).json({ error: "Todos os campos são obrigatórios" })
            }
            const data = await clienteService.create({
                nome_cliente, telefone_cliente, email_cliente, senha, data_nascimento
            })
            return res.status(201).json(data)
        } catch (error: any) {
            // 23505 = violação de UNIQUE no Postgres (e-mail já cadastrado)
            if (error?.code === "23505") {
                return res.status(409).json({ error: "E-mail já cadastrado" })
            }
            console.log(error)
            return res.status(500).json({ error: "Erro interno" })
        }
    }

    async login(req: Request<{}, {}, LoginCliente>, res: Response) {
        try {
            const { email_cliente, senha } = req.body ?? {}
            if (!email_cliente || !senha) {
                return res.status(400).json({ error: "E-mail e senha são obrigatórios" })
            }

            const data = await clienteService.login({ email_cliente, senha })
            if (!data) {
                return res.status(401).json({ error: "Credenciais inválidas" })
            }
            return res.status(200).json(data)
        } catch (error) {
            console.log(error)
            return res.status(500).json({ error: "Erro interno" })
        }
    }
}

export const clienteController = new ClienteController()
