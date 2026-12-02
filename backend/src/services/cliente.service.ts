import { clienteRepository } from "../repositories/cliente.repository"
import {  CriarCliente } from "../types/interface"

class ClienteService {
    async getAll(){
        const data = await clienteRepository.getAll()
        return data
    }
    async create(clienteInfo: CriarCliente){
        try {
            const data = await clienteRepository.create(clienteInfo)
            return data
        } catch (error) {
            console.log(error)
        }
    }
}
export const clienteService = new ClienteService()