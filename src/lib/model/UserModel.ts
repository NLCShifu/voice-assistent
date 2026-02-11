import clientPromise from "../MongoDB";
import { User } from "../schema/User";

class UserModel {
  static async getUserCollection() {
    const client = await clientPromise;
    return client.db().collection<User>("users");
  }
}
