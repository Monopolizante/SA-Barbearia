import { cargosRepository } from "../repositories/cargos.repository.js"


class CargosServices{
    async getAll(){
            const data = await cargosRepository.getAll()
            return data
    }
}

export const cargosServices = new CargosServices