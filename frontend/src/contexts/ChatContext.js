import React, { createContext, useContext, useState, useEffect } from "react";
import { mockData } from "../utils/mockData";

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [chats, setChats] = useState(mockData.chats);
  const [messages, setMessages] = useState(mockData.messages);
  const [contacts, setContacts] = useState(mockData.contacts);
  const [activeChat, setActiveChat] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isTyping, setIsTyping] = useState({});

  const sendMessage = (chatId, content, type = "text") => {
    const newMessage = {
      id: Date.now(),
      chatId,
      senderId: "current-user",
      content,
      type,
      timestamp: new Date().toISOString(),
      status: "sent"
    };

    setMessages(prev => [...prev, newMessage]);
    
    // Update chat last message
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { 
            ...chat, 
            lastMessage: content,
            lastMessageTime: new Date().toISOString(),
            unreadCount: 0
          }
        : chat
    ));

    // Simulate message delivery
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: "delivered" } : msg
      ));
    }, 1000);

    // Simulate read receipt
    setTimeout(() => {
      setMessages(prev => prev.map(msg => 
        msg.id === newMessage.id ? { ...msg, status: "read" } : msg
      ));
    }, 2000);
  };

  const deleteMessage = (messageId) => {
    setMessages(prev => prev.filter(msg => msg.id !== messageId));
  };

  const editMessage = (messageId, newContent) => {
    setMessages(prev => prev.map(msg => 
      msg.id === messageId 
        ? { ...msg, content: newContent, edited: true }
        : msg
    ));
  };

  const markAsRead = (chatId) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId ? { ...chat, unreadCount: 0 } : chat
    ));
  };

  const startTyping = (chatId, userId) => {
    setIsTyping(prev => ({ ...prev, [chatId]: userId }));
  };

  const stopTyping = (chatId) => {
    setIsTyping(prev => {
      const newTyping = { ...prev };
      delete newTyping[chatId];
      return newTyping;
    });
  };

  const getChatMessages = (chatId) => {
    return messages.filter(msg => msg.chatId === chatId)
                  .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  };

  const searchChats = (query) => {
    if (!query.trim()) return chats;
    
    const lowercaseQuery = query.toLowerCase();
    return chats.filter(chat => 
      chat.name.toLowerCase().includes(lowercaseQuery) ||
      chat.lastMessage?.toLowerCase().includes(lowercaseQuery)
    );
  };

  const createChat = (participantId) => {
    const participant = contacts.find(c => c.id === participantId);
    if (!participant) return;

    const existingChat = chats.find(chat => 
      chat.type === "private" && chat.participants.includes(participantId)
    );

    if (existingChat) {
      setActiveChat(existingChat.id);
      return existingChat.id;
    }

    const newChat = {
      id: `chat-${Date.now()}`,
      name: `${participant.firstName} ${participant.lastName}`.trim(),
      type: "private",
      participants: ["current-user", participantId],
      avatar: participant.avatar,
      lastMessage: null,
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0,
      isOnline: participant.isOnline,
      lastSeen: participant.lastSeen
    };

    setChats(prev => [newChat, ...prev]);
    setActiveChat(newChat.id);
    return newChat.id;
  };

  return (
    <ChatContext.Provider value={{
      chats: searchQuery ? searchChats(searchQuery) : chats,
      messages,
      contacts,
      activeChat,
      searchQuery,
      isTyping,
      setActiveChat,
      setSearchQuery,
      sendMessage,
      deleteMessage,
      editMessage,
      markAsRead,
      startTyping,
      stopTyping,
      getChatMessages,
      createChat
    }}>
      {children}
    </ChatContext.Provider>
  );
};