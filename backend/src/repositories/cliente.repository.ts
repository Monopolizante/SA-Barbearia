import { knex } from "../database/knex.js";
import { ClienteInfo, CriarCliente } from "../types/interface.js";

class ClienteRepository {
    async getAll(): Promise<ClienteInfo[]>{
        const data = await knex<ClienteInfo>("clientes").select("*")   /* pool.query("SELECT * FROM clientes") */
        return data
    }
    async getByName(nome: string): Promise<ClienteInfo>{
        const data = await knex<ClienteInfo>("clientes").select("*").where({nome_cliente: nome})
        return data[0]
    }
    async create(clienteInfo: CriarCliente): Promise<ClienteInfo>{
        const [data] = await knex<ClienteInfo>("clientes").insert(clienteInfo).returning("*")
        if(!data){
            throw new Error("Erro no banco de dados")
        }
        return data
    }

}
export const clienteRepository = new ClienteRepository()