import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { clienteRepository } from "../repositories/cliente.repository.js"
import { cargosRepository } from "../repositories/cargos.repository.js"
import { AtualizarCliente, ClientePublico, ClienteLoginInfo, CriarCliente } from "../types/interface.js"
import "dotenv/config"

class ClienteService {
    async getAll(): Promise<ClientePublico[]>{
        return clienteRepository.getAll()
    }

    async getById(id: string): Promise<ClientePublico | undefined>{
        return clienteRepository.getById(id)
    }

    async login(loginInfo: ClienteLoginInfo): Promise<{ token: string, nome_cargo: string | null }>{

        const data = await clienteRepository.getByName(loginInfo.nome_cliente)
        if (!data) {
            throw new Error("Usuário não encontrado no banco de dados")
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
            nome_cliente: data.nome_cliente,
            id_cargo: data.id_cargo,
            nome_cargo: data.nome_cargo
        }, CHAVE_SECRETA, { expiresIn: "3h" })

        return { token, nome_cargo: data.nome_cargo ?? null }
    }

    async create(createInfo: CriarCliente): Promise<ClientePublico>{
        if (!/^\d{6}$/.test(createInfo.senha)) {
            throw new Error("A senha deve conter exatamente seis dígitos numéricos")
        }

        const existente = await clienteRepository.getByName(createInfo.nome_cliente)
        if (existente) {
            throw new Error("já existe")
        }

        let idCargo = createInfo.id_cargo
        if (!idCargo) {
            const cargoCliente = await cargosRepository.getByName("Cliente")
            idCargo = cargoCliente?.id_cargo
        }

        const senhaHash = await bcrypt.hash(createInfo.senha, 12)
        return clienteRepository.create({
            ...createInfo,
            id_cargo: idCargo,
            senha: senhaHash
        })
    }

    async update(id: string, dados: AtualizarCliente): Promise<ClientePublico | undefined>{
        const atualizacao: AtualizarCliente = { ...dados }
        if (dados.senha) {
            if (!/^\d{6}$/.test(dados.senha)) {
                throw new Error("A senha deve conter exatamente seis dígitos numéricos")
            }
            atualizacao.senha = await bcrypt.hash(dados.senha, 12)
        }
        return clienteRepository.update(id, atualizacao)
    }

    async delete(id: string): Promise<boolean>{
        return clienteRepository.delete(id)
    }
}

export const clienteService = new ClienteService()