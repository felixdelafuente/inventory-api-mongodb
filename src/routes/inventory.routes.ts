import { Router } from "express";
import { InventoryController } from "../controllers/inventory.controller";
import { validateInventory } from "../middleware/validation";

const router = Router();
const controller = new InventoryController();

router.get("/", controller.getAll.bind(controller));
router.get("/:id", controller.getById.bind(controller));
router.post("/", validateInventory, controller.create.bind(controller));
router.put("/:id", validateInventory, controller.update.bind(controller));
router.delete("/:id", controller.delete.bind(controller));

export default router;
