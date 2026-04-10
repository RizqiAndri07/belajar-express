import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router = Router();

router.get("/users", UserController.getAll);
router.post("/users", UserController.create);
router.delete("/users/:id", UserController.delete);
router.put("/users/:id", UserController.update);

export default router;
