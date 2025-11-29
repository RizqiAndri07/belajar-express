import { prisma } from "../lib/prisma";
import {
  CreateProductInput,
  UpdateProductInput,
} from "../schema/product.schema";

export const productService = {
  getall: async () => {
    return await prisma.product.findMany();
  },

  create: async (data: CreateProductInput) => {
    return await prisma.product.create({ data });
  },
  update: async (id: string, data: UpdateProductInput) => {
    return await prisma.product.update({
      where: { id },
      data,
    });
  },
  delete: async (id: string) => {
    return await prisma.product.delete({
      where: { id },
    });
  },
};
