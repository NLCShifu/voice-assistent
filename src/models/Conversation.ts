import clientPromise from "@/lib/MongoDB";
import { z } from "zod";

export const ConversationSchema = z.object({
  _id: z.string().optional(),
  userId: z.string(), // reference to User._id
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
});

export type Conversation = z.infer<typeof ConversationSchema>;

export async function getConversationCollection(): Promise<
  import("mongodb").Collection<Conversation>
> {
  const client = await clientPromise;
  return client.db().collection<Conversation>("conversations");
}

export async function createConversation(
  conversation: Omit<Conversation, "_id" | "createdAt" | "updatedAt">,
): Promise<string> {
  const collection = await getConversationCollection();
  const now = new Date();
  const result = await collection.insertOne({
    ...conversation,
    createdAt: now,
    updatedAt: now,
  });
  return result.insertedId.toString();
}

export async function getConversationsByUserId(
  userId: string,
): Promise<Conversation[]> {
  const collection = await getConversationCollection();
  return collection.find({ userId }).toArray();
}

export async function getConversationById(
  id: string,
): Promise<Conversation | null> {
  const collection = await getConversationCollection();
  return collection.findOne({ _id: id });
}

export async function updateConversation(
  id: string,
  updates: Partial<Omit<Conversation, "_id" | "createdAt" | "updatedAt">>,
): Promise<void> {
  const collection = await getConversationCollection();
  const now = new Date();
  await collection.updateOne(
    { _id: id },
    { $set: { ...updates, updatedAt: now } },
  );
}

export async function deleteConversation(id: string): Promise<void> {
  const collection = await getConversationCollection();
  await collection.deleteOne({ _id: id });
}
