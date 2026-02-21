"use server";

import {
  Conversation,
  ConversationCreate,
} from "@/lib/schema/Conversation";
import { Message, MessageCreate } from "../schema/Message";
import { User, UserCreate } from "../schema/User";
import { ConversationService } from "../service/ConversationService";
import { MessageService } from "../service/MessageService";
import { UserService } from "../service/UserService";

export type ChatSession = {
  username: string;
  userId: string;
  conversationId: string;
  messages: Message[];
};

export async function initializeChatSession(
  username: unknown,
): Promise<ChatSession> {
  if (typeof username !== "string") {
    throw new Error("Invalid username");
  }

  const normalizedUsername = username.trim();
  if (!normalizedUsername) {
    throw new Error("Username is required");
  }

  const user = await getOrCreateUser(normalizedUsername);
  const conversation = await getOrCreateConversation(user._id, normalizedUsername);
  const messages = await MessageService.getMessagesByConversationId(conversation._id);

  return {
    username: normalizedUsername,
    userId: user._id,
    conversationId: conversation._id,
    messages: sortMessages(messages),
  };
}

export async function sendMessage(
  conversationId: unknown,
  question: unknown,
): Promise<Message[]> {
  if (typeof conversationId !== "string") {
    throw new Error("Invalid conversationId");
  }
  if (typeof question !== "string") {
    throw new Error("Invalid question");
  }

  // generate proper answer here, for now we just return a dummy answer
  // if a problem occurs here, we can throw an error and it will be handled in the UI
  const normalizedQuestion = question.trim();
  if (!normalizedQuestion) {
    throw new Error("Question is required");
  }

  const answer = "yes, this is a response from the chat model.";

  const userMessage = await saveMessage(conversationId, "human", normalizedQuestion);
  const chatMessage = await saveMessage(conversationId, "chat", answer);
  return [userMessage, chatMessage];
}

async function saveMessage(
  conversationID: string,
  userRole: "human" | "chat",
  content: string,
): Promise<Message> {
  const messageCreate: MessageCreate = {
    conversationId: conversationID,
    userRole: userRole,
    content: content,
  };

  const messageID = await MessageService.createMessage(messageCreate);
  return await MessageService.getMessageById(messageID);
}

async function getOrCreateUser(username: string): Promise<User> {
  try {
    return await UserService.getUserByUserName(username);
  } catch (error) {
    if (error instanceof Error && error.message !== "User not found") {
      throw error;
    }
  }

  const userToCreate: UserCreate = {
    username,
    role: "human",
  };

  try {
    const createdUserId = await UserService.createUser(userToCreate);
    return await UserService.getUserById(createdUserId);
  } catch (error) {
    if (error instanceof Error && error.message === "Username already exists") {
      return await UserService.getUserByUserName(username);
    }
    throw error;
  }
}

async function getOrCreateConversation(
  userId: string,
  username: string,
): Promise<Conversation> {
  const conversations = await ConversationService.getConversationsByUserId(userId);
  const sortedConversations = [...conversations].sort((a, b) => {
    const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
    const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
    return bTime - aTime;
  });

  if (sortedConversations.length > 0) {
    return sortedConversations[0];
  }

  const conversationToCreate: ConversationCreate = {
    userId,
    title: `${username}'s conversation`,
  };

  const conversationId =
    await ConversationService.createConversation(conversationToCreate);
  return await ConversationService.getConversationById(conversationId);
}

function sortMessages(messages: Message[]): Message[] {
  return [...messages].sort((a, b) => {
    const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
    const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
    return aTime - bTime;
  });
}
