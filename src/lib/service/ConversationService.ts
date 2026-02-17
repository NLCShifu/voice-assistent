import { ConversationModel } from "@/lib/model/ConversationModel";
import { UserModel } from "@/lib/model/UserModel";
import {
  Conversation,
  ConversationCreate,
  ConversationUpdate,
} from "@/lib/schema/Conversation";

// This is basically just a pass-through to the model, but it allows us to add any
// additional business logic in the future without changing the API routes that use this service

// Didnt use zod here I assumed that the validation will be done in the controller layer and this service
// will just handle the business logic and data access.
export class ConversationService {
  static async createConversation(
    conversation: ConversationCreate,
  ): Promise<string> {
    const user = await UserModel.getUserById(conversation.userId);

    if (!user) {
      throw new Error("User does not exist");
    }

    const id = await ConversationModel.createConversation(conversation);
    if (!id) {
      throw new Error("Failed to create conversation");
    }

    return id;
  }

  static async getConversations(): Promise<Conversation[]> {
    return await ConversationModel.getAllConversations();
  }

  static async getConversationsByUserId(
    userId: string,
  ): Promise<Conversation[]> {

    const user = await UserModel.getUserById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return await ConversationModel.getConversationsByUserId(userId);
  }

  static async getConversationById(id: string): Promise<Conversation> {
    const conversation = await ConversationModel.getConversationById(id);
    if (!conversation) {
      throw new Error("Conversation not found");
    }
    return conversation;
  }

  static async updateConversation(
    id: string,
    updates: Partial<ConversationUpdate>,
  ): Promise<void> {
    // Optional rule: prevent empty update
    if (Object.keys(updates).length === 0) {
      throw new Error("No updates provided");
    }

    const updated = await ConversationModel.updateConversation(id, updates);
    if (!updated) {
      throw new Error("Failed to update conversation");
    }
  }

  static async deleteConversation(id: string): Promise<void> {
    const existing = await ConversationModel.getConversationById(id);
    if (!existing) {
      throw new Error("Conversation not found");
    }

    const deleted = await ConversationModel.deleteConversation(id);
    if (!deleted) {
      throw new Error("Failed to delete conversation");
    }
  }
}
