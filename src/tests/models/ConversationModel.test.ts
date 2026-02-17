import { describe, it, expect } from "vitest";
import { ConversationModel } from "@/lib/model/ConversationModel";
import { ConversationCreate } from "@/lib/schema/Conversation";



describe("ConversationModel", () => {
  it("should create a conversation", async () => {
    const conversation: ConversationCreate = { userId: "user1", title: "Chat 1" };
    const id = await ConversationModel.createConversation(conversation);
    expect(typeof id).toBe("string");

    const conversations = await ConversationModel.getConversationsByUserId("user1");
    expect(conversations.length).toBe(1);
    expect(conversations[0].title).toBe("Chat 1");
  });

  it("should get conversation by id", async () => {
    const conversation: ConversationCreate = { userId: "user2", title: "Chat 2" };
    const id = await ConversationModel.createConversation(conversation);

    const fetched = await ConversationModel.getConversationById(id);
    expect(fetched).not.toBeNull();
    expect(fetched?.title).toBe("Chat 2");
  });

  it("should update a conversation", async () => {
    const conversation: ConversationCreate = { userId: "user3", title: "Chat 3" };
    const id = await ConversationModel.createConversation(conversation);

    const updated = await ConversationModel.updateConversation(id, { title: "Updated Chat 3" });
    expect(updated).toBe(true);

    const fetched = await ConversationModel.getConversationById(id);
    expect(fetched?.title).toBe("Updated Chat 3");
  });

  it("should delete a conversation", async () => {
    const conversation: ConversationCreate = { userId: "user4", title: "Chat 4" };
    const id = await ConversationModel.createConversation(conversation);

    const deleted = await ConversationModel.deleteConversation(id);
    expect(deleted).toBe(true);

    const fetched = await ConversationModel.getConversationById(id);
    expect(fetched).toBeNull();
  });
});