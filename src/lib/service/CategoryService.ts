import { CategoryModel } from "@/lib/model/CategoryModel";
import {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "@/lib/schema/Category";

// This is basically just a pass-through to the model, but it allows us to add any
// additional business logic in the future without changing the API routes that use this service
export class CategoryService {
  static async createCategory(category: CategoryCreate) {
    const existing = await CategoryModel.getCategoryById(category.categoryName);
    if (existing) {
      throw new Error("Category name already exists");
    }

    const categoryId = await CategoryModel.createCategory(category);
    if (!categoryId) {
      throw new Error("Failed to create category");
    }

    return categoryId;
  }

  static async getCategories() {
    return CategoryModel.getCategories();
  }

  static async getCategoryById(id: string) {
    return CategoryModel.getCategoryById(id);
  }

  static async updateCategory(id: string, updates: Partial<CategoryUpdate>) {
  

  if (Object.keys(updates).length === 0) {
    throw new Error("No fields provided for update");
  }

  return CategoryModel.updateCategory(id, updates);
}

  static async deleteCategory(id: string) {

    const existing = await CategoryModel.getCategoryById(id);
    if (!existing) {
      throw new Error("Category not found");
    }

    
    return CategoryModel.deleteCategory(id);
  }
}
