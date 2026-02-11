import clientPromise from "@/lib/MongoDB";
import { z } from "zod";
import { userRoles } from "./User";

export type Sender = "user" | "assistant";

export const MessageSchema = z.object({
  _id: z.string().optional(),
  conversationId: z.string(), // reference to Conversation._id
  userRole: z.enum(userRoles), // role of the user who sent the message
  content: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});


export const messageCreateSchema = MessageSchema.omit({ _id: true, createdAt: true, updatedAt: true });
export const messageUpdateSchema = MessageSchema.partial().omit({ _id: true, createdAt: true, updatedAt: true });
export type Message = z.infer<typeof MessageSchema>;
export type MessageCreate = z.infer<typeof messageCreateSchema>;
export type MessageUpdate = z.infer<typeof messageUpdateSchema>;

