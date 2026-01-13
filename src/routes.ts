import { Router } from "express";
import { createPlayerController, deletePlayerController, getAllPlayersController, getPlayerByIdController, updatePlayerController } from "./controllers/players-controller";
import { getAllClansController } from "./controllers/clans-controller";
import { getAllServersController } from "./controllers/servers-controller";

export const routes = Router()

routes.get("/players", getAllPlayersController)
routes.get("/player/:id", getPlayerByIdController)
routes.post("/player", createPlayerController)
routes.delete("/player/:id", deletePlayerController)
routes.patch("/player/:id", updatePlayerController)

routes.get("/clans", getAllClansController)

routes.get("/servers", getAllServersController)