"use client";

import { FormEvent, useMemo, useState } from "react";
import { ChatFront } from "@/lib/front/ChatFront";
import { ConversationFront } from "@/lib/front/ConversationFront";
import { MessageFront } from "@/lib/front/MessageFront";
import { Conversation } from "@/lib/schema/Conversation";
import { Message } from "@/lib/schema/Message";
import { Pencil } from "lucide-react";

export default function ChatPage() {
  const [usernameInput, setUsernameInput] = useState("");
  const [activeUsername, setActiveUsername] = useState<string | null>(null);
  const [activeUserId, setActiveUserId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);
  const [messagesMap, setMessagesMap] = useState<Record<string, Message[]>>({});
  const [messageInput, setMessageInput] = useState("");
  const [loadingSession, setLoadingSession] = useState(false);
  const [loadingConversations, setLoadingConversations] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);
  const [creatingConversation, setCreatingConversation] = useState(false);
  const [updatingConversationId, setUpdatingConversationId] = useState<
    string | null
  >(null);
  const [newConversationTitle, setNewConversationTitle] = useState("");
  const [error, setError] = useState<string | null>(null);

  const isChatReady = useMemo(
    () => Boolean(activeUsername && activeUserId),
    [activeUsername, activeUserId],
  );
  const selectedMessages = useMemo(() => {
    if (!selectedConversationId) return [];
    return messagesMap[selectedConversationId] ?? [];
  }, [messagesMap, selectedConversationId]);

  const handleStartChat = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedUsername = usernameInput.trim();
    if (!trimmedUsername) {
      setError("Please enter a username.");
      return;
    }

    setLoadingSession(true);
    setError(null);
    try {
      const session = await ChatFront.initializeSession(trimmedUsername);
      setLoadingConversations(true);
      const userConversations = await ConversationFront.getByUserId(
        session.userId,
      );
      const sortedConversations = [...userConversations].sort((a, b) => {
        const aTime = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
        const bTime = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
        return bTime - aTime;
      });

      setActiveUsername(session.username);
      setActiveUserId(session.userId);
      setConversations(sortedConversations);
      setSelectedConversationId(session.conversationId);
      setMessagesMap({
        [session.conversationId]: session.messages,
      });
      setUsernameInput(session.username);
    } catch (sessionError) {
      console.error(sessionError);
      setError("Failed to load chat session.");
    } finally {
      setLoadingConversations(false);
      setLoadingSession(false);
    }
  };

  const handleSendMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedConversationId) return;

    const trimmedMessage = messageInput.trim();
    if (!trimmedMessage) return;

    setSendingMessage(true);
    setError(null);
    setMessageInput("");

    try {
      const createdMessages = await ChatFront.sendMessage(
        selectedConversationId,
        trimmedMessage,
      );
      setMessagesMap((currentMessagesMap) => ({
        ...currentMessagesMap,
        [selectedConversationId]: [
          ...(currentMessagesMap[selectedConversationId] ?? []),
          ...createdMessages,
        ],
      }));
    } catch (sendError) {
      console.error(sendError);
      setError("Failed to send message.");
      setMessageInput(trimmedMessage);
    } finally {
      setSendingMessage(false);
    }
  };

  const handleSwitchUser = () => {
    setActiveUsername(null);
    setActiveUserId(null);
    setConversations([]);
    setSelectedConversationId(null);
    setMessagesMap({});
    setMessageInput("");
    setError(null);
  };

  const handleSelectConversation = async (conversationId: string) => {
    if (conversationId === selectedConversationId) return;

    setSelectedConversationId(conversationId);
    setLoadingMessages(true);
    setError(null);
    try {
      if (messagesMap[conversationId]) {
        setLoadingMessages(false);
        return;
      }

      const loadedMessages =
        await MessageFront.getByConversationId(conversationId);
      const sortedMessages = [...loadedMessages].sort((a, b) => {
        const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return aTime - bTime;
      });
      setMessagesMap((currentMessagesMap) => ({
        ...currentMessagesMap,
        [conversationId]: sortedMessages,
      }));
    } catch (messagesError) {
      console.error(messagesError);
      setError("Failed to load messages for this conversation.");
      setMessagesMap((currentMessagesMap) => ({
        ...currentMessagesMap,
        [conversationId]: [],
      }));
    } finally {
      setLoadingMessages(false);
    }
  };

  const handleCreateConversation = async () => {
    if (!activeUserId) return;

    const trimmedTitle = newConversationTitle.trim();
    if (!trimmedTitle) {
      setError("Please enter a title for the new conversation.");
      return;
    }

    setCreatingConversation(true);
    setError(null);
    try {
      const createdConversationId = await ConversationFront.create({
        userId: activeUserId,
        title: trimmedTitle,
      });
      const createdConversation = await ConversationFront.getById(
        createdConversationId,
      );

      setConversations((currentConversations) => [
        createdConversation,
        ...currentConversations,
      ]);
      setSelectedConversationId(createdConversation._id);
      setMessagesMap((currentMessagesMap) => ({
        ...currentMessagesMap,
        [createdConversation._id]: [],
      }));
      setMessageInput("");
      setNewConversationTitle("");
    } catch (createError) {
      console.error(createError);
      setError("Failed to create a new conversation.");
    } finally {
      setCreatingConversation(false);
    }
  };

  const handleRenameConversation = async (conversation: Conversation) => {
    const nextTitle = window.prompt(
      "Enter a new title for this conversation",
      conversation.title,
    );
    if (nextTitle === null) return;

    const trimmedTitle = nextTitle.trim();
    if (!trimmedTitle) {
      setError("Conversation title cannot be empty.");
      return;
    }
    if (trimmedTitle === conversation.title) return;

    setUpdatingConversationId(conversation._id);
    setError(null);
    try {
      await ConversationFront.update(conversation._id, { title: trimmedTitle });
      setConversations((currentConversations) =>
        currentConversations.map((item) =>
          item._id === conversation._id
            ? { ...item, title: trimmedTitle }
            : item,
        ),
      );
    } catch (renameError) {
      console.error(renameError);
      setError("Failed to rename conversation.");
    } finally {
      setUpdatingConversationId(null);
    }
  };

  if (!isChatReady) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-10">
        <section className="mx-auto w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-2xl font-semibold text-slate-900">Chatbot</h1>
          <p className="mt-2 text-sm text-slate-600">
            Enter your username to open your conversation.
          </p>
          <form className="mt-6 space-y-4" onSubmit={handleStartChat}>
            <label
              className="block text-sm font-medium text-slate-700"
              htmlFor="username"
            >
              Username
            </label>
            <input
              id="username"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-500 focus:ring-2"
              placeholder="e.g. simon"
              value={usernameInput}
              onChange={(event) => setUsernameInput(event.target.value)}
              disabled={loadingSession}
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
              disabled={loadingSession}
            >
              {loadingSession ? "Opening..." : "Start chat"}
            </button>
          </form>
          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6">
      <section className="mx-auto flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Signed in as
            </p>
            <p className="text-sm font-semibold text-slate-900">
              {activeUsername}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSwitchUser}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Change username
          </button>
        </header>

        <div className="flex flex-1 overflow-hidden">
          <aside className="w-full max-w-xs border-r border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <p className="text-sm font-semibold text-slate-900">
                Conversations
              </p>
            </div>
            <div className="space-y-2 border-b border-slate-200 p-3">
              <input
                type="text"
                value={newConversationTitle}
                onChange={(event) =>
                  setNewConversationTitle(event.target.value)
                }
                placeholder="New conversation title"
                className="w-full rounded-md border border-slate-300 px-2 py-1.5 text-sm text-slate-900 outline-none ring-blue-500 focus:ring-2"
                disabled={creatingConversation}
              />
              <button
                type="button"
                onClick={handleCreateConversation}
                className="w-full rounded-md bg-blue-600 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                disabled={creatingConversation}
              >
                {creatingConversation ? "Creating..." : "Create"}
              </button>
            </div>
            <div className="max-h-full overflow-y-auto p-2">
              {loadingConversations ? (
                <p className="px-2 py-3 text-sm text-slate-500">
                  Loading conversations...
                </p>
              ) : conversations.length === 0 ? (
                <p className="px-2 py-3 text-sm text-slate-500">
                  No conversations found.
                </p>
              ) : (
                conversations.map((conversation) => (
                  <div
                    key={conversation._id}
                    className={`mb-1 flex items-center gap-2 rounded-md px-2 py-2 ${
                      selectedConversationId === conversation._id
                        ? "bg-blue-100"
                        : "hover:bg-slate-100"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => handleSelectConversation(conversation._id)}
                      className={`flex-1 rounded-md px-1 py-1 text-left text-sm ${
                        selectedConversationId === conversation._id
                          ? "text-blue-800"
                          : "text-slate-700"
                      }`}
                    >
                      {conversation.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRenameConversation(conversation)}
                      className="rounded-md bg-amber-100 p-1.5 text-amber-700 hover:bg-amber-200 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400"
                      disabled={updatingConversationId === conversation._id}
                      aria-label="Rename conversation"
                    >
                      {updatingConversationId === conversation._id
                        ? "..."
                        : <Pencil className="h-4 w-4" />}
                    </button>
                  </div>
                ))
              )}
            </div>
          </aside>

          <div className="flex flex-1 flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-4">
              {loadingMessages ? (
                <p className="text-sm text-slate-500">Loading messages...</p>
              ) : selectedMessages.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No messages yet. Send one to begin.
                </p>
              ) : (
                selectedMessages.map((message) => {
                  const isHuman = message.userRole === "human";
                  return (
                    <div
                      key={message._id}
                      className={`flex ${isHuman ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-3 py-2 text-sm ${
                          isHuman
                            ? "bg-blue-600 text-white"
                            : "bg-white text-slate-900 border border-slate-200"
                        }`}
                      >
                        {message.content}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <form
              onSubmit={handleSendMessage}
              className="flex items-center gap-2 border-t border-slate-200 p-3"
            >
              <input
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 outline-none ring-blue-500 focus:ring-2"
                placeholder="Write a message..."
                value={messageInput}
                onChange={(event) => setMessageInput(event.target.value)}
                disabled={sendingMessage || !selectedConversationId}
              />
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400"
                disabled={sendingMessage || !selectedConversationId}
              >
                {sendingMessage ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
        {error ? (
          <p className="px-3 pb-3 text-sm text-red-600">{error}</p>
        ) : null}
      </section>
    </main>
  );
}
