import { knex } from "../database/knex.js"
import { Cargo } from "../types/interface.js"

class CargosRepository {
    async getAll(): Promise<Cargo[]>{
        return knex<Cargo>("cargos").select("id_cargo", "nome_cargo").orderBy("nome_cargo")
    }

    async getById(id: string): Promise<Cargo | undefined>{
        const data = await knex<Cargo>("cargos").select("*").where({ id_cargo: id })
        return data[0]
    }

    async getByName(nome: string): Promise<Cargo | undefined>{
        const data = await knex<Cargo>("cargos").select("*").where({ nome_cargo: nome })
        return data[0]
    }

    async create(nome_cargo: string): Promise<Cargo>{
        const [data] = await knex<Cargo>("cargos")
            .insert({ nome_cargo })
            .returning(["id_cargo", "nome_cargo"])
        if (!data) throw new Error("Erro ao criar cargo")
        return data
    }

    async update(id: string, nome_cargo: string): Promise<Cargo | undefined>{
        const [data] = await knex<Cargo>("cargos")
            .where({ id_cargo: id })
            .update({ nome_cargo })
            .returning(["id_cargo", "nome_cargo"])
        return data
    }

    async delete(id: string): Promise<boolean>{
        const deleted = await knex<Cargo>("cargos")
            .where({ id_cargo: id })
            .delete()
        return deleted > 0
    }
}

export const cargosRepository = new CargosRepository()