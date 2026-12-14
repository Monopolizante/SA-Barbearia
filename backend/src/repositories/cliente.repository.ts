import { knex } from "../database/knex";
import { ClienteAuth, ClienteInfo, CriarClienteDB } from "../types/interface";

// Colunas que podem sair na API. senha_hash fica de fora de propósito.
const COLUNAS_PUBLICAS = [
    "id_cliente",
    "nome_cliente",
    "telefone_cliente",
    "email_cliente",
    "data_criacao",
    "data_nascimento"
]

class ClienteRepository {
    async getAll(): Promise<ClienteInfo[]> {
        return knex<ClienteInfo>("clientes").select(COLUNAS_PUBLICAS)
    }

    // Usado só no login: precisa do senha_hash para conferir a senha
    async getByEmail(email: string): Promise<ClienteAuth | undefined> {
        return knex<ClienteAuth>("clientes").where({ email_cliente: email }).first()
    }

    async create(cliente: CriarClienteDB): Promise<ClienteInfo> {
        const [data] = await knex("clientes").insert(cliente).returning(COLUNAS_PUBLICAS)
        return data
    }
}
export const clienteRepository = new ClienteRepository()
