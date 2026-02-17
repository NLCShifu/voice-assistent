import {
    createUser,
    deleteUser,
    getUserById,
    getUserByUsername,
    getUsers
} from '@/lib/action/UserAction';
import { User, UserCreate } from '@/lib/schema/User';


export class UserFront {
    static async createUser(user: UserCreate): Promise<string> {
        return await createUser(user);
    }

    static async deleteUser(userId: string): Promise<void> {
        await deleteUser(userId);
    }

    static async getUserById(userId: string): Promise<User> {
        return await getUserById(userId);
    }

    static async getUserByUsername(username: string): Promise<User> {
        return await getUserByUsername(username);
    }

    static async getUsers(): Promise<User[]> {
        return await getUsers();
    }

}
