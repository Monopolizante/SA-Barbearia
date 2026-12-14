import { type Request, type Response } from "express"
import { cargosServices } from "../services/cargos.services.js"

class CargosController {
    async getAll(_req: Request, res: Response){
        try {
            return res.status(200).json({ data: await cargosServices.getAll() })
        } catch {
            return res.status(500).json({ message: "Erro ao listar cargos" })
        }
    }

    async getById(req: Request<{ id: string }>, res: Response){
        try {
            const data = await cargosServices.getById(req.params.id)
            if (!data) return res.status(404).json({ message: "Cargo não encontrado" })
            return res.status(200).json({ data })
        } catch {
            return res.status(500).json({ message: "Erro ao consultar cargo" })
        }
    }

    async create(req: Request, res: Response){
        try {
            const nome_cargo = req.body?.nome_cargo as string | undefined
            if (!nome_cargo) return res.status(400).json({ message: "Nome do cargo é obrigatório" })
            return res.status(201).json({ data: await cargosServices.create(nome_cargo) })
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao criar cargo"
            return res.status(message.includes("já existe") ? 409 : 500).json({ message })
        }
    }

    async update(req: Request<{ id: string }>, res: Response){
        try {
            const nome_cargo = req.body?.nome_cargo as string | undefined
            if (!nome_cargo) return res.status(400).json({ message: "Nome do cargo é obrigatório" })
            const data = await cargosServices.update(req.params.id, nome_cargo)
            if (!data) return res.status(404).json({ message: "Cargo não encontrado" })
            return res.status(200).json({ data })
        } catch (error) {
            const message = error instanceof Error ? error.message : "Erro ao atualizar cargo"
            return res.status(message.includes("já existe") ? 409 : 500).json({ message })
        }
    }

    async delete(req: Request<{ id: string }>, res: Response){
        try {
            const deleted = await cargosServices.delete(req.params.id)
            if (!deleted) return res.status(404).json({ message: "Cargo não encontrado" })
            return res.status(204).send()
        } catch {
            return res.status(500).json({ message: "Erro ao excluir cargo" })
        }
    }
}

export const cargosController = new CargosController()