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

export type Message = z.infer<typeof MessageSchema>;

export async function getMessageCollection() {
  const client = await clientPromise;
  return client.db().collection<Message>("messages");
}

export async function createMessage(
  message: Omit<Message, "_id" | "createdAt" | "updatedAt">,
) {
  const collection = await getMessageCollection();
  const now = new Date();
  const result = await collection.insertOne({
    ...message,
    createdAt: now,
    updatedAt: now,
  });
  return result.insertedId.toString();
}


export async function getMessagesByConversationId(
  conversationId: string,
): Promise<Message[]> {
  const collection = await getMessageCollection();
  return collection.find({ conversationId }).toArray();
}

export async function getMessageById(id: string): Promise<Message | null> {
  const collection = await getMessageCollection();
  return collection.findOne({ _id: id });
}


export async function updateMessage(
  id: string,
  updates: Partial<Omit<Message, "_id" | "createdAt" | "updatedAt">>,
) {
  const collection = await getMessageCollection();
  const now = new Date();
  await collection.updateOne(
    { _id: id },
    { $set: { ...updates, updatedAt: now } },
  );
}

export async function deleteMessage(id: string) {
  const collection = await getMessageCollection();
  await collection.deleteOne({ _id: id });
}
