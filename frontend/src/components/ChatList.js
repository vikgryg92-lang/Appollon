import React from "react";
import { useChat } from "../contexts/ChatContext";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Search, Plus } from "lucide-react";
import { formatTime } from "../utils/timeUtils";
import "./ChatList.css";

const ChatList = () => {
  const { chats, activeChat, setActiveChat, searchQuery, setSearchQuery } = useChat();
  const { t } = useLanguage();

  const handleChatClick = (chatId) => {
    setActiveChat(chatId);
  };

  const truncateMessage = (message, maxLength = 35) => {
    if (!message) return "";
    return message.length > maxLength ? message.substring(0, maxLength) + "..." : message;
  };

  return (
    <div className="chat-list">
      <div className="chat-list-header">
        <div className="search-container">
          <div className="search-input-wrapper">
            <Search className="search-icon" />
            <Input
              type="text"
              placeholder={t("search")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>
      </div>

      <div className="chat-list-content">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${activeChat === chat.id ? "active" : ""}`}
            onClick={() => handleChatClick(chat.id)}
          >
            <div className="chat-avatar-container">
              <Avatar className="chat-avatar">
                <AvatarImage src={chat.avatar} alt={chat.name} />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
                  {chat.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {chat.type === "private" && chat.isOnline && (
                <div className="online-indicator" />
              )}
            </div>

            <div className="chat-content">
              <div className="chat-header">
                <h3 className="chat-name">{chat.name}</h3>
                <span className="chat-time">
                  {formatTime(chat.lastMessageTime)}
                </span>
              </div>
              
              <div className="chat-preview">
                <p className="chat-message">
                  {truncateMessage(chat.lastMessage)}
                </p>
                {chat.unreadCount > 0 && (
                  <Badge className="unread-badge">
                    {chat.unreadCount > 99 ? "99+" : chat.unreadCount}
                  </Badge>
                )}
              </div>
              
              {chat.type === "group" && (
                <div className="group-info">
                  <span className="member-count">{chat.membersCount} members</span>
                </div>
              )}
            </div>
          </div>
        ))}
        
        {chats.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">
              <Plus className="w-8 h-8" />
            </div>
            <p className="empty-text">{t("newMessage")}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatList;