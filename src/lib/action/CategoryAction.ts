"use server";

import { CategoryService } from "@/lib/service/CategoryService";
import {
  categoryCreateSchema,
  categoryUpdateSchema,
} from "@/lib/schema/Category";

// CREATE
export async function createCategory(input: unknown) {
  const parsed = categoryCreateSchema.parse(input);
  return await CategoryService.createCategory(parsed);
}

// GET ALL
export async function getCategories() {
  return await CategoryService.getCategories();
}

// GET BY ID
export async function getCategoryById(id: string) {
  if (!id) throw new Error("Category id is required");
  return await CategoryService.getCategoryById(id);
}

// UPDATE
export async function updateCategory(id: string, input: unknown) {
  if (!id) throw new Error("Category id is required");

  const parsed = categoryUpdateSchema.partial().parse(input);
  return await CategoryService.updateCategory(id, parsed);
}

// DELETE
export async function deleteCategory(id: string) {
  if (!id) throw new Error("Category id is required");
  return await CategoryService.deleteCategory(id);
}
