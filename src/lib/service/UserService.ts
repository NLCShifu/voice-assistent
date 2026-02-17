import { UserModel } from "@/lib/model/UserModel";
import { User, UserCreate } from "../schema/User";

// This is basically just a pass-through to the model, but it allows us to add any
// additional business logic in the future without changing the API routes that use this service

// Didnt use zod here I assumed that the validation will be done in the controller layer and this service
// will just handle the business logic and data access.
export class UserService {
  static async createUser(user: UserCreate): Promise<string> {
    // here no two users can have the same username
    const existingUser = await UserModel.getUserByUserName(user.username);
    if (existingUser) {
      throw new Error("Username already exists");
    }

    const userId = await UserModel.createUser(user);
    if (!userId) {
      throw new Error("Failed to create user");
    }
    return userId;
  }

  static async getUsers(): Promise<User[]> {
    return await UserModel.getUsers();
  }

  static async getUserByUserName(userName: string): Promise<User> {
    const user = await UserModel.getUserByUserName(userName);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  static async getUserById(id: string): Promise<User> {
    const user = await UserModel.getUserById(id);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }

  static async getUserRole(userName: string): Promise<string> {
    const role = await UserModel.getUserRole(userName);

    if (!role) {
      throw new Error("User not found or role not assigned");
    }

    return role;
  }

  static async deleteUser(id: string): Promise<void> {
    const user = await UserModel.getUserById(id);
    if (!user) {
      throw new Error("User not found");
    }

    const deleted = await UserModel.deleteUser(id);
    if (!deleted) {
      throw new Error("Failed to delete user");
    }
  }
}
