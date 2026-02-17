import { describe, it, expect, beforeEach } from "vitest";
import { ConversationService } from "@/lib/service/ConversationService";
import { ConversationModel } from "@/lib/model/ConversationModel";
import { UserModel } from "@/lib/model/UserModel";

describe("ConversationService (integration)", () => {
  let testUserId: string;

  // Clean DB & create fresh user before each test
  beforeEach(async () => {
    // Clean conversations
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

    // Create fresh test user
    testUserId = await UserModel.createUser({
      username: "Test User",
      role: "human",
    });
  });

  // -------------------------
  // CREATE
  // -------------------------
  describe("createConversation", () => {
    it("should create a conversation for existing user", async () => {
      const id = await ConversationService.createConversation({
        userId: testUserId,
        title: "Test Conversation",
      });

      expect(id).toBeDefined();

      const conversation =
        await ConversationService.getConversationById(id);

      expect(conversation.title).toBe("Test Conversation");
      expect(conversation.userId).toBe(testUserId);
    });

    it("should throw if user does not exist", async () => {
      await expect(
        ConversationService.createConversation({
          userId: "USER-NOT-FOUND",
          title: "Invalid",
        }),
      ).rejects.toThrow("User does not exist");
    });
  });

  // -------------------------
  // GET BY USER ID
  // -------------------------
  describe("getConversationsByUserId", () => {
    it("should return all conversations for a user", async () => {
      await ConversationService.createConversation({
        userId: testUserId,
        title: "Conv1",
      });

      await ConversationService.createConversation({
        userId: testUserId,
        title: "Conv2",
      });

      const conversations =
        await ConversationService.getConversationsByUserId(testUserId);

      expect(conversations.length).toBe(2);
      expect(conversations.map(c => c.title)).toContain("Conv1");
      expect(conversations.map(c => c.title)).toContain("Conv2");
    });

    it("should throw if user not found", async () => {
      await expect(
        ConversationService.getConversationsByUserId("USER-UNKNOWN"),
      ).rejects.toThrow("User not found");
    });
  });

  // -------------------------
  // GET BY ID
  // -------------------------
  describe("getConversationById", () => {
    it("should return a conversation if found", async () => {
      const id = await ConversationService.createConversation({
        userId: testUserId,
        title: "FindMe",
      });

      const conversation =
        await ConversationService.getConversationById(id);

      expect(conversation._id).toBe(id);
      expect(conversation.title).toBe("FindMe");
    });

    it("should throw if conversation not found", async () => {
      await expect(
        ConversationService.getConversationById("CONV-UNKNOWN"),
      ).rejects.toThrow("Conversation not found");
    });
  });

  // -------------------------
  // UPDATE
  // -------------------------
  describe("updateConversation", () => {
    it("should update conversation successfully", async () => {
      const id = await ConversationService.createConversation({
        userId: testUserId,
        title: "Old Title",
      });

      await ConversationService.updateConversation(id, {
        title: "New Title",
      });

      const updated =
        await ConversationService.getConversationById(id);

      expect(updated.title).toBe("New Title");
    });

    it("should throw if no updates provided", async () => {
      const id = await ConversationService.createConversation({
        userId: testUserId,
        title: "No Update",
      });

      await expect(
        ConversationService.updateConversation(id, {}),
      ).rejects.toThrow("No updates provided");
    });

    it("should throw if update fails (non-existing conversation)", async () => {
      await expect(
        ConversationService.updateConversation("CONV-NOT-FOUND", {
          title: "DoesNotMatter",
        }),
      ).rejects.toThrow("Failed to update conversation");
    });
  });

  // -------------------------
  // DELETE
  // -------------------------
  describe("deleteConversation", () => {
    it("should delete conversation successfully", async () => {
      const id = await ConversationService.createConversation({
        userId: testUserId,
        title: "DeleteMe",
      });

      await ConversationService.deleteConversation(id);

      await expect(
        ConversationService.getConversationById(id),
      ).rejects.toThrow("Conversation not found");
    });

    it("should throw if conversation not found", async () => {
      await expect(
        ConversationService.deleteConversation("CONV-UNKNOWN"),
      ).rejects.toThrow("Conversation not found");
    });
  });
});
