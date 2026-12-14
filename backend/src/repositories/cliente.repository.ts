import { knex } from "../database/knex.js";
import { AtualizarCliente, ClienteInfo, ClientePublico, CriarCliente } from "../types/interface.js";

class ClienteRepository {
    async getAll(): Promise<ClientePublico[]>{
        return knex<ClienteInfo>("clientes")
            .leftJoin("cargos", "clientes.id_cargo", "cargos.id_cargo")
            .select(
                "clientes.id_cliente",
                "clientes.nome_cliente",
                "clientes.telefone_cliente",
                "clientes.data_criacao",
                "clientes.data_nascimento",
                "clientes.id_cargo",
                "cargos.nome_cargo"
            )
    }

    async getByName(nome: string): Promise<ClienteInfo | undefined>{
        const data = await knex<ClienteInfo>("clientes")
            .leftJoin("cargos", "clientes.id_cargo", "cargos.id_cargo")
            .select("clientes.*", "cargos.nome_cargo")
            .where("clientes.nome_cliente", nome)
        return data[0]
    }

    async getById(id: string): Promise<ClientePublico | undefined>{
        const data = await knex<ClienteInfo>("clientes")
            .leftJoin("cargos", "clientes.id_cargo", "cargos.id_cargo")
            .select(
                "clientes.id_cliente",
                "clientes.nome_cliente",
                "clientes.telefone_cliente",
                "clientes.data_criacao",
                "clientes.data_nascimento",
                "clientes.id_cargo",
                "cargos.nome_cargo"
            )
            .where("clientes.id_cliente", id)
        return data[0]
    }

    async create(clienteInfo: CriarCliente): Promise<ClientePublico>{
        const [data] = await knex<ClienteInfo>("clientes")
            .insert(clienteInfo)
            .returning(["id_cliente", "nome_cliente", "telefone_cliente", "data_criacao", "data_nascimento", "id_cargo"])

        if (!data) {
            throw new Error("Erro no banco de dados")
        }
        return data
    }

    async update(id: string, dados: AtualizarCliente): Promise<ClientePublico | undefined>{
        const [data] = await knex<ClienteInfo>("clientes")
            .where({ id_cliente: id })
            .update(dados)
            .returning(["id_cliente", "nome_cliente", "telefone_cliente", "data_criacao", "data_nascimento", "id_cargo"])
        return data
    }

    async delete(id: string): Promise<boolean>{
        const deleted = await knex<ClienteInfo>("clientes")
            .where({ id_cliente: id })
            .delete()
        return deleted > 0
    }
}

export const clienteRepository = new ClienteRepository()