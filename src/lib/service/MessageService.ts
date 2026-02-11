import { MessageModel } from "@/lib/model/MessageModel";
import { Message, MessageCreate, MessageUpdate } from "@/lib/schema/Message";
import { ConversationModel } from "../model/ConversationModel"; // optional if you want checks

export class MessageService {
  static async createMessage(message: MessageCreate): Promise<string> {
    // Business rule example:
    // Ensure the conversation exists before adding a message
    const conversation = await ConversationModel.getConversationById(
      message.conversationId
    );

    if (!conversation) {
      throw new Error("Conversation does not exist");
    }

    return await MessageModel.createMessage(message);
  }

  static async getMessagesByConversationId(
    conversationId: string
  ): Promise<Message[]> {
    return await MessageModel.getMessagesByConversationId(conversationId);
  }

  static async getMessageById(id: string): Promise<Message | null> {
    return await MessageModel.getMessageById(id);
  }

  static async updateMessage(
    id: string,
    updates: MessageUpdate
  ): Promise<void> {
    // Optional rule:
    // Prevent updating certain fields if needed

    await MessageModel.updateMessage(id, updates);
  }

  static async deleteMessage(id: string): Promise<void> {
    await MessageModel.deleteMessage(id);
  }
}
