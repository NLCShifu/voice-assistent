import clientPromise from "@/lib/MongoDB";
import {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "@/lib/schema/Category";
import { v4 as uuid } from "uuid";

export class CategoryModel {
  private static async getCategoryCollection(): Promise<
    import("mongodb").Collection<Category>
  > {
    const client = await clientPromise;
    return client.db().collection<Category>("categories");
  }

  static async createCategory(category: CategoryCreate): Promise<string> {
    const collection = await CategoryModel.getCategoryCollection();
    const now = new Date();

    const id = `cat_${uuid()}`; // custom string id with prefix

    const result = await collection.insertOne({
      _id: id,
      ...category,
      createdAt: now,
      updatedAt: now,
    });

    return id; // return the same id we generated
  }

  static async getCategories(): Promise<Category[]> {
    const collection = await CategoryModel.getCategoryCollection();
    return collection.find().toArray();
  }

  static async getCategoryById(id: string): Promise<Category | null> {
    const collection = await CategoryModel.getCategoryCollection();
    return collection.findOne({ _id: id });
  }

  static async updateCategory(
    id: string,
    updates: Partial<CategoryUpdate>,
  ): Promise<void> {
    const collection = await CategoryModel.getCategoryCollection();
    const now = new Date();
    await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
  }

  static async deleteCategory(id: string): Promise<void> {
    const collection = await CategoryModel.getCategoryCollection();
    await collection.deleteOne({ _id: id });
  }
}
