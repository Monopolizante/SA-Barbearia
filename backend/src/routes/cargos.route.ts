import { Router } from "express"
import { cargosController } from "../controllers/cargos.controller.js"
import { AutorizarCargos, ValidarLogin } from "../middleware/auth.middleware.js"

export const cargosRouter = Router()

const apenasAdministrador = [ValidarLogin, AutorizarCargos("Administrador")]

cargosRouter.get("/", ...apenasAdministrador, cargosController.getAll)
cargosRouter.get("/:id", ...apenasAdministrador, cargosController.getById)
cargosRouter.post("/", ...apenasAdministrador, cargosController.create)
cargosRouter.put("/:id", ...apenasAdministrador, cargosController.update)
cargosRouter.delete("/:id", ...apenasAdministrador, cargosController.delete)