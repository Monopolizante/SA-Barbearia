import jwt from "jsonwebtoken"
import { clienteRepository } from "../repositories/cliente.repository"
import { ClienteInfo, ClienteLoginInfo, CriarCliente } from "../types/interface"
import "dotenv/config"

class ClienteService {
    async getAll(): Promise<ClienteInfo[]>{
            const data = await clienteRepository.getAll()
            return data
    }
    async login(loginInfo: ClienteLoginInfo): Promise<ClienteInfo>{
        const data = await clienteRepository.getByName(loginInfo.nome_cliente)
        if(!data){
                throw new Error ("Usuário não encontrado no banco de dados")
        }
        const CHAVE_SECRETA = process.env.CHAVE_SECRETA
        const token = jwt.sign(data, CHAVE_SECRETA, {expiresIn: "3h"}) 
        return token
    }
    async create(createInfo: CriarCliente): Promise<ClienteInfo>{
        const data = await clienteRepository.create(createInfo)
        return data
    }
}
export const clienteService = new ClienteService()