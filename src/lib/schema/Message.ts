import { z } from "zod";
import { userRoles } from "./User";
import { v4 as uuidv4 } from "uuid";

const IdPrefix = "MSG-";
export type Sender = "user" | "assistant";

export const messageSchema = z.object({
  _id: z
    .string()
    .refine((val) => val.startsWith(IdPrefix), {
      message: `ID must start with ${IdPrefix}`,
    })
    .default(() => IdPrefix + uuidv4()),
  conversationId: z.string(), // reference to Conversation._id
  userRole: z.enum(userRoles), // role of the user who sent the message
  content: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const messageCreateSchema = messageSchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});
export const messageUpdateSchema = messageSchema.partial().omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});
export type Message = z.infer<typeof messageSchema>;
export type MessageCreate = z.infer<typeof messageCreateSchema>;
export type MessageUpdate = z.infer<typeof messageUpdateSchema>;
