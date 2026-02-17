import clientPromise from "@/lib/MongoDB";
import {
  Category,
  CategoryCreate,
  categorySchema,
  CategoryUpdate,
} from "@/lib/schema/Category";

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

    // parse through Zod to apply defaults
    const fullCategory = categorySchema.parse({
      ...category,
      createdAt: now,
      updatedAt: now,
    });

    const result = await collection.insertOne(fullCategory);

    return result.insertedId.toString();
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
  ): Promise<boolean> {
    const collection = await CategoryModel.getCategoryCollection();
    const now = new Date();
    const result = await collection.updateOne(
      { _id: id },
      { $set: { ...updates, updatedAt: now } },
    );
    return result.matchedCount > 0;
  }

  static async deleteCategory(id: string): Promise<boolean> {
    const collection = await CategoryModel.getCategoryCollection();
    const result = await collection.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}
