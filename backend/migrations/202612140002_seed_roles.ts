import type { Knex } from "knex"

export async function up(knex: Knex): Promise<void> {
    await knex("cargos").insert([
        { nome_cargo: "Administrador" },
        { nome_cargo: "Recepcionista" },
        { nome_cargo: "Cliente" }
    ]).onConflict("nome_cargo").ignore()
}

export async function down(knex: Knex): Promise<void> {
    await knex("cargos")
        .whereIn("nome_cargo", ["Administrador", "Recepcionista", "Cliente"])
        .delete()
}
