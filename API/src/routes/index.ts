import { Router } from "express";

import { usersRoutes } from "./users-routes";
import { technicalsRoutes } from "./technicals-routes";
import { servicesRoutes } from "./services-routes";
import { callsRoutes } from "./calls-routes";
import { sessionsRoutes } from "./sessionsRoutes";

const routes = Router()
routes.use("/users", usersRoutes)
routes.use("/sessions", sessionsRoutes)
routes.use("/technicals", technicalsRoutes)
routes.use("/services", servicesRoutes)
routes.use("/calls", callsRoutes)

export {routes}