import { z } from "zod";

export const categorySchema = z.object({
  _id: z.string().optional(),
  categoryName: z.string(),
  description: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const categoryCreateSchema = categorySchema.omit({ _id: true, createdAt: true, updatedAt: true });
export const categoryUpdateSchema = categorySchema.partial().omit({ _id: true, createdAt: true, updatedAt: true });
export type Category = z.infer<typeof categorySchema>;
export type CategoryCreate = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdate = z.infer<typeof categoryUpdateSchema>;


