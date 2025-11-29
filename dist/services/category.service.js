import { prisma } from "../lib/prisma";
export const categoryService = {
    getAll: async () => {
        return await prisma.kategori.findMany();
    },
    create: async (data) => {
        return await prisma.kategori.create({ data });
    },
    update: async (id, data) => {
        return await prisma.kategori.update({
            where: { id },
            data,
        });
    },
    delete: async (id) => {
        return await prisma.kategori.delete({
            where: { id },
        });
    },
};
