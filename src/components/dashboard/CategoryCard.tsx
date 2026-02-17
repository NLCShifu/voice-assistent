// components/dashboard/CategoryCard.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { Category, CategoryUpdate } from "@/lib/schema/Category";
import { Save, Trash2, X } from "lucide-react";

interface CategoryCardProps {
  category: Category;
  onUpdate: (id: string, updates: Partial<CategoryUpdate>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function CategoryCard({
  category,
  onUpdate,
  onDelete,
}: CategoryCardProps) {
  const initialInfo = useMemo(() => category.description ?? "", [category.description]);
  const [information, setInformation] = useState(initialInfo);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setInformation(initialInfo);
  }, [initialInfo]);

  const isDirty = information !== initialInfo;

  const handleSave = async () => {
    if (!category._id) {
      console.error("Category ID is missing");
      return;
    }
    if (!isDirty) return;

    setIsSaving(true);
    try {
      await onUpdate(category._id, {
        description: information,
      });
    } catch (error) {
      console.error("Failed to save:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setInformation(initialInfo);
  };

  const handleDelete = async () => {
    if (!category._id) return;
    await onDelete(category._id);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            {category.categoryName}
          </h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSave}
              disabled={!isDirty || isSaving || !category._id}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>
            <button
              onClick={handleCancel}
              disabled={!isDirty || isSaving}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
            <button
              onClick={handleDelete}
              disabled={isSaving || !category._id}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-red-100 hover:bg-red-200 rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          </div>
        </div>

        <label className="block text-xs font-medium uppercase tracking-wide text-gray-500 mb-2">
          Information for guests
        </label>
        <textarea
          value={information}
          onChange={(e) => setInformation(e.target.value)}
          rows={5}
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y"
          placeholder="Add details for this category, such as timings, policies, prices, or contact details."
        />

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
