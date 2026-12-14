export interface ClienteInfo {
    id_cliente: string,
    nome_cliente: string,
    telefone_cliente: string,
    email_cliente: string,
    data_criacao: string,
    data_nascimento: string
}

// Cliente como vem do banco, com o hash da senha (nunca devolver isso na API)
export interface ClienteAuth extends ClienteInfo {
    senha_hash: string
}

// Corpo do POST /cliente (cadastro)
export interface CriarCliente {
    nome_cliente: string,
    telefone_cliente: string,
    email_cliente: string,
    senha: string,
    data_nascimento: string
}

// O que vai para o INSERT: a senha pura é trocada pelo hash no service
export interface CriarClienteDB {
    nome_cliente: string,
    telefone_cliente: string,
    email_cliente: string,
    senha_hash: string,
    data_nascimento: string
}

// Corpo do POST /cliente/login
export interface LoginCliente {
    email_cliente: string,
    senha: string
}
