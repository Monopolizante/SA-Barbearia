import { knex } from "../database/knex";

class ClienteRepository {
    async getAll(){
        try{
            const data = await knex("clientes").select("*")   /* pool.query("SELECT * FROM clientes") */
            return data
        }
        catch(error){
            console.log(error)
        }
    }
}
export const clienteRepository = new ClienteRepository()