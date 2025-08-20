import React, { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useChat } from "../contexts/ChatContext";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { 
  Phone, 
  Video, 
  MoreVertical, 
  Send, 
  Paperclip, 
  Mic,
  Smile,
  Check,
  CheckCheck
} from "lucide-react";
import { formatMessageTime, formatLastSeen } from "../utils/timeUtils";
import "./ChatWindow.css";

const ChatWindow = () => {
  const { chatId } = useParams();
  const { 
    chats, 
    activeChat, 
    getChatMessages, 
    sendMessage, 
    markAsRead,
    isTyping 
  } = useChat();
  const { t } = useLanguage();
  
  const [messageText, setMessageText] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const currentChatId = chatId || activeChat;
  const currentChat = chats.find(chat => chat.id === currentChatId);
  const messages = getChatMessages(currentChatId);

  useEffect(() => {
    if (currentChat && currentChat.unreadCount > 0) {
      markAsRead(currentChatId);
    }
  }, [currentChatId, currentChat, markAsRead]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (!messageText.trim() || !currentChatId) return;
    
    sendMessage(currentChatId, messageText.trim());
    setMessageText("");
    inputRef.current?.focus();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getMessageStatus = (message) => {
    if (message.senderId !== "current-user") return null;
    
    switch (message.status) {
      case "sent":
        return <Check className="w-3 h-3 text-gray-400" />;
      case "delivered":
        return <CheckCheck className="w-3 h-3 text-gray-400" />;
      case "read":
        return <CheckCheck className="w-3 h-3 text-blue-500" />;
      default:
        return null;
    }
  };

  if (!currentChat) {
    return (
      <div className="chat-window-empty">
        <div className="empty-state">
          <div className="empty-icon">
            <Send className="w-16 h-16" />
          </div>
          <h2 className="empty-title">{t("appName")}</h2>
          <p className="empty-subtitle">Select a chat to start messaging</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-info">
          <Avatar className="chat-header-avatar">
            <AvatarImage src={currentChat.avatar} alt={currentChat.name} />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white">
              {currentChat.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="chat-header-details">
            <h2 className="chat-header-name">{currentChat.name}</h2>
            <p className="chat-header-status">
              {currentChat.type === "group" ? (
                `${currentChat.membersCount} members`
              ) : isTyping[currentChatId] ? (
                <span className="typing-indicator">{t("typing")}</span>
              ) : currentChat.isOnline ? (
                <span className="online-status">{t("online")}</span>
              ) : (
                formatLastSeen(currentChat.lastSeen, t)
              )}
            </p>
          </div>
        </div>

        <div className="chat-header-actions">
          <Button variant="ghost" size="sm" className="header-action">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="header-action">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="header-action">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="messages-container">
        <div className="messages-list">
          {messages.map((message, index) => {
            const isOwn = message.senderId === "current-user";
            const showAvatar = !isOwn && (index === 0 || messages[index - 1].senderId !== message.senderId);
            const showTime = index === messages.length - 1 || 
                           messages[index + 1].senderId !== message.senderId ||
                           new Date(messages[index + 1].timestamp).getTime() - new Date(message.timestamp).getTime() > 300000; // 5 minutes

            return (
              <div
                key={message.id}
                className={`message-wrapper ${isOwn ? "own" : "other"}`}
              >
                {!isOwn && showAvatar && (
                  <Avatar className="message-avatar">
                    <AvatarImage 
                      src={currentChat.participants?.find(p => p === message.senderId)?.avatar} 
                      alt="Sender" 
                    />
                    <AvatarFallback className="bg-gradient-to-br from-gray-400 to-gray-600 text-white text-sm">
                      {message.senderId[0].toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`message ${isOwn ? "message-own" : "message-other"}`}>
                  <div className="message-content">
                    {message.content}
                    {message.edited && (
                      <span className="message-edited">{t("edited")}</span>
                    )}
                  </div>
                  
                  {showTime && (
                    <div className="message-meta">
                      <span className="message-time">
                        {formatMessageTime(message.timestamp)}
                      </span>
                      {getMessageStatus(message)}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="message-input-container">
        <div className="message-input-wrapper">
          <Button variant="ghost" size="sm" className="input-action">
            <Paperclip className="w-5 h-5" />
          </Button>

          <Input
            ref={inputRef}
            type="text"
            placeholder={t("typeMessage")}
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyPress={handleKeyPress}
            className="message-input"
          />

          <Button variant="ghost" size="sm" className="input-action">
            <Smile className="w-5 h-5" />
          </Button>

          {messageText.trim() ? (
            <Button 
              onClick={handleSendMessage}
              size="sm"
              className="send-button"
            >
              <Send className="w-4 h-4" />
            </Button>
          ) : (
            <Button 
              variant="ghost" 
              size="sm" 
              className={`mic-button ${isRecording ? "recording" : ""}`}
              onMouseDown={() => setIsRecording(true)}
              onMouseUp={() => setIsRecording(false)}
              onMouseLeave={() => setIsRecording(false)}
            >
              <Mic className="w-5 h-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;