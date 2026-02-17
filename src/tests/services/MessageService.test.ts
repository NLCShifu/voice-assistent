import { describe, it, expect, beforeEach } from "vitest";
import { MessageService } from "@/lib/service/MessageService";
import { MessageModel } from "@/lib/model/MessageModel";
import { ConversationModel } from "@/lib/model/ConversationModel";
import { UserModel } from "@/lib/model/UserModel";

describe("MessageService (integration)", () => {
  let userId: string;
  let conversationId: string;

  beforeEach(async () => {
    // --- Clean messages ---
    const conversations = await ConversationModel.getAllConversations?.();
    if (conversations) {
      for (const conv of conversations) {
        const messages =
          await MessageModel.getMessagesByConversationId(conv._id);
        for (const msg of messages) {
          await MessageModel.deleteMessage(msg._id);
        }
      }
    }

    // --- Clean conversations ---
    const users = await UserModel.getUsers?.();
    if (users) {
      for (const user of users) {
        const conversations =
          await ConversationModel.getConversationsByUserId(user._id);
        for (const conv of conversations) {
          await ConversationModel.deleteConversation(conv._id);
        }
        await UserModel.deleteUser?.(user._id);
      }
    }

    // --- Create fresh user ---
    userId = await UserModel.createUser({
      username: "Test User",
      role: "human",
    });

    // --- Create fresh conversation ---
    conversationId = await ConversationModel.createConversation({
      userId,
      title: "Test Conversation",
    });
  });

  // -------------------------
  // CREATE
  // -------------------------
  describe("createMessage", () => {
    it("should create a message in an existing conversation", async () => {
      const id = await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "Hello world",
      });

      expect(id).toBeDefined();

      const message = await MessageService.getMessageById(id);

      expect(message.content).toBe("Hello world");
      expect(message.conversationId).toBe(conversationId);
      expect(message.userRole).toBe("human");
    });

    it("should throw if conversation does not exist", async () => {
      await expect(
        MessageService.createMessage({
          conversationId: "CONV-UNKNOWN",
          userRole: "human",
          content: "Invalid",
        }),
      ).rejects.toThrow("Conversation does not exist");
    });
  });

  // -------------------------
  // GET BY CONVERSATION
  // -------------------------
  describe("getMessagesByConversationId", () => {
    it("should return all messages for a conversation", async () => {
      await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "Message 1",
      });

      await MessageService.createMessage({
        conversationId,
        userRole: "chat",
        content: "Message 2",
      });

      const messages =
        await MessageService.getMessagesByConversationId(conversationId);

      expect(messages.length).toBe(2);
      expect(messages.map(m => m.content)).toContain("Message 1");
      expect(messages.map(m => m.content)).toContain("Message 2");
    });

    it("should throw if conversation does not exist", async () => {
      await expect(
        MessageService.getMessagesByConversationId("CONV-UNKNOWN"),
      ).rejects.toThrow("Conversation does not exist");
    });
  });

  // -------------------------
  // GET BY ID
  // -------------------------
  describe("getMessageById", () => {
    it("should return message if found", async () => {
      const id = await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "Find me",
      });

      const message = await MessageService.getMessageById(id);

      expect(message._id).toBe(id);
      expect(message.content).toBe("Find me");
    });

    it("should throw if message not found", async () => {
      await expect(
        MessageService.getMessageById("MSG-UNKNOWN"),
      ).rejects.toThrow("Message not found");
    });
  });

  // -------------------------
  // UPDATE
  // -------------------------
  describe("updateMessage", () => {
    it("should update message successfully", async () => {
      const id = await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "Old content",
      });

      await MessageService.updateMessage(id, {
        content: "Updated content",
      });

      const updated = await MessageService.getMessageById(id);

      expect(updated.content).toBe("Updated content");
    });

    it("should throw if no updates provided", async () => {
      const id = await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "No update",
      });

      await expect(
        MessageService.updateMessage(id, {}),
      ).rejects.toThrow("No updates provided");
    });

    it("should throw if update fails (non-existing message)", async () => {
      await expect(
        MessageService.updateMessage("MSG-NOT-FOUND", {
          content: "DoesNotMatter",
        }),
      ).rejects.toThrow("Failed to update message");
    });
  });

  // -------------------------
  // DELETE
  // -------------------------
  describe("deleteMessage", () => {
    it("should delete message successfully", async () => {
      const id = await MessageService.createMessage({
        conversationId,
        userRole: "human",
        content: "Delete me",
      });

      await MessageService.deleteMessage(id);

      await expect(
        MessageService.getMessageById(id),
      ).rejects.toThrow("Message not found");
    });

    it("should throw if message not found", async () => {
      await expect(
        MessageService.deleteMessage("MSG-UNKNOWN"),
      ).rejects.toThrow("Message not found");
    });
  });
});
