import clientPromise from "@/lib/MongoDB";
import {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "@/lib/schema/Category";

class CategoryModel {

  private static async getCategoryCollection() {
    const client = await clientPromise;
    return client.db().collection<Category>("categories");
  }

  static async createCategory(category: CategoryCreate) {
    const collection = await CategoryModel.getCategoryCollection();
    const now = new Date();
    const result = await collection.insertOne({
      ...category,
      createdAt: now,
      updatedAt: now,
    });
    return result.insertedId.toString();
  }

  static async getCategories() {
    const collection = await CategoryModel.getCategoryCollection();
    return collection.find().toArray();
  }

  static async getCategoryById(id: string) {
    const collection = await CategoryModel.getCategoryCollection();
    return collection.findOne({ _id: id });
  }

  static async updateCategory(id: string, updates: Partial<CategoryUpdate>) {
    const collection = await CategoryModel.getCategoryCollection();
    const now = new Date();
    await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
  }

  static async deleteCategory(id: string) {
    const collection = await CategoryModel.getCategoryCollection();
    await collection.deleteOne({ _id: id });
  }
}
