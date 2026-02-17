"use server";

import { UserService } from "../service/UserService";
import { userCreateSchema } from "../schema/User";

// CREATE
export async function createUser(input: unknown) {
  const parsed = userCreateSchema.parse(input);
  return await UserService.createUser(parsed);
}

// GET ALL
export async function getUsers() {
  return await UserService.getUsers();
}

// GET BY ID
export async function getUserById(id: string) {
  if (!id) throw new Error("User id is required");
  return await UserService.getUserById(id);
}

// GET BY USERNAME
export async function getUserByUsername(username: string) {
  if (!username) throw new Error("Username is required");
  return await UserService.getUserByUserName(username);
}

// DELETE
export async function deleteUser(id: string) {
  if (!id) throw new Error("User id is required");
  return await UserService.deleteUser(id);
}