import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

const IdPrefix = "USR-";

export const userRoles = ["admin", "manager"] as const;
export const UserSchema = z.object({
  _id: z
    .string()
    .refine((val) => val.startsWith(IdPrefix), {
      message: `ID must start with ${IdPrefix}`,
    })
    .default(() => IdPrefix + uuidv4()),
  username: z.string(),
  role: z.enum(userRoles),
});

export const userCreateSchema = UserSchema.omit({ _id: true });
export type User = z.infer<typeof UserSchema>;
export type UserCreate = z.infer<typeof userCreateSchema>;
