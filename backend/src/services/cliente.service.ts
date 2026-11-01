import { clienteRepository } from "../repositories/cliente.repository"

class ClienteService {
    async getAll(){
        const data = await clienteRepository.getAll()
        return data
    }
}
export const clienteService = new ClienteService()