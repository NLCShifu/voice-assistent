import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

const IdPrefix = "CONV-";

export const ConversationSchema = z.object({
  _id: z
    .string()
    .refine((val) => val.startsWith(IdPrefix), {
      message: `ID must start with ${IdPrefix}`,
    })
    .default(() => IdPrefix + uuidv4()),
  userId: z.string(), // reference to User._id
  title: z.string(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export const conversationCreateSchema = ConversationSchema.omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});
export const conversationUpdateSchema = ConversationSchema.partial().omit({
  _id: true,
  createdAt: true,
  updatedAt: true,
});
export type Conversation = z.infer<typeof ConversationSchema>;
export type ConversationCreate = z.infer<typeof conversationCreateSchema>;
export type ConversationUpdate = z.infer<typeof conversationUpdateSchema>;
