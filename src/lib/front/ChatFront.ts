import { sendMessage } from "../chat/ChatActions";

export class ChatFront {
  //
  static async sendMessage(
    conversationId: string,
    question: string,
  ): Promise<void> {
    try {
      await sendMessage(conversationId, question);
    } catch (error) {
      console.error("Error sending message:", error);
      throw error; // re-throw the error to be handled by the caller
    }
  }
}
