import { Router } from "express";
import { cargosController } from "../controllers/cargos.controller";

export const cargosRouter = Router()

cargosRouter.get("/", cargosController.getAll)
cargosRouter.get("/", cargosController.getById)