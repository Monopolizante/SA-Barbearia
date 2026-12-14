import { type Request, type Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import "dotenv/config"


export interface authInterface {
    id_cliente: string
    nome_cliente: string
    id_cargo?: string | null
    nome_cargo?: string | null
}

export interface payloadJWT extends Request {
    user?:authInterface
}


export const ValidarLogin = (req: payloadJWT, res: Response, next:NextFunction) => {
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).json({ message: "Token não fornecido" })
    }
    const [scheme, token] = authHeader.split(" ")
    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "Formato de autorização inválido" })
    }

    const CHAVE_SECRETA = process.env.CHAVE_SECRETA

    if (!CHAVE_SECRETA) {
        return res.status(500).json({ message: "Chave não configurada" })
    }
    try {
        const tokenDecodificado = jwt.verify(token, CHAVE_SECRETA ) as authInterface
        req.user = tokenDecodificado

        return next()
        
    } catch {
        return res.status(401).json({ message: "Token inválido ou expirado" })
    }


}

export const AutorizarCargos = (...cargosPermitidos: string[]) => {
    return (req: payloadJWT, res: Response, next: NextFunction) => {
        const cargo = req.user?.nome_cargo
        if (!cargo || !cargosPermitidos.includes(cargo)) {
            return res.status(403).json({ message: "Você não tem permissão para esta operação" })
        }
        return next()
    }
}

export default ValidarLogin