// components/dashboard/ConversationList.tsx
"use client";

import { MessageCircle, Clock, User } from "lucide-react";

export default function ConversationList() {
  // Placeholder data - will be replaced with actual conversation data
  const placeholderConversations = [
    {
      id: "1",
      guestName: "John Doe",
      roomNumber: "201",
      lastMessage: "Thank you for the information about check-in!",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 15), // 15 mins ago
      unreadCount: 2,
    },
    {
      id: "2",
      guestName: "Jane Smith",
      roomNumber: "305",
      lastMessage: "What time does the restaurant close?",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      unreadCount: 0,
    },
    {
      id: "3",
      guestName: "Mike Johnson",
      roomNumber: "412",
      lastMessage: "Could you send someone to help with the luggage?",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 3), // 3 hours ago
      unreadCount: 1,
    },
  ];

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    
    if (seconds < 60) return "Just now";
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Note: Uncomment when conversation functionality is implemented */}
      <div className="p-6 bg-yellow-50 border-b border-yellow-100">
        <p className="text-sm text-yellow-800">
          <strong>Note:</strong> Conversation functionality is currently under
          development. The list below shows placeholder data.
        </p>
      </div>

      <div className="divide-y divide-gray-200">
        {placeholderConversations.map((conversation) => (
          <div
            key={conversation.id}
            className="p-6 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                {/* Avatar */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-blue-600" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-gray-900">
                      {conversation.guestName}
                    </h3>
                    <span className="text-xs text-gray-500">
                      {getTimeAgo(conversation.lastMessageTime)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-2">
                    Room {conversation.roomNumber}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.lastMessage}
                  </p>
                </div>

                {/* Unread badge */}
                {conversation.unreadCount > 0 && (
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-blue-600 text-white text-xs font-medium rounded-full">
                      {conversation.unreadCount}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state - show this when there are no conversations */}
      {/* <div className="text-center py-12">
        <MessageCircle className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-2 text-sm font-medium text-gray-900">
          No conversations yet
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          Guest conversations will appear here.
        </p>
      </div> */}
    </div>
  );
}