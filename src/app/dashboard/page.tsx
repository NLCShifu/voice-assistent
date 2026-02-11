// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { CategoryFront } from "@/lib/front/CategoryFront";
import { Category, CategoryCreate } from "@/lib/schema/Category";
import CategoryList from "@/components/dashboard/CategoryList";
import ConversationList from "@/components/dashboard/ConversationList";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"categories" | "conversations">(
    "categories"
  );

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const data = await CategoryFront.getAll();
      setCategories(data);
    } catch (error) {
      console.error("Failed to load categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCategory = async () => {
    const newCategory: CategoryCreate = {
      categoryName: "New Category",
      description: "",
    };

    try {
      await CategoryFront.create(newCategory);
      await loadCategories();
    } catch (error) {
      console.error("Failed to create category:", error);
    }
  };

  const handleUpdateCategory = async (
    id: string,
    updates: Partial<Category>
  ) => {
    try {
      await CategoryFront.update(id, updates);
      await loadCategories();
    } catch (error) {
      console.error("Failed to update category:", error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;

    try {
      await CategoryFront.delete(id);
      await loadCategories();
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-6">
            <h1 className="text-3xl font-bold text-gray-900">
              Hotel Management Dashboard
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Manage categories and guest conversations
            </p>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab("categories")}
              className={`${
                activeTab === "categories"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Categories
            </button>
            <button
              onClick={() => setActiveTab("conversations")}
              className={`${
                activeTab === "conversations"
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Conversations
            </button>
          </nav>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "categories" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-gray-900">
                  Information Categories
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Manage hotel information by category
                </p>
              </div>
              <button
                onClick={handleCreateCategory}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <CategoryList
                categories={categories}
                onUpdate={handleUpdateCategory}
                onDelete={handleDeleteCategory}
              />
            )}
          </div>
        )}

        {activeTab === "conversations" && (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-900">
                Guest Conversations
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                View and manage conversations with guests
              </p>
            </div>
            <ConversationList />
          </div>
        )}
      </main>
    </div>
  );
}