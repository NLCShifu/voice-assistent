import { ChatSession, initializeChatSession, sendMessage } from "../chat/ChatActions";
import { Message } from "../schema/Message";

export class ChatFront {
  static async initializeSession(username: string): Promise<ChatSession> {
    try {
      return await initializeChatSession(username);
    } catch (error) {
      console.error("Error initializing chat session:", error);
      throw error;
    }
  }

  static async sendMessage(
    conversationId: string,
    question: string,
  ): Promise<Message[]> {
    try {
      return await sendMessage(conversationId, question);
    } catch (error) {
      console.error("Error sending message:", error);
      throw error; // re-throw the error to be handled by the caller
    }
  }
}
