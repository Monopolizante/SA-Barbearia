import { clienteRepository } from "../repositories/cliente.repository"
import { ClienteInfo, CriarCliente } from "../types/interface"

class ClienteService {
    async getAll(): Promise<ClienteInfo[]>{
        try {
            const data = await clienteRepository.getAll()
            return data
        } catch (error: any) {
            return error
        }
    }
    async create(clienteInfo: CriarCliente){
        try {
            const data = await clienteRepository.create(clienteInfo)
            return data
        } catch (error) {
            console.log(error)
            return error
        }
    }
}
export const clienteService = new ClienteService()