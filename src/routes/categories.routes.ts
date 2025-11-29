import { Router } from "express";
import { auth } from "../middleware/auth.middleware";
import { categoryController } from "../controller/category.controller";
import { validate } from "../middleware/validate";
import {
  createCategorySchema,
  deleteCategorySchema,
  updateCategorySchema,
} from "../schema/categori.schema";
import { onlyRole } from "../middleware/role.middleware";

const router = Router();

router.get("/", auth, categoryController.getAll);
router.post(
  "/",
  auth,
  onlyRole("ADMIN"),
  validate(createCategorySchema),
  categoryController.create
);
router.put(
  "/:id",
  auth,
  onlyRole("ADMIN"),
  validate(updateCategorySchema),
  categoryController.update
);
router.delete(
  "/:id",
  auth,
  onlyRole("ADMIN"),
  validate(deleteCategorySchema),
  categoryController.delete
);

export default router;
