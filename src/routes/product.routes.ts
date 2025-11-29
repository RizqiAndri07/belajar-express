import { Router } from "express";
import { productController } from "../controller/product.controller";
import { validate } from "../middleware/validate";
import {
  createProductSchema,
  deleteProductSchema,
  updateProductSchema,
} from "../schema/product.schema";
import { onlyRole } from "../middleware/role.middleware";
import { auth } from "../middleware/auth.middleware";
const router = Router();

router.get("/", productController.getAll);
router.post(
  "/",
  auth,
  onlyRole("ADMIN"),
  validate(createProductSchema),
  productController.create
);
router.put(
  "/:id",
  // auth,
  // onlyRole("ADMIN"),
  validate(updateProductSchema),
  productController.update
);
router.delete(
  "/:id",
  auth,
  onlyRole("ADMIN"),
  validate(deleteProductSchema),
  productController.delete
);

export default router;
