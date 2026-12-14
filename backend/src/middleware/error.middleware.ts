import { type NextFunction, type Request, type Response } from "express"

export interface HttpError extends Error {
    status?: number
}

export const errorHandler = (
    error: HttpError,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    const status = error.status ?? 500

    return res.status(status).json({
        message: status === 500 ? "Erro interno do servidor" : error.message
    })
}

export const notFoundHandler = (req: Request, res: Response) => {
    return res.status(404).json({
        message: `Rota não encontrada: ${req.method} ${req.originalUrl}`
    })
}
