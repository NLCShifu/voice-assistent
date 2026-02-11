import clientPromise from "../MongoDB";
import { Message, MessageCreate, MessageUpdate } from "../schema/Message";

export class MessageModel {
  static async getMessageCollection() : Promise<import("mongodb").Collection<Message>> {
    const client = await clientPromise;
    return client.db().collection<Message>("messages");
  }

  static async createMessage(message: MessageCreate) : Promise<string> {
    const collection = await MessageModel.getMessageCollection();
    const now = new Date();
    const result = await collection.insertOne({
      ...message,
      createdAt: now,
      updatedAt: now,
    });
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

  static async updateMessage(id: string, updates: MessageUpdate): Promise<void> {
    const collection = await MessageModel.getMessageCollection();
    const now = new Date();
    await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
  }

  static async deleteMessage(id: string): Promise<void> {
    const collection = await MessageModel.getMessageCollection();
    await collection.deleteOne({ _id: id });
  }
}
