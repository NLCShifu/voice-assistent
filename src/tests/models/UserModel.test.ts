import { describe, it, expect } from "vitest";
import { UserModel } from "@/lib/model/UserModel";
import { User, UserCreate } from "@/lib/schema/User";

let userHuman: UserCreate;
let userChat: UserCreate;
let user1: User | null;
let user2: User | null;
let idHuman: string;
let idChat: string;

describe("Usermodel", () => {
  beforeAll(async () => {
    userHuman = { username: "user1", role: "human" };
    userChat = { username: "user2", role: "chat" };
    idHuman = await UserModel.createUser(userHuman);
    idChat = await UserModel.createUser(userChat);
    user1 = await UserModel.getUserByUserName(userHuman.username);
    user2 = await UserModel.getUserByUserName(userChat.username);
  });

  it("should create a user", async () => {
    expect(typeof idHuman).toBe("string");
    expect(typeof idChat).toBe("string");
  });

  it("should get a user given a username", async () => {
    expect(user1?.username).toBe(userHuman.username);
    expect(user1?.role).toBe(userHuman.role);

    expect(user2?.username).toBe(userChat.username);
    expect(user2?.role).toBe(userChat.role);
  });

  it("should get a user given an id", async () => {
    expect(user1?.username).toBe(userHuman.username);
    expect(user1?.role).toBe(userHuman.role);

    expect(user2?.username).toBe(userChat.username);
    expect(user2?.role).toBe(userChat.role);
  });

  it("should get a user role given a username", async () => {
    const role1 = await UserModel.getUserRole(userHuman.username);
    expect(role1).toBe(userHuman.role);

    const role2 = await UserModel.getUserRole(userChat.username);
    expect(role2).toBe(userChat.role);
  });
});
