import { cargosRepository } from "../repositories/cargos.repository.js"


class CargosServices {
    async getAll(){
        return cargosRepository.getAll()
    }

    async getById(id: string){
        return cargosRepository.getById(id)
    }

    async create(nome_cargo: string){
        const nome = nome_cargo.trim()
        if (!nome) throw new Error("Nome do cargo é obrigatório")
        const existente = await cargosRepository.getByName(nome)
        if (existente) throw new Error("já existe")
        return cargosRepository.create(nome)
    }

    async update(id: string, nome_cargo: string){
        const nome = nome_cargo.trim()
        if (!nome) throw new Error("Nome do cargo é obrigatório")
        const existente = await cargosRepository.getByName(nome)
        if (existente && existente.id_cargo !== id) throw new Error("já existe")
        return cargosRepository.update(id, nome)
    }

    async delete(id: string){
        return cargosRepository.delete(id)
    }
}

export const cargosServices = new CargosServices()