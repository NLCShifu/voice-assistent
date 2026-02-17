"use client";

import { MessageCircle } from "lucide-react";
import { Message } from "@/lib/schema/Message";

interface ConversationThreadProps {
  guestName: string;
  title: string;
  messages: Message[];
  loading?: boolean;
  onBack?: () => void;
}

export default function ConversationThread({
  guestName,
  title,
  messages,
  loading = false,
  onBack,
}: ConversationThreadProps) {
  const formatDate = (value?: Date | string) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 h-full">
      <div className="px-4 py-3 border-b border-gray-200">
        {onBack && (
          <button
            onClick={onBack}
            className="text-sm text-blue-600 hover:text-blue-700 mb-2 lg:hidden"
          >
            Back to conversations
          </button>
        )}
        <h3 className="text-base font-semibold text-gray-900">{guestName}</h3>
        <p className="text-xs text-gray-500">{title}</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-12 px-6">
          <MessageCircle className="mx-auto h-10 w-10 text-gray-400" />
          <p className="mt-3 text-sm text-gray-500">
            No messages yet in this conversation.
          </p>
        </div>
      ) : (
        <div className="p-4 space-y-3 max-h-[560px] overflow-y-auto">
          {messages.map((message) => {
            const isGuest = message.userRole === "human";
            return (
              <div
                key={message._id}
                className={`flex ${isGuest ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-3 py-2 ${
                    isGuest
                      ? "bg-gray-100 text-gray-900"
                      : "bg-blue-600 text-white"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p
                    className={`mt-1 text-[11px] ${
                      isGuest ? "text-gray-500" : "text-blue-100"
                    }`}
                  >
                    {formatDate(message.createdAt)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
