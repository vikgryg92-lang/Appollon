export const mockData = {
  contacts: [
    {
      id: "contact-1",
      firstName: "Alice",
      lastName: "Johnson",
      username: "alice_j",
      phoneNumber: "+1234567890",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b589?w=150&h=150&fit=crop&crop=face",
      isOnline: true,
      lastSeen: new Date().toISOString()
    },
    {
      id: "contact-2", 
      firstName: "Bob",
      lastName: "Smith",
      username: "bobsmith",
      phoneNumber: "+1234567891",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 30).toISOString() // 30 mins ago
    },
    {
      id: "contact-3",
      firstName: "Emma",
      lastName: "Wilson",
      username: "emmaw", 
      phoneNumber: "+1234567892",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      isOnline: true,
      lastSeen: new Date().toISOString()
    },
    {
      id: "contact-4",
      firstName: "David",
      lastName: "Brown",
      username: "davidb",
      phoneNumber: "+1234567893", 
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() // 2 hours ago
    },
    {
      id: "contact-5",
      firstName: "Sarah",
      lastName: "Davis",
      username: "sarahd",
      phoneNumber: "+1234567894",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face",
      isOnline: true,
      lastSeen: new Date().toISOString()
    }
  ],

  chats: [
    {
      id: "chat-1",
      name: "Alice Johnson", 
      type: "private",
      participants: ["current-user", "contact-1"],
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b589?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Hey! How are you doing?",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5).toISOString(), // 5 mins ago
      unreadCount: 2,
      isOnline: true,
      lastSeen: new Date().toISOString()
    },
    {
      id: "chat-2",
      name: "Project Team",
      type: "group",
      participants: ["current-user", "contact-2", "contact-3", "contact-4"],
      avatar: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=150&h=150&fit=crop&crop=center", 
      lastMessage: "Bob: The meeting is scheduled for tomorrow",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
      unreadCount: 0,
      membersCount: 4
    },
    {
      id: "chat-3", 
      name: "Emma Wilson",
      type: "private",
      participants: ["current-user", "contact-3"],
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Thanks for the help! 😊",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
      unreadCount: 0,
      isOnline: true,
      lastSeen: new Date().toISOString()
    },
    {
      id: "chat-4",
      name: "Family",
      type: "group", 
      participants: ["current-user", "contact-4", "contact-5"],
      avatar: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=150&h=150&fit=crop&crop=center",
      lastMessage: "Sarah: Can't wait to see everyone!",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(), // 6 hours ago
      unreadCount: 1,
      membersCount: 3
    },
    {
      id: "chat-5",
      name: "David Brown",
      type: "private",
      participants: ["current-user", "contact-4"],
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Sure, let's catch up later",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
      unreadCount: 0,
      isOnline: false,
      lastSeen: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString()
    }
  ],

  messages: [
    // Chat 1 messages (Alice Johnson)
    {
      id: "msg-1",
      chatId: "chat-1", 
      senderId: "contact-1",
      content: "Hey! How are you doing?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
      status: "read"
    },
    {
      id: "msg-2",
      chatId: "chat-1",
      senderId: "contact-1", 
      content: "I wanted to ask you about the weekend plans",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
      status: "read"
    },
    {
      id: "msg-3",
      chatId: "chat-1",
      senderId: "current-user",
      content: "I'm doing great! Thanks for asking 😊",
      type: "text", 
      timestamp: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
      status: "read"
    },
    {
      id: "msg-4",
      chatId: "chat-1",
      senderId: "current-user",
      content: "What did you have in mind for the weekend?",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 1).toISOString(), 
      status: "delivered"
    },

    // Chat 2 messages (Project Team)
    {
      id: "msg-5", 
      chatId: "chat-2",
      senderId: "contact-2",
      content: "Good morning everyone!",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: "read"
    },
    {
      id: "msg-6",
      chatId: "chat-2",
      senderId: "contact-3",
      content: "Morning! Ready for today's presentation?", 
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      status: "read"
    },
    {
      id: "msg-7",
      chatId: "chat-2",
      senderId: "contact-2",
      content: "The meeting is scheduled for tomorrow",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      status: "read"
    },

    // Chat 3 messages (Emma Wilson)
    {
      id: "msg-8",
      chatId: "chat-3",
      senderId: "current-user", 
      content: "No problem! Always happy to help",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      status: "read"
    },
    {
      id: "msg-9",
      chatId: "chat-3",
      senderId: "contact-3",
      content: "Thanks for the help! 😊",
      type: "text",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      status: "read"
    }
  ]
};