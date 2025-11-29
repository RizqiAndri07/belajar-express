import { Response, Request } from "express";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../schema/categori.schema";
import { categoryService } from "../services/category.service";

export const categoryController = {
  async getAll(req: Request, res: Response) {
    const categories = await categoryService.getAll();
    res.status(201).json({
      categories,
    });
  },
  async create(req: Request, res: Response) {
    const data = req.body as CreateCategoryInput;
    if (!data.name) {
      return res.status(400).json({
        message: "invalid input",
      });
    }
    const categories = await categoryService.create(data);
    res.status(201).json({
      message: "Created categories succes",
      data: categories,
    });
  },
  async update(req: Request, res: Response) {
    const id = req.params.id;
    const data = req.body as UpdateCategoryInput;
    const updated = await categoryService.update(id, data);

    res.status(200).json({
      message: "Categories updated",
      data: updated,
    });
  },
  async delete(req: Request, res: Response) {
    const id = req.params.id;
    await categoryService.delete(id);
    res.status(204).send();
  },
};
