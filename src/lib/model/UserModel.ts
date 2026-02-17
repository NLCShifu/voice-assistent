import clientPromise from "../MongoDB";
import { User, UserCreate, UserSchema } from "../schema/User";

export class UserModel {
  static async getUserCollection(): Promise<
    import("mongodb").Collection<User>
  > {
    const client = await clientPromise;
    return client.db().collection<User>("users");
  }

  static async createUser(user: UserCreate): Promise<string> {
    const collection = await this.getUserCollection();
    // parse through Zod to apply defaults
    const fullUser = UserSchema.parse({
      ...user,
    });

    const result = await collection.insertOne(fullUser);

    return result.insertedId.toString();
  }

  static async getUsers(): Promise<User[]> {
    const collection = await this.getUserCollection();
    return collection.find({}).toArray();
  }

  static async getUserByUserName(userName: string): Promise<User | null> {
    const collection = await this.getUserCollection();
    return collection.findOne({ username: userName });
  }

  static async getUserById(id: string): Promise<User | null> {
    const collection = await this.getUserCollection();
    return collection.findOne({ _id: id });
  }

  static async getUserRole(userName: string): Promise<string | undefined> {
    const user = await this.getUserByUserName(userName);
    return user?.role;
  }

  static async deleteUser(id: string): Promise<boolean> {
    const collection = await this.getUserCollection();
    const result = await collection.deleteOne({ _id: id })
    return result.deletedCount > 0;
  }
}
