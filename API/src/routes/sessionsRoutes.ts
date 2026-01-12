import { Router } from "express";

import { SessionsController } from "@/controller/sessions-controller";

const sessionsRoutes = Router()
const sessionsController = new SessionsController()

sessionsRoutes.post("/", sessionsController.create)

export {sessionsRoutes}