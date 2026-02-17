import { CategoryModel } from "@/lib/model/CategoryModel";
import {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "@/lib/schema/Category";

// This is basically just a pass-through to the model, but it allows us to add any
// additional business logic in the future without changing the API routes that use this service

// Didnt use zod here I assumed that the validation will be done in the controller layer and this service
// will just handle the business logic and data access.
export class CategoryService {
  static async createCategory(category: CategoryCreate) {
    const categoryId = await CategoryModel.createCategory(category);
    if (!categoryId) {
      throw new Error("Failed to create category");
    }

    return categoryId;
  }

  static async getCategories() {
    return CategoryModel.getCategories();
  }

  static async getCategoryById(id: string): Promise<Category> {
    const category = await CategoryModel.getCategoryById(id);
    if (!category) {
      throw new Error("Category not found");
    }
    return category;
  }

  static async updateCategory(
    id: string,
    updates: Partial<CategoryUpdate>,
  ): Promise<void> {
    if (Object.keys(updates).length === 0) {
      throw new Error("No fields provided for update");
    }

    const result = await CategoryModel.updateCategory(id, updates);
    if (!result) {
      throw new Error("Failed to update category");
    }
  }

  static async deleteCategory(id: string): Promise<void> {
    const existing = await CategoryModel.getCategoryById(id);
    if (!existing) {
      throw new Error("Category not found");
    }

    const result = await CategoryModel.deleteCategory(id);
    if (!result) {
      throw new Error("Failed to delete category");
    }
  }
}
