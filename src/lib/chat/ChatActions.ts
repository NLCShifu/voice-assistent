import { Message, MessageCreate } from "../schema/Message";
import { MessageService } from "../service/MessageService";

export async function sendMessage(
  conversationId: unknown,
  question: unknown,
): Promise<Message[]> {
  if (typeof conversationId !== "string") {
    throw new Error("Invalid conversationId");
  }
  if (typeof question !== "string") {
    throw new Error("Invalid question");
  }

  // generate proper answer here, for now we just return a dummy answer
  // if a problem occurs here, we can throw an error and it will be handled in the UI
  const answer = "yes, this is a response from the chat model.";

  const userMessage = await saveMessage(conversationId, "user", question);
  const chatMessage = await saveMessage(conversationId, "chat", answer);
  return [userMessage, chatMessage];
}

async function saveMessage(
  conversationID: string,
  userRole: string,
  content: string,
): Promise<Message> {
  const messageCreate: MessageCreate = {
    conversationId: conversationID,
    userRole: userRole,
    content: content,
  };

  const messageID = await MessageService.createMessage(messageCreate);
  return await MessageService.getMessageById(messageID);
}
