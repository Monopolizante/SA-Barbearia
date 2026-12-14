export interface ClienteInfo {
    id_cliente: string,
    nome_cliente: string,
    telefone_cliente: string,
    senha: string
    data_criacao: string,
    data_nascimento: string
}

export interface ClienteLoginInfo{
    nome_cliente: string,
    senha: string
}

export interface CriarCliente {
    nome_cliente: string,
    telefone_cliente: string,
    data_nascimento: string,
    senha: string
}

export type ClientePublico = Omit<ClienteInfo, "senha">