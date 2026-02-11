import clientPromise from "@/lib/MongoDB";
import { z } from "zod";

export const userRoles = ['admin', 'manager'] as const;
export const UserSchema = z.object({
  _id: z.string().optional(),
  username: z.string(),
  role : z.enum(userRoles),
});

export const userCreateSchema = UserSchema.omit({ _id: true });
export const userUpdateSchema = UserSchema.partial().omit({ _id: true });
export type User = z.infer<typeof UserSchema>;
export type UserCreate = z.infer<typeof userCreateSchema>;
export type UserUpdate = z.infer<typeof userUpdateSchema>;



