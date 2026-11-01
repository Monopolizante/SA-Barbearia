import { pool } from "../database/connection";

class ClienteRepository {
    async getAll(){
        try{
            const data = await pool.query("SELECT * FROM clientes")
            return data.rows
        }
        catch(error){
            console.log(error)
        }
    }
}
export const clienteRepository = new ClienteRepository()