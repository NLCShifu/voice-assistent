import { ConversationModel } from "@/lib/model/ConversationModel";
import { UserModel } from "@/lib/model/UserModel";
import {
  Conversation,
  ConversationCreate,
  ConversationUpdate,
} from "@/lib/schema/Conversation";

export class ConversationService {
  static async createConversation(
    conversation: ConversationCreate
  ): Promise<string> {
    // 🔹 Business rule: user must exist
    const user = await UserModel.getUserById(conversation.userId);

    if (!user) {
      throw new Error("User does not exist");
    }

    return await ConversationModel.createConversation(conversation);
  }

  static async getConversationsByUserId(
    userId: string
  ): Promise<Conversation[]> {
    // Optional: check user exists first
    const user = await UserModel.getUserById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    return await ConversationModel.getConversationsByUserId(userId);
  }

  static async getConversationById(
    id: string
  ): Promise<Conversation | null> {
    return await ConversationModel.getConversationById(id);
  }

  static async updateConversation(
    id: string,
    updates: Partial<ConversationUpdate>
  ): Promise<void> {
    // Optional rule: prevent empty update
    if (Object.keys(updates).length === 0) {
      throw new Error("No updates provided");
    }

    await ConversationModel.updateConversation(id, updates);
  }

  static async deleteConversation(id: string): Promise<void> {
    await ConversationModel.deleteConversation(id);
  }
}
