import clientPromise from "@/lib/MongoDB";
import {
  Conversation,
  ConversationCreate,
  ConversationUpdate,
} from "@/lib/schema/Conversation";

class ConversationModel {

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
    const result = await collection.insertOne({
      ...conversation,
      createdAt: now,
      updatedAt: now,
    });
    return result.insertedId.toString();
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
  ): Promise<void> {
    const collection = await ConversationModel.getConversationCollection();
    const now = new Date();
    await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
  }

  static async deleteConversation(id: string): Promise<void> {
    const collection = await ConversationModel.getConversationCollection();
    await collection.deleteOne({ _id: id });
  }
}

export default ConversationModel;
