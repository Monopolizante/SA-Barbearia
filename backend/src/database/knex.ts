import Knex from "knex"
import "dotenv/config"

export const knex = Knex({
    client: "pg",
    connection: {
        host: process.env.PGHOST,
        port: process.env.PGPORT ? Number(process.env.PGPORT) : undefined,
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        database: process.env.PGDATABASE
    },
    debug: false
})