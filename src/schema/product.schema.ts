import { z } from "zod";
import { prisma } from "../lib/prisma";

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(1, "nama harus di isi"),
    description: z.string().min(1, "Deskripsi harus di isi"),
    image: z.string().min(1, "Gambar tidak boleh kosong"),
    price: z.number().positive("harga harus lebih dari 0"),
    categoriId: z.string().refine(
      async (id) => {
        const kategori = await prisma.kategori.findUnique({
          where: { id },
        });
        return kategori !== null;
      },
      {
        message: "Kategori tidak ditemukan",
      }
    ),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    price: z.number().positive().optional(),
    categoriId: z
      .string()
      .optional()
      .refine(
        async (id) => {
          if (!id) return true; // Optional, jadi jika tidak ada tidak perlu validasi
          const kategori = await prisma.kategori.findUnique({
            where: { id },
          });
          return kategori !== null;
        },
        {
          message: "Kategori tidak ditemukan",
        }
      ),
  }),
  params: z.object({
    id: z.string(),
  }),
});

export const deleteProductSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});
export type CreateProductInput = z.infer<typeof createProductSchema>["body"];
export type UpdateProductInput = z.infer<typeof updateProductSchema>["body"];
