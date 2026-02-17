import { ConversationFront } from "@/lib/front/ConversationFront";
import { MessageFront } from "@/lib/front/MessageFront";
import { UserFront } from "@/lib/front/UserFront";
import { ConversationCreate } from "@/lib/schema/Conversation";
import { MessageCreate } from "@/lib/schema/Message";
import { UserCreate } from "@/lib/schema/User";

type SeedConversation = {
  user: UserCreate;
  conversation: Omit<ConversationCreate, "userId">;
  messages: Omit<MessageCreate, "conversationId">[];
};

export const predefinedConversations: SeedConversation[] = [
  {
    user: {
      username: "Emma Johnson",
      role: "human",
    },
    conversation: {
      title: "Check-in and early arrival",
    },
    messages: [
      {
        userRole: "human",
        content: "Hi, I will arrive around 10:30 AM. Can I check in early?",
      },
      {
        userRole: "chat",
        content:
          "Early check-in depends on room availability, but we can store your luggage if needed.",
      },
      {
        userRole: "human",
        content: "Thanks for letting me know!",
      },
      {
        userRole: "chat",
        content: "You're welcome! Let us know if you have any other questions.",
      },
      {
        userRole: "human",
        content: "Actually, can you also recommend some nearby attractions?",
      },
      {
        userRole: "chat",
        content:
          "Sure! The city museum and central park are both within walking distance.",
      },
    ],
  },
  {
    user: {
      username: "Michael Chen",
      role: "human",
    },
    conversation: {
      title: "Parking and EV charging",
    },
    messages: [
      {
        userRole: "human",
        content: "Do you have onsite parking and EV charging stations?",
      },
      {
        userRole: "chat",
        content:
          "Yes, onsite parking is available. EV chargers are in level B2 and subject to availability.",
      },
    ],
  },
  {
    user: {
      username: "Sofia Martinez",
      role: "human",
    },
    conversation: {
      title: "Restaurant opening hours",
    },
    messages: [
      {
        userRole: "human",
        content: "What time does your restaurant close tonight?",
      },
      {
        userRole: "chat",
        content:
          "The restaurant serves dinner until 10:30 PM, and the bar closes at midnight.",
      },
    ],
  },
  {
    user: {
      username: "Sofia Martinez",
      role: "human",
    },
    conversation: {
      title: "Restaurant opening hours v2",
    },
    messages: [
      {
        userRole: "human",
        content: "What time does your bar close tonight?",
      },
      {
        userRole: "chat",
        content: "The the bar closes at midnight.",
      },
    ],
  },
];

export async function seedConversations() {
  try {
    const existingConversations = await ConversationFront.getAll();

    if (existingConversations.length > 0) {
      console.log("Conversations already exist, skipping seed.");
      return false;
    }

    const existingUsers = await UserFront.getUsers();
    const usersByUsername = new Map(
      existingUsers.map((user) => [user.username.trim().toLowerCase(), user]),
    );

    for (const seed of predefinedConversations) {
      const normalizedUsername = seed.user.username.trim().toLowerCase();
      const existingUser = usersByUsername.get(normalizedUsername);
      const userId = existingUser
        ? existingUser._id
        : await UserFront.createUser(seed.user);

      if (!existingUser) {
        const refreshedUser = await UserFront.getUserByUsername(
          seed.user.username,
        );
        usersByUsername.set(normalizedUsername, refreshedUser);
      }

      const conversationId = await ConversationFront.create({
        userId,
        title: seed.conversation.title,
      });

      for (const message of seed.messages) {
        await MessageFront.create({
          conversationId,
          userRole: message.userRole,
          content: message.content,
        });
      }
    }

    console.log("Conversations seeded successfully.");
    return true;
  } catch (error) {
    console.error("Failed to seed conversations:", error);
    return false;
  }
}
