import { prisma } from "../lib/prisma";
export const productService = {
    getall: async () => {
        return await prisma.product.findMany();
    },
    create: async (data) => {
        return await prisma.product.create({ data });
    },
    update: async (id, data) => {
        return await prisma.product.update({
            where: { id },
            data,
        });
    },
    delete: async (id) => {
        return await prisma.product.delete({
            where: { id },
        });
    },
};
