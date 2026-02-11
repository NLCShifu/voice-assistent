import { z } from "zod";
import { v4 as uuidv4 } from 'uuid';


const IdPrefix = 'CAT-';

export const categorySchema = z.object({
  _id: z
    .string()
    .refine((val) => val.startsWith(IdPrefix), {
      message: `ID must start with ${IdPrefix}`,
    })
    .default(() => IdPrefix + uuidv4()),

  categoryName: z.string(),
  description: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const categoryCreateSchema = categorySchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});
export const categoryUpdateSchema = categorySchema
  .partial()
  .omit({ _id: true, createdAt: true, updatedAt: true });
export type Category = z.infer<typeof categorySchema>;
export type CategoryCreate = z.infer<typeof categoryCreateSchema>;
export type CategoryUpdate = z.infer<typeof categoryUpdateSchema>;
