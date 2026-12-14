import { knex } from "../database/knex.js";
import { ClienteInfo, ClientePublico, CriarCliente } from "../types/interface.js";

class ClienteRepository {
    async getAll(): Promise<ClientePublico[]>{
        const data = await knex<ClienteInfo>("clientes")
            .select("id_cliente", "nome_cliente", "telefone_cliente", "data_criacao", "data_nascimento")
        return data
    }
    async getByName(nome: string): Promise<ClienteInfo>{
        const data = await knex<ClienteInfo>("clientes").select("*").where({nome_cliente: nome})
        return data[0]
    }
    async create(clienteInfo: CriarCliente): Promise<ClientePublico>{
        const [data] = await knex<ClienteInfo>("clientes")
            .insert(clienteInfo)
            .returning(["id_cliente", "nome_cliente", "telefone_cliente", "data_criacao", "data_nascimento"])
        if(!data){
            throw new Error("Erro no banco de dados")
        }
        return data
    }

}
export const clienteRepository = new ClienteRepository()