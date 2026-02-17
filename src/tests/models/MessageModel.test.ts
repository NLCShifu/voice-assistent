import { describe, it, expect } from "vitest";
import { MessageModel } from "@/lib/model/MessageModel";
import { Message, MessageCreate, MessageUpdate } from "@/lib/schema/Message";

let messageCreate: MessageCreate;
let createdMessageId: string;
let updatedMessage: MessageUpdate;

describe("MessageModel", () => {
  beforeAll(async () => {
    messageCreate = {
      conversationId: "conv1",
      userRole: "human",
      content: "Hello, this is a test message.",
    };
    createdMessageId = await MessageModel.createMessage(messageCreate);
  });

  it("should create a message", async () => {
    expect(typeof createdMessageId).toBe("string");
  });

  it("should get the messages given a conversation id", async () => {
    const messages = await MessageModel.getMessagesByConversationId("conv1");
    expect(messages.length).toBe(1);
    expect(messages[0].content).toBe(messageCreate.content);
    expect(messages[0].userRole).toBe(messageCreate.userRole);
  });

  it("should get a message given an id", async () => {
    const message = await MessageModel.getMessageById(createdMessageId);
    expect(message?.content).toBe(messageCreate.content);
    expect(message?.userRole).toBe(messageCreate.userRole);
  });

  it("should update a message", async () => {
    updatedMessage = {
      content: "This is an updated message.",
      userRole: "chat",
    };
    await MessageModel.updateMessage(createdMessageId, updatedMessage);
    const updatedMessageResult =
      await MessageModel.getMessageById(createdMessageId);
    expect(updatedMessageResult?.content).toBe(updatedMessage.content);
    expect(updatedMessageResult?.userRole).toBe(updatedMessage.userRole);
  });
});
