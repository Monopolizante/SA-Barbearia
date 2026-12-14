import { knex } from "../database/knex.js";

class CargosRepository{
    async getAll(){
            const data = await knex("cargos").select("*")
            return data
    }
}

export const cargosRepository = new CargosRepository()