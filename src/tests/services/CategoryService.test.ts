import { describe, it, expect, beforeEach } from "vitest";
import { CategoryService } from "@/lib/service/CategoryService";
import { CategoryModel } from "@/lib/model/CategoryModel";
// import { Category } from "@/lib/schema/Category";

describe("CategoryService (integration)", () => {
  // Optional: clean database before each test
  beforeEach(async () => {
    const categories = await CategoryModel.getCategories();
    for (const category of categories) {
      await CategoryModel.deleteCategory(category._id);
    }
  });

  // -------------------------
  // CREATE
  // -------------------------
  describe("createCategory", () => {
    it("should create a new category", async () => {
      const id = await CategoryService.createCategory({
        categoryName: "TestCategory",
        description: "Test description",
      });

      expect(id).toBeDefined();

      const created = await CategoryService.getCategoryById(id);
      expect(created.categoryName).toBe("TestCategory");
      expect(created.description).toBe("Test description");
    });
  });

  // -------------------------
  // GET ALL
  // -------------------------
  describe("getCategories", () => {
    it("should return all categories", async () => {
      await CategoryService.createCategory({
        categoryName: "Cat1",
      });

      await CategoryService.createCategory({
        categoryName: "Cat2",
      });

      const categories = await CategoryService.getCategories();

      expect(categories.length).toBe(2);
      expect(categories.map((c) => c.categoryName)).toContain("Cat1");
      expect(categories.map((c) => c.categoryName)).toContain("Cat2");
    });
  });

  // -------------------------
  // GET BY ID
  // -------------------------
  describe("getCategoryById", () => {
    it("should return a category if found", async () => {
      const id = await CategoryService.createCategory({
        categoryName: "FindMe",
      });

      const category = await CategoryService.getCategoryById(id);

      expect(category._id).toBe(id);
      expect(category.categoryName).toBe("FindMe");
    });

    it("should throw if category not found", async () => {
      await expect(
        CategoryService.getCategoryById("CAT-DOES-NOT-EXIST"),
      ).rejects.toThrow("Category not found");
    });
  });

  // -------------------------
  // UPDATE
  // -------------------------
  describe("updateCategory", () => {
    it("should update category successfully", async () => {
      const id = await CategoryService.createCategory({
        categoryName: "OldName",
      });

      await CategoryService.updateCategory(id, {
        categoryName: "NewName",
      });

      const updated = await CategoryService.getCategoryById(id);

      expect(updated.categoryName).toBe("NewName");
    });

    it("should throw if no fields provided", async () => {
      const id = await CategoryService.createCategory({
        categoryName: "NoUpdate",
      });

      await expect(CategoryService.updateCategory(id, {})).rejects.toThrow(
        "No fields provided for update",
      );
    });

    it("should throw if updating non-existing category", async () => {
      await expect(
        CategoryService.updateCategory("CAT-NOT-FOUND", {
          categoryName: "DoesNotMatter",
        }),
      ).rejects.toThrow("Failed to update category");
    });
  });

  // -------------------------
  // DELETE
  // -------------------------
  describe("deleteCategory", () => {
    it("should delete category successfully", async () => {
      const id = await CategoryService.createCategory({
        categoryName: "DeleteMe",
      });

      await CategoryService.deleteCategory(id);

      await expect(CategoryService.getCategoryById(id)).rejects.toThrow(
        "Category not found",
      );
    });

    it("should throw if category not found", async () => {
      await expect(
        CategoryService.deleteCategory("CAT-UNKNOWN"),
      ).rejects.toThrow("Category not found");
    });
  });
});
