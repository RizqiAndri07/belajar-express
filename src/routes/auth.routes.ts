import { Router } from "express";
import { validate } from "../middleware/validate";
import { loginSchema, registerSchema } from "../schema/auth.schema";
import { authController } from "../controller/auth.controller";

const router = Router();

router.post("/register", validate(registerSchema), authController.register);
router.post("/login", validate(loginSchema), authController.login);

export default router;
