import { Router } from "express";

import { ServicesController } from "@/controller/services-controller";

import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";

const servicesRoutes = Router();
const servicesController = new ServicesController();

servicesRoutes.post("/", servicesController.create);

servicesRoutes.use(ensureAuthenticated, verifyUserAuthorization(["admin"]));

servicesRoutes.get("/", servicesController.index);
servicesRoutes.patch("/:name", servicesController.update);
servicesRoutes.delete("/:name", servicesController.remove);

export { servicesRoutes };
