
import {
  createMessage,
  deleteMessage,
  getMessageById,
  getMessagesByConversationId,
  updateMessage,
} from "@/lib/action/MessageAction";
import { Message, MessageCreate, MessageUpdate } from "@/lib/schema/Message";

export class MessageFront {
  static async create(message: MessageCreate): Promise<string> {
    return await createMessage(message);
  }

  static async getByConversationId(conversationId: string): Promise<Message[]> {
    return await getMessagesByConversationId(conversationId);
  }

  static async getById(id: string): Promise<Message> {
    return await getMessageById(id);
  }

  static async update(id: string, updates: Partial<MessageUpdate>): Promise<void> {
    await updateMessage(id, updates);
  }

  static async delete(id: string): Promise<void> {
    await deleteMessage(id);
  }
}
