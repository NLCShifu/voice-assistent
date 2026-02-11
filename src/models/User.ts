import clientPromise from "@/lib/MongoDB";
import { z } from "zod";

export const userRoles = ['admin', 'manager'] as const;
export const UserSchema = z.object({
  _id: z.string().optional(),
  username: z.string(),
  role : z.enum(userRoles),
});

export type User = z.infer<typeof UserSchema>;


export async function getUserCollection() {
  const client = await clientPromise;
  return client.db().collection<User>("users");
}



