import { describe, it, expect } from "vitest";
import { CategoryModel } from "@/lib/model/CategoryModel";
import { CategoryCreate } from "@/lib/schema/Category";

describe("CategoryModel", () => {
  it("should create a category", async () => {
    const category: CategoryCreate = { categoryName: "Music" };
    const id = await CategoryModel.createCategory(category);
    expect(typeof id).toBe("string");

    const categories = await CategoryModel.getCategories();
    expect(categories.length).toBe(1);
    expect(categories[0].categoryName).toBe("Music");
  });

  it("should get category by id", async () => {
    const category: CategoryCreate = { categoryName: "Books" };
    const id = await CategoryModel.createCategory(category);

    const fetched = await CategoryModel.getCategoryById(id);
    expect(fetched).not.toBeNull();
    expect(fetched?.categoryName).toBe("Books");
  });

  it("should update a category", async () => {
    const category: CategoryCreate = { categoryName: "Movies" };
    const id = await CategoryModel.createCategory(category);

    const updated = await CategoryModel.updateCategory(id, {
      categoryName: "Films",
    });
    expect(updated).toBe(true);

    const fetched = await CategoryModel.getCategoryById(id);
    expect(fetched?.categoryName).toBe("Films");
  });

  it("should delete a category", async () => {
    const category: CategoryCreate = { categoryName: "Games" };
    const id = await CategoryModel.createCategory(category);

    const deleted = await CategoryModel.deleteCategory(id);
    expect(deleted).toBe(true);

    const fetched = await CategoryModel.getCategoryById(id);
    expect(fetched).toBeNull();
  });
});
