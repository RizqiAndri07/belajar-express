import { productService } from "../services/product.service";
// import { ICreateProduct, IUpdateProduct } from "../types/product";
import {
  CreateProductInput,
  UpdateProductInput,
} from "../schema/product.schema";
import { Response, Request } from "express";
export const productController = {
  async getAll(req: Request, res: Response) {
    const products = await productService.getall();
    res.status(201).json({
      products,
    });
  },

  async create(req: Request, res: Response) {
    const data = req.body as CreateProductInput;
    if (
      !data.name ||
      !data.description ||
      !data.image ||
      typeof data.price !== "number"
    ) {
      return res.status(400).json({
        message: "invalid input",
      });
    }
    const prodcuct = await productService.create(data);
    res.status(201).json({
      message: "Created Product succes",
      data: prodcuct,
    });
  },
  async update(req: Request, res: Response) {
    const id = req.params.id;
    const data = req.body as UpdateProductInput;
    const updated = await productService.update(id, data);
    res.status(200).json({
      message: "Product updated",
      data: updated,
    });
  },
  async delete(req: Request, res: Response) {
    const id = req.params.id;
    await productService.delete(id);
    res.status(204).send();
  },
};
