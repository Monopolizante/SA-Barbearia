import type { Knex } from "knex"

export async function up(knex: Knex): Promise<void> {
    await knex.raw('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')

    await knex.schema.createTable("cargos", (table) => {
        table.uuid("id_cargo").primary().defaultTo(knex.raw("uuid_generate_v4()"))
        table.text("nome_cargo").notNullable().unique()
    })

    await knex.schema.createTable("clientes", (table) => {
        table.uuid("id_cliente").primary().defaultTo(knex.raw("uuid_generate_v4()"))
        table.text("nome_cliente").notNullable().unique()
        table.text("telefone_cliente").notNullable()
        table.text("senha").notNullable()
        table.date("data_criacao").notNullable().defaultTo(knex.fn.now())
        table.date("data_nascimento").notNullable()
        table.uuid("id_cargo").nullable().references("id_cargo").inTable("cargos")
    })
}

export async function down(knex: Knex): Promise<void> {
    await knex.schema.dropTableIfExists("clientes")
    await knex.schema.dropTableIfExists("cargos")
}
