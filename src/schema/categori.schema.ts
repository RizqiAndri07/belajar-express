import z from "zod";

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, "nama kategori tidak boleh kosong"),
  }),
});

export const updateCategorySchema = z.object({
  body: z.object({
    name: z.string().min(1, "nama kategori tidak boleh kosong"),
  }),
  params: z.object({
    id: z.string(),
  }),
});
export const deleteCategorySchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});

export type CreateCategoryInput = z.infer<typeof createCategorySchema>["body"];
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>["body"];
