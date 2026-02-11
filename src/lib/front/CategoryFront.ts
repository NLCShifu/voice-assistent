// lib/front/CategoryFront.ts

import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "@/lib/action/CategoryAction";

import {
  Category,
  CategoryCreate,
  CategoryUpdate,
} from "@/lib/schema/Category";

export class CategoryFront {
  static async create(category: CategoryCreate): Promise<string> {
    return await createCategory(category);
  }

  static async getAll(): Promise<Category[]> {
    return await getCategories();
  }

//   static async getById(id: string): Promise<Category> {
//     return await getCategoryById(id);
//   }

  static async update(
    id: string,
    updates: Partial<CategoryUpdate>,
  ): Promise<void> {
    await updateCategory(id, updates);
  }

  static async delete(id: string): Promise<void> {
    await deleteCategory(id);
  }


}
