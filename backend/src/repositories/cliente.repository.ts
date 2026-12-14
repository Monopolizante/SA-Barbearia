import { knex } from "../database/knex";
import { ClienteInfo, CriarCliente } from "../types/interface";

class ClienteRepository {
    async getAll(): Promise<ClienteInfo[]>{
        const data = await knex<ClienteInfo>("clientes").select("*")   /* pool.query("SELECT * FROM clientes") */
        return data
    }
    async getByName(nome: string): Promise<ClienteInfo>{
        const data = await knex<ClienteInfo>("cliente").select("*").where({nome_cliente: nome})
        return data[0]
    }
    async create(clienteInfo: CriarCliente){
        try {
            console.log(clienteInfo)
            const [data] = await knex<ClienteInfo>("clientes").insert(clienteInfo).returning("*")
            if(!data){
                throw new Error("Erro no banco de dados")
            }
            return data
        } catch (error) {
            console.log(error)
        }
    }

}
export const clienteRepository = new ClienteRepository()