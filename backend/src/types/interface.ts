export interface ClienteInfo {
    id_cliente: string,
    nome_cliente: string,
    telefone_cliente: string,
    senha: string
    data_criacao: string,
    data_nascimento: string,
    id_cargo?: string | null,
    nome_cargo?: string | null
}

export interface ClienteLoginInfo {
    nome_cliente: string,
    senha: string
}

export interface CriarCliente {
    nome_cliente: string,
    telefone_cliente: string,
    data_nascimento: string,
    senha: string,
    id_cargo?: string | null
}

export interface AtualizarCliente {
    nome_cliente?: string,
    telefone_cliente?: string,
    data_nascimento?: string,
    senha?: string,
    id_cargo?: string | null
}

export type ClientePublico = Omit<ClienteInfo, "senha">

export interface Cargo {
    id_cargo: string,
    nome_cargo: string
}