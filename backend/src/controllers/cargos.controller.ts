import { type Request, type Response } from "express"
import { cargosServices } from "../services/cargos.services.js"

class CargosController{
    async getAll(_req: Request, res: Response){
        try {
            const data = await cargosServices.getAll()
            return res.status(200).json(data)
        } catch (error) {
            return res.status(500).json(error)
        }
    }
}

export const cargosController = new CargosController