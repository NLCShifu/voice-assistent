import { MessageModel } from "@/lib/model/MessageModel";
import { Message, MessageCreate, MessageUpdate } from "@/lib/schema/Message";
import { ConversationModel } from "../model/ConversationModel"; // optional if you want checks

// This is basically just a pass-through to the model, but it allows us to add any
// additional business logic in the future without changing the API routes that use this service

// Didnt use zod here I assumed that the validation will be done in the controller layer and this service
// will just handle the business logic and data access.
export class MessageService {
  static async createMessage(message: MessageCreate): Promise<string> {
    const conversation = await ConversationModel.getConversationById(
      message.conversationId,
    );

    if (!conversation) {
      throw new Error("Conversation does not exist");
    }

    const id = await MessageModel.createMessage(message);
    if (!id) {
      throw new Error("Failed to create message");
    }
    return id;
  }

  static async getMessagesByConversationId(
    conversationId: string,
  ): Promise<Message[]> {
    const conversation =
      await ConversationModel.getConversationById(conversationId);

    if (!conversation) {
      throw new Error("Conversation does not exist");
    }
    return await MessageModel.getMessagesByConversationId(conversationId);
  }

  static async getMessageById(id: string): Promise<Message> {
    const message = await MessageModel.getMessageById(id);
    if (!message) {
      throw new Error("Message not found");
    }
    return message;
  }

  static async updateMessage(
    id: string,
    updates: MessageUpdate,
  ): Promise<void> {
    if (Object.keys(updates).length === 0) {
      throw new Error("No updates provided");
    }

    const updated = await MessageModel.updateMessage(id, updates);
    if (!updated) {
      throw new Error("Failed to update message");
    }
  }

  static async deleteMessage(id: string): Promise<void> {
    const existing = await MessageModel.getMessageById(id);
    if (!existing) {
      throw new Error("Message not found");
    }

    const deleted = await MessageModel.deleteMessage(id);
    if (!deleted) {
      throw new Error("Failed to delete message");
    }
  }
}
