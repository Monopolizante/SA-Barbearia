import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { clienteRepository } from "../repositories/cliente.repository.js"
import { ClientePublico, ClienteLoginInfo, CriarCliente } from "../types/interface.js"
import "dotenv/config"

class ClienteService {
    async getAll(): Promise<ClientePublico[]>{
            const data = await clienteRepository.getAll()
            return data
    }
    async login(loginInfo: ClienteLoginInfo): Promise<string>{
        const data = await clienteRepository.getByName(loginInfo.nome_cliente)
        if(!data){
                throw new Error ("Usuário não encontrado no banco de dados")
        }
        const senhaValida = await bcrypt.compare(loginInfo.senha, data.senha)
        if (!senhaValida) {
            throw new Error("Senha inválida")
        }
        const CHAVE_SECRETA = process.env.CHAVE_SECRETA
        if (!CHAVE_SECRETA) {
            throw new Error("Chave não configurada")
        }
        const token = jwt.sign({
            id_cliente: data.id_cliente,
            nome_cliente: data.nome_cliente
        }, CHAVE_SECRETA, {expiresIn: "3h"}) 
        return token
    }
    async create(createInfo: CriarCliente): Promise<ClientePublico>{
        if (!createInfo.senha) {
            throw new Error("Senha obrigatória")
        }
        const senhaHash = await bcrypt.hash(createInfo.senha, 12)
        const data = await clienteRepository.create({
            ...createInfo,
            senha: senhaHash
        })
        return data
    }
}
export const clienteService = new ClienteService()