import { prisma } from "../lib/prisma";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../schema/categori.schema";

export const categoryService = {
  getAll: async () => {
    return await prisma.kategori.findMany();
  },
  create: async (data: CreateCategoryInput) => {
    return await prisma.kategori.create({ data });
  },
  update: async (id: string, data: UpdateCategoryInput) => {
    return await prisma.kategori.update({
      where: { id },
      data,
    });
  },
  delete: async (id: string) => {
    return await prisma.kategori.delete({
      where: { id },
    });
  },
};
