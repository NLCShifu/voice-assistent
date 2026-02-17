"use server";

import { ConversationService } from "@/lib/service/ConversationService";
import {
  conversationCreateSchema,
  conversationUpdateSchema,
} from "@/lib/schema/Conversation";

// CREATE
export async function createConversation(input: unknown) {
  const parsed = conversationCreateSchema.parse(input);
  return await ConversationService.createConversation(parsed);
}

// GET ALL
export async function getConversations() {
  return await ConversationService.getConversations();
}

// GET BY USER ID
export async function getConversationsByUserId(userId: string) {
  if (!userId) throw new Error("User id is required");
  return await ConversationService.getConversationsByUserId(userId);
}

// GET BY ID
export async function getConversationById(id: string) {
  if (!id) throw new Error("Conversation id is required");
  return await ConversationService.getConversationById(id);
}

// UPDATE
export async function updateConversation(id: string, input: unknown) {
  if (!id) throw new Error("Conversation id is required");
  const parsed = conversationUpdateSchema.partial().parse(input);
  return await ConversationService.updateConversation(id, parsed);
}

// DELETE
export async function deleteConversation(id: string) {
  if (!id) throw new Error("Conversation id is required");
  return await ConversationService.deleteConversation(id);
}
