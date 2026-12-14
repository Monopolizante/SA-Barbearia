import "dotenv/config"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { clienteRepository } from "../repositories/cliente.repository"
import { ClienteInfo, CriarCliente, LoginCliente } from "../types/interface"

// Hash descartável: usado quando o e-mail não existe, para o tempo de resposta
// ser parecido nos dois casos e não revelar quais e-mails estão cadastrados.
const HASH_FALSO = bcrypt.hashSync("senha-descartavel", 10)

class ClienteService {
    async getAll(): Promise<ClienteInfo[]> {
        return clienteRepository.getAll()
    }

    async create(clienteInfo: CriarCliente) {
        const { senha, ...resto } = clienteInfo
        const senha_hash = await bcrypt.hash(senha, 10)
        return clienteRepository.create({ ...resto, senha_hash })
    }

    // Retorna null quando as credenciais são inválidas
    async login({ email_cliente, senha }: LoginCliente) {
        const cliente = await clienteRepository.getByEmail(email_cliente)

        const senhaOk = await bcrypt.compare(senha, cliente?.senha_hash ?? HASH_FALSO)
        if (!cliente || !senhaOk) return null

        const CHAVE_SECRETA = process.env.CHAVE_SECRETA
        if (!CHAVE_SECRETA) throw new Error("Chave não configurada")

        // É AQUI que o token é criado
        const token = jwt.sign(
            {
                id_cliente: cliente.id_cliente,
                nome: cliente.nome_cliente,
                email: cliente.email_cliente
            },
            CHAVE_SECRETA,
            { expiresIn: "8h" }
        )

        return {
            token,
            cliente: {
                id_cliente: cliente.id_cliente,
                nome_cliente: cliente.nome_cliente,
                email_cliente: cliente.email_cliente
            }
        }
    }
}
export const clienteService = new ClienteService()
