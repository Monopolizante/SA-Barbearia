import { type Request, type Response, type NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import "dotenv/config"

// O token pode ser de um cliente (id_cliente) ou de um funcionário (id_func)
export interface authInterface {
    id_func?: string
    id_cliente?: string
    nome: string
    email: string
}

export interface payloadJWT extends Request {
    user?: authInterface
}

export const ValidarLogin = (req: payloadJWT, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization
    if (!authHeader) {
        return res.status(401).json({ error: "Autorização não fornecida" })
    }

    const [tipo, token] = authHeader.split(" ")
    if (tipo !== "Bearer" || !token) {
        return res.status(401).json({ error: "Formato de autorização inválido" })
    }

    const CHAVE_SECRETA = process.env.CHAVE_SECRETA
    if (!CHAVE_SECRETA) {
        return res.status(500).json({ error: "Chave não configurada" })
    }

    try {
        req.user = jwt.verify(token, CHAVE_SECRETA) as authInterface
        return next()
    } catch {
        return res.status(401).json({ error: "Token inválido ou expirado" })
    }
}

export default ValidarLogin
