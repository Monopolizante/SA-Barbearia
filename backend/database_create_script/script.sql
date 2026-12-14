CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS cargos (
    id_cargo UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome_cargo TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS clientes (
    id_cliente UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome_cliente TEXT NOT NULL,
    telefone_cliente TEXT NOT NULL,
    email_cliente TEXT NOT NULL UNIQUE,
    senha_hash TEXT NOT NULL,
    data_criacao DATE NOT NULL DEFAULT NOW(),
    data_nascimento DATE NOT NULL,
    id_cargo UUID REFERENCES cargos(id_cargo)
);

-- Se a tabela clientes JÁ EXISTE no seu banco, rode isto em vez de recriá-la.
-- (Se houver clientes cadastrados, ajuste antes: NOT NULL falha em linhas antigas.)
-- ALTER TABLE clientes ADD COLUMN email_cliente TEXT UNIQUE;
-- ALTER TABLE clientes ADD COLUMN senha_hash TEXT;
