// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import { CategoryFront } from "@/lib/front/CategoryFront";
import { Category, CategoryCreate, CategoryUpdate } from "@/lib/schema/Category";
import { Message } from "@/lib/schema/Message";
import CategoryList from "@/components/dashboard/CategoryList";
import ConversationList, {
  ConversationItem,
} from "@/components/dashboard/ConversationList";
import ConversationThread from "@/components/dashboard/ConversationThread";
import { predefinedCategories } from "@/lib/utils/SeedCategories";
import { seedCategories } from "@/lib/utils/SeedCategories";
import { seedConversations } from "@/lib/utils/SeedConversations";
import { ConversationFront } from "@/lib/front/ConversationFront";
import { UserFront } from "@/lib/front/UserFront";
import { MessageFront } from "@/lib/front/MessageFront";
import { Plus } from "lucide-react";

export default function DashboardPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [conversations, setConversations] = useState<ConversationItem[]>([]);
  const [conversationLoading, setConversationLoading] = useState(true);
  const [selectedConversation, setSelectedConversation] =
    useState<ConversationItem | null>(null);
  const [selectedMessages, setSelectedMessages] = useState<Message[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const selectedConversationId = selectedConversation?.id;
  const [activeTab, setActiveTab] = useState<"categories" | "conversations">(
    "categories"
  );

  useEffect(() => {
    void loadCategories();
    void (async () => {
      await seedConversations();
      await loadConversations();
    })();
  }, []);

  const loadCategories = async () => {
    try {
      setCategoryLoading(true);
      await seedCategories();
      const loadedCategories = await CategoryFront.getAll();

      const predefinedOrder = new Map(
        predefinedCategories.map((category, index) => [
          category.categoryName.toLowerCase(),
          index,
        ])
      );

      const sortedCategories = [...loadedCategories].sort((a, b) => {
        const aOrder = predefinedOrder.get(a.categoryName.toLowerCase()) ?? 9999;
        const bOrder = predefinedOrder.get(b.categoryName.toLowerCase()) ?? 9999;
        return aOrder - bOrder;
      });

      setCategories(sortedCategories);
    } catch (error) {
      console.error("Failed to load categories:", error);
    } finally {
      setCategoryLoading(false);
    }
  };

  const handleCreateCategory = async () => {
    const categoryName = window.prompt("Enter category name");
    if (!categoryName) return;

    const trimmedName = categoryName.trim();
    if (!trimmedName) return;

    const categoryToCreate: CategoryCreate = {
      categoryName: trimmedName,
      description: "",
    };

    try {
      await CategoryFront.create(categoryToCreate);
      await loadCategories();
    } catch (error) {
      console.error("Failed to create category:", error);
    }
  };

  const loadConversations = async () => {
    try {
      setConversationLoading(true);
      const [allConversations, users] = await Promise.all([
        ConversationFront.getAll(),
        UserFront.getUsers(),
      ]);

      const usersById = new Map(users.map((user) => [user._id, user]));
      const conversationsWithLastMessage = await Promise.all(
        allConversations.map(async (conversation) => {
          const messages = await MessageFront.getByConversationId(conversation._id);
          const latestMessage = messages.reduce((latest, message) => {
            if (!latest) return message;

            const latestTime = latest.createdAt
              ? new Date(latest.createdAt).getTime()
              : 0;
            const currentTime = message.createdAt
              ? new Date(message.createdAt).getTime()
              : 0;

            return currentTime > latestTime ? message : latest;
          }, undefined as (typeof messages)[number] | undefined);

          const user = usersById.get(conversation.userId);
          const lastActivityAt =
            latestMessage?.createdAt ??
            conversation.updatedAt ??
            conversation.createdAt;

          return {
            id: conversation._id,
            guestName: user?.username ?? "Unknown guest",
            title: conversation.title,
            lastMessage: latestMessage?.content,
            lastActivityAt,
          } satisfies ConversationItem;
        })
      );

      const sortedConversations = conversationsWithLastMessage.sort((a, b) => {
        const aTime = a.lastActivityAt ? new Date(a.lastActivityAt).getTime() : 0;
        const bTime = b.lastActivityAt ? new Date(b.lastActivityAt).getTime() : 0;
        return bTime - aTime;
      });

      setConversations(sortedConversations);
      setSelectedConversation((current) => {
        if (!current) return sortedConversations[0] ?? null;
        const updated = sortedConversations.find((item) => item.id === current.id);
        return updated ?? sortedConversations[0] ?? null;
      });
    } catch (error) {
      console.error("Failed to load conversations:", error);
      setConversations([]);
    } finally {
      setConversationLoading(false);
    }
  };

  const handleSelectConversation = (conversation: ConversationItem) => {
    setSelectedConversation(conversation);
  };

  useEffect(() => {
    if (!selectedConversationId) {
      setSelectedMessages([]);
      return;
    }
    void (async () => {
      setMessagesLoading(true);
      try {
        const messages = await MessageFront.getByConversationId(selectedConversationId);
        const sortedMessages = [...messages].sort((a, b) => {
          const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
          const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
          return aTime - bTime;
        });
        setSelectedMessages(sortedMessages);
      } catch (error) {
        console.error("Failed to load conversation messages:", error);
        setSelectedMessages([]);
      } finally {
        setMessagesLoading(false);
      }
    })();
  }, [selectedConversationId]);

  const handleUpdateCategory = async (
    id: string,
    updates: Partial<CategoryUpdate>
  ) => {
    try {
      await CategoryFront.update(id, updates);
      setCategories((currentCategories) =>
        currentCategories.map((category) =>
          category._id === id ? { ...category, ...updates } : category
        )
      );
    } catch (error) {
      console.error("Failed to update category:", error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!window.confirm("Delete this category?")) return;

    try {
      await CategoryFront.delete(id);
      setCategories((currentCategories) =>
        currentCategories.filter((category) => category._id !== id)
      );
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
                  Update the information guests will receive for each predefined
                  category
                </p>
              </div>
              <button
                onClick={handleCreateCategory}
                className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Category
              </button>
            </div>

            {categoryLoading ? (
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
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div
                className={`lg:col-span-2 ${
                  selectedConversation ? "hidden lg:block" : "block"
                }`}
              >
                <ConversationList
                  conversations={conversations}
                  loading={conversationLoading}
                  selectedConversationId={selectedConversation?.id}
                  onSelectConversation={handleSelectConversation}
                />
              </div>
              <div
                className={`lg:col-span-3 ${
                  selectedConversation ? "block" : "hidden lg:block"
                }`}
              >
                {selectedConversation ? (
                  <ConversationThread
                    guestName={selectedConversation.guestName}
                    title={selectedConversation.title}
                    messages={selectedMessages}
                    loading={messagesLoading}
                    onBack={() => setSelectedConversation(null)}
                  />
                ) : (
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full flex items-center justify-center py-16 px-6 text-center text-sm text-gray-500">
                    Select a conversation to view all messages.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
