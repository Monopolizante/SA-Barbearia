import { knex } from "../database/knex";
import { ClienteInfo, CriarCliente } from "../types/interface";

class ClienteRepository {
    async getAll(): Promise<ClienteInfo[]>{
        try{
            const data = await knex<ClienteInfo>("clientes").select("*")   /* pool.query("SELECT * FROM clientes") */
            return data
        }
        catch(error: any){
            console.error(error)
            return error
        }
    }
    async create(criarCliente: CriarCliente){
        try {
            console.log(criarCliente)
            const [data] = await knex<ClienteInfo>("clientes").insert(criarCliente).returning("*")
            return data
        } catch (error) {
            console.log(error)
        }
    }

}
export const clienteRepository = new ClienteRepository()