// components/dashboard/CategoryCard.tsx
"use client";

import { useState } from "react";
import { Category } from "@/lib/schema/Category";
import { Edit2, Trash2, Save, X } from "lucide-react";

interface CategoryCardProps {
  category: Category;
  onUpdate: (id: string, updates: Partial<Category>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function CategoryCard({
  category,
  onUpdate,
  onDelete,
}: CategoryCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCategory, setEditedCategory] = useState<Category>(category);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!category._id) {
      console.error("Category ID is missing");
      return;
    }

    setIsSaving(true);
    try {
      await onUpdate(category._id, {
        categoryName: editedCategory.categoryName,
        description: editedCategory.description,
      });
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to save:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setEditedCategory(category);
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (!category._id) {
      console.error("Category ID is missing");
      return;
    }
    await onDelete(category._id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          {isEditing ? (
            <input
              type="text"
              value={editedCategory.categoryName}
              onChange={(e) =>
                setEditedCategory({
                  ...editedCategory,
                  categoryName: e.target.value,
                })
              }
              className="text-lg font-semibold text-gray-900 border-b-2 border-blue-500 focus:outline-none flex-1 mr-4"
              placeholder="Category name"
            />
          ) : (
            <h3 className="text-lg font-semibold text-gray-900">
              {category.categoryName}
            </h3>
          )}

          <div className="flex space-x-2">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-md transition-colors disabled:opacity-50"
                  title="Save"
                >
                  <Save className="w-4 h-4" />
                </button>
                <button
                  onClick={handleCancel}
                  disabled={isSaving}
                  className="p-2 text-gray-600 hover:bg-gray-50 rounded-md transition-colors disabled:opacity-50"
                  title="Cancel"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                  title="Edit"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDelete}
                  disabled={!category._id}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Description */}
        {isEditing ? (
          <input
            type="text"
            value={editedCategory.description || ""}
            onChange={(e) =>
              setEditedCategory({
                ...editedCategory,
                description: e.target.value,
              })
            }
            className="text-sm text-gray-500 mb-4 border-b border-gray-300 focus:border-blue-500 focus:outline-none w-full"
            placeholder="Brief description"
          />
        ) : (
          category.description && (
            <p className="text-sm text-gray-500 mb-4">
              {category.description}
            </p>
          )
        )}


        {/* Timestamps */}
        {category.updatedAt && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-xs text-gray-400">
              Last updated:{" "}
              {new Date(category.updatedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}