import "dotenv/config"
import type { Knex } from "knex"

const config: Knex.Config = {
    client: "pg",
    connection: {
        host: process.env.PGHOST,
        port: process.env.PGPORT ? Number(process.env.PGPORT) : undefined,
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        database: process.env.PGDATABASE
    },
    migrations: {
        directory: "./migrations",
        extension: "ts"
    }
}

export default config
