import { clienteService } from '../services/cliente.service.js'
import { type Request, type Response } from 'express'
import { AtualizarCliente, ClienteLoginInfo, CriarCliente } from '../types/interface.js'

class ClienteController {
    async getAll(_req: Request, res: Response){
        try {
            return res.status(200).json({ data: await clienteService.getAll() })
        } catch {
            return res.status(500).json({ message: "Erro ao listar clientes" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response){
        try {
            const data = await clienteService.getById(req.params.id)
            if (!data) return res.status(404).json({ message: "Cliente não encontrado" })
            return res.status(200).json({ data })
        } catch {
            return res.status(500).json({ message: "Erro ao consultar cliente" })
        }
    }

    async login(req: Request<Record<string, never>, unknown, ClienteLoginInfo>, res: Response){
        try {
            const loginInfo = req.body
            if (!loginInfo.nome_cliente || !loginInfo.senha) {
                return res.status(400).json({ message: "Nome e senha são obrigatórios" })
            }
            const data = await clienteService.login(loginInfo)
            return res.status(200).json({ data })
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
            if (!/^\d{6}$/.test(createInfo.senha)) {
                return res.status(400).json({ message: "A senha deve conter exatamente seis dígitos numéricos" })
            }
            if (!/^\d{10,15}$/.test(createInfo.telefone_cliente)) {
                return res.status(400).json({ message: "O telefone deve conter apenas números e ter entre 10 e 15 dígitos" })
            }

            const nascimento = new Date(`${createInfo.data_nascimento}T00:00:00`)
            if (Number.isNaN(nascimento.getTime()) || nascimento > new Date()) {
                return res.status(400).json({ message: "Data de nascimento inválida" })
            }

            const data = await clienteService.create(createInfo)
            return res.status(201).json({ data })
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao criar cliente"
            const duplicate = message.includes("duplicate") || message.includes("já existe") || message.includes("clientes_nome_cliente_key")
            return res.status(duplicate ? 409 : 500).json({ message: duplicate ? "Já existe um cliente com este nome" : message })
        }
    }

    async update(req: Request<{ id: string }, unknown, AtualizarCliente>, res: Response){
        try {
            if (req.body.telefone_cliente && !/^\d{10,15}$/.test(req.body.telefone_cliente)) {
                return res.status(400).json({ message: "O telefone deve conter apenas números e ter entre 10 e 15 dígitos" })
            }
            if (req.body.data_nascimento) {
                const nascimento = new Date(`${req.body.data_nascimento}T00:00:00`)
                if (Number.isNaN(nascimento.getTime()) || nascimento > new Date()) {
                    return res.status(400).json({ message: "Data de nascimento inválida" })
                }
            }

            const data = await clienteService.update(req.params.id, req.body)
            if (!data) return res.status(404).json({ message: "Cliente não encontrado" })
            return res.status(200).json({ data })
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao atualizar cliente"
            const duplicate = message.includes("já existe") || message.includes("duplicate")
            return res.status(duplicate ? 409 : 400).json({ message })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response){
        try {
            const deleted = await clienteService.delete(req.params.id)
            if (!deleted) return res.status(404).json({ message: "Cliente não encontrado" })
            return res.status(204).send()
        } catch {
            return res.status(500).json({ message: "Erro ao excluir cliente" })
        }
    }
}

export const clienteController = new ClienteController()