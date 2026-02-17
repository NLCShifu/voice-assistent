// components/dashboard/ConversationList.tsx
"use client";

import { MessageCircle, User } from "lucide-react";

export interface ConversationItem {
  id: string;
  guestName: string;
  title: string;
  lastMessage?: string;
  lastActivityAt?: Date | string;
}

interface ConversationListProps {
  conversations: ConversationItem[];
  loading?: boolean;
  selectedConversationId?: string;
  onSelectConversation?: (conversation: ConversationItem) => void;
}

export default function ConversationList({
  conversations,
  loading = false,
  selectedConversationId,
  onSelectConversation,
}: ConversationListProps) {
  const parseDate = (value?: Date | string) => {
    if (!value) return undefined;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12 bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
        <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No conversations yet
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Guest conversations will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="divide-y divide-gray-200">
        {conversations.map((conversation) => {
          const lastActivityDate = parseDate(conversation.lastActivityAt);
          return (
          <div
            key={conversation.id}
            className={`p-6 transition-colors cursor-pointer ${
              selectedConversationId === conversation.id
                ? "bg-blue-50"
                : "hover:bg-gray-50"
            }`}
            onClick={() => onSelectConversation?.(conversation)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">
                      {conversation.guestName}
                    </h3>
                    {lastActivityDate && (
                      <span className="text-xs text-gray-500">
                        {formatDate(lastActivityDate)}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mb-2">{conversation.title}</p>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage ?? "No messages in this conversation yet."}
                  </p>
                </div>
              </div>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
