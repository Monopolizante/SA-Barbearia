import { clienteRepository } from "../repositories/cliente.repository"
import { ClienteInfo, CriarCliente } from "../types/interface"

class ClienteService {
    async getAll(): Promise<ClienteInfo[]>{
            const data = await clienteRepository.getAll()
            return data
    }
    async create(clienteInfo: CriarCliente){
            const data = await clienteRepository.create(clienteInfo)
            return data
    }
}
export const clienteService = new ClienteService()