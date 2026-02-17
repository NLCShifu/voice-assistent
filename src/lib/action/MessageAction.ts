"use server";

import { MessageService } from "@/lib/service/MessageService";
import { messageCreateSchema, messageUpdateSchema } from "@/lib/schema/Message";

// CREATE
export async function createMessage(input: unknown) {
  const parsed = messageCreateSchema.parse(input);
  return await MessageService.createMessage(parsed);
}

// GET BY CONVERSATION ID
export async function getMessagesByConversationId(conversationId: string) {
  if (!conversationId) throw new Error("Conversation id is required");
  return await MessageService.getMessagesByConversationId(conversationId);
}

// GET BY ID
export async function getMessageById(id: string) {
  if (!id) throw new Error("Message id is required");
  return await MessageService.getMessageById(id);
}

// UPDATE
export async function updateMessage(id: string, input: unknown) {
  if (!id) throw new Error("Message id is required");
  const parsed = messageUpdateSchema.partial().parse(input);
  return await MessageService.updateMessage(id, parsed);
}

// DELETE
export async function deleteMessage(id: string) {
  if (!id) throw new Error("Message id is required");
  return await MessageService.deleteMessage(id);
}
