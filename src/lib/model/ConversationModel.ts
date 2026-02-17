import clientPromise from "@/lib/MongoDB";
import {
  Conversation,
  ConversationCreate,
  ConversationSchema,
  ConversationUpdate,
} from "@/lib/schema/Conversation";

export class ConversationModel {
  static async getConversationCollection(): Promise<
    import("mongodb").Collection<Conversation>
  > {
    const client = await clientPromise;
    return client.db().collection<Conversation>("conversations");
  }

  static async createConversation(
    conversation: ConversationCreate,
  ): Promise<string> {
    const collection = await ConversationModel.getConversationCollection();
    const now = new Date();
    // parse through Zod to apply defaults
    const fullConversation = ConversationSchema.parse({
      ...conversation,
      createdAt: now,
      updatedAt: now,
    });

    const result = await collection.insertOne(fullConversation);

    return result.insertedId.toString();
  }

  static async getAllConversations(): Promise<Conversation[]> {
    const collection = await ConversationModel.getConversationCollection();
    return collection.find({}).toArray();
  }

  static async getConversationsByUserId(
    userId: string,
  ): Promise<Conversation[]> {
    const collection = await ConversationModel.getConversationCollection();
    return collection.find({ userId }).toArray();
  }

  static async getConversationById(id: string): Promise<Conversation | null> {
    const collection = await ConversationModel.getConversationCollection();
    return collection.findOne({ _id: id });
  }

  static async updateConversation(
    id: string,
    updates: Partial<ConversationUpdate>,
  ): Promise<boolean> {
    const collection = await ConversationModel.getConversationCollection();
    const now = new Date();
    const result = await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
    return result.matchedCount > 0;
  }

  static async deleteConversation(id: string): Promise<boolean> {
    const collection = await ConversationModel.getConversationCollection();
    const result = await collection.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}
