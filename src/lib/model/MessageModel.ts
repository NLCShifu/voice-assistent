import clientPromise from "../MongoDB";
import { Message, MessageCreate, messageSchema, MessageUpdate } from "../schema/Message";

export class MessageModel {
  static async getMessageCollection() : Promise<import("mongodb").Collection<Message>> {
    const client = await clientPromise;
    return client.db().collection<Message>("messages");
  }

  static async createMessage(message: MessageCreate) : Promise<string> {
    const collection = await MessageModel.getMessageCollection();
    const now = new Date();
     // parse through Zod to apply defaults
     const fullMessage = messageSchema.parse({
       ...message,
       createdAt: now,
       updatedAt: now,
     });
 
     const result = await collection.insertOne(fullMessage);
 
     return result.insertedId.toString();
  }

  static async getMessagesByConversationId(
    conversationId: string,
  ): Promise<Message[]> {
    const collection = await MessageModel.getMessageCollection();
    return collection.find({ conversationId }).toArray();
  }

  static async getMessageById(id: string): Promise<Message | null> {
    const collection = await MessageModel.getMessageCollection();
    return collection.findOne({ _id: id });
  }

  static async updateMessage(id: string, updates: Partial<MessageUpdate>): Promise<boolean> {
    const collection = await MessageModel.getMessageCollection();
    const now = new Date();
    const result = await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
    return result.matchedCount > 0;
  }

  static async deleteMessage(id: string): Promise<boolean> {
    const collection = await MessageModel.getMessageCollection();
    const result = await collection.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}
