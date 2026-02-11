import { z } from "zod";

export const ConversationSchema = z.object({
  _id: z.string().optional(),
  userId: z.string(), // reference to User._id
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});


export const conversationCreateSchema = ConversationSchema.omit({ _id: true, createdAt: true, updatedAt: true });
export const conversationUpdateSchema = ConversationSchema.partial().omit({ _id: true, createdAt: true, updatedAt: true });
export type Conversation = z.infer<typeof ConversationSchema>;
export type ConversationCreate = z.infer<typeof conversationCreateSchema>;
export type ConversationUpdate = z.infer<typeof conversationUpdateSchema>;

