import {
  createConversation,
  deleteConversation,
  getConversationById,
  getConversations,
  getConversationsByUserId,
  updateConversation,
} from "@/lib/action/ConversationAction";
import {
  Conversation,
  ConversationCreate,
  ConversationUpdate,
} from "@/lib/schema/Conversation";

export class ConversationFront {
  static async create(conversation: ConversationCreate): Promise<string> {
    return await createConversation(conversation);
  }

  static async getAll(): Promise<Conversation[]> {
    return await getConversations();
  }

  static async getById(id: string): Promise<Conversation> {
    return await getConversationById(id);
  }

  static async getByUserId(userId: string): Promise<Conversation[]> {
    return await getConversationsByUserId(userId);
  }

  static async update(
    id: string,
    updates: Partial<ConversationUpdate>,
  ): Promise<void> {
    await updateConversation(id, updates);
  }

  static async delete(id: string): Promise<void> {
    await deleteConversation(id);
  }
}
