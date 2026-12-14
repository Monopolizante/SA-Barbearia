CREATE EXTENSION IF NOT EXISTS "uuid-ossp";



CREATE TABLE IF NOT EXISTS cargos(
    id_cargo UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome_cargo TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS clientes (
    id_cliente UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome_cliente TEXT NOT NULL UNIQUE,
    telefone_cliente TEXT NOT NULL,
    senha TEXT NOT NULL,
    data_criacao DATE NOT NULL DEFAULT NOW(),
    data_nascimento DATE NOT NULL,
    id_cargo UUID REFERENCES cargos(id_cargo)
);

