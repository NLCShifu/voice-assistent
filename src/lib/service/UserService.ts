import { UserModel } from "@/lib/model/UserModel";
import { User,UserCreate, } from "../schema/User";


// Didnt use zod here I assumed that the validation will be done in the controller layer and this service will just handle the business logic and data access.
export class UserService {
  static async createUser(
    user: UserCreate
  ): Promise<string> {
    // 🔹 Business rule: username must be unique
    const existingUser = await UserModel.getUserByUserName(user.username);

    if (existingUser) {
      throw new Error("Username already exists");
    }

    return await UserModel.createUser(user);
  }

  static async getUserByUserName(userName: string): Promise<User | null> {
    return await UserModel.getUserByUserName(userName);
  }

  static async getUserById(id: string): Promise<User | null> {
    return await UserModel.getUserById(id);
  }

  static async getUserRole(userName: string): Promise<string | undefined> {
    const role = await UserModel.getUserRole(userName);

    if (!role) {
      throw new Error("User not found or role not assigned");
    }

    return role;
  }
}
