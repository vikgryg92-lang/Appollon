# Appollon Telegram Clone - Backend Integration Contracts

## API Contracts

### Authentication Endpoints
- **POST /api/auth/login** - Phone number login
  - Input: `{ phoneNumber: string }`
  - Output: `{ success: boolean, sessionId?: string, error?: string }`

- **POST /api/auth/verify** - Verify SMS code
  - Input: `{ phoneNumber: string, code: string, sessionId: string }`
  - Output: `{ success: boolean, user?: User, token?: string, error?: string }`

- **POST /api/auth/logout** - User logout
  - Headers: `Authorization: Bearer {token}`
  - Output: `{ success: boolean }`

### Chat Management Endpoints
- **GET /api/chats** - Get user's chats
  - Headers: `Authorization: Bearer {token}`
  - Output: `{ chats: Chat[] }`

- **POST /api/chats** - Create new chat
  - Input: `{ participantIds: string[], type: "private" | "group", name?: string }`
  - Output: `{ chat: Chat }`

- **GET /api/chats/{chatId}/messages** - Get chat messages
  - Query: `?limit=50&offset=0`
  - Output: `{ messages: Message[] }`

- **POST /api/chats/{chatId}/messages** - Send message
  - Input: `{ content: string, type: "text" | "image" | "file" | "voice" }`
  - Output: `{ message: Message }`

- **PUT /api/messages/{messageId}** - Edit message
  - Input: `{ content: string }`
  - Output: `{ message: Message }`

- **DELETE /api/messages/{messageId}** - Delete message
  - Output: `{ success: boolean }`

### User Management Endpoints
- **GET /api/users/me** - Get current user profile
  - Headers: `Authorization: Bearer {token}`
  - Output: `{ user: User }`

- **PUT /api/users/me** - Update user profile
  - Input: `{ firstName?: string, lastName?: string, username?: string, avatar?: string }`
  - Output: `{ user: User }`

- **GET /api/contacts** - Get user contacts
  - Output: `{ contacts: Contact[] }`

- **POST /api/contacts** - Add contact
  - Input: `{ phoneNumber: string }`
  - Output: `{ contact: Contact }`

### WebSocket Events
- **message_received** - New message in chat
- **message_status_updated** - Message delivery/read status
- **user_typing** - User typing indicator
- **user_online_status** - Online/offline status changes

## Data Models

### User
```typescript
interface User {
  id: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  username?: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen: string;
  createdAt: string;
}
```

### Chat
```typescript
interface Chat {
  id: string;
  name: string;
  type: "private" | "group";
  participants: string[]; // User IDs
  avatar?: string;
  lastMessage?: string;
  lastMessageTime: string;
  unreadCount: number;
  createdAt: string;
  updatedAt: string;
}
```

### Message
```typescript
interface Message {
  id: string;
  chatId: string;
  senderId: string;
  content: string;
  type: "text" | "image" | "file" | "voice";
  status: "sent" | "delivered" | "read";
  timestamp: string;
  edited?: boolean;
  editedAt?: string;
}
```

### Contact
```typescript
interface Contact {
  id: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  username?: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen: string;
}
```

## Mock Data to Replace

### In mockData.js:
- `mockData.contacts` → Replace with real contacts from `/api/contacts`
- `mockData.chats` → Replace with real chats from `/api/chats` 
- `mockData.messages` → Replace with real messages from `/api/chats/{chatId}/messages`

### In AuthContext:
- `login()` function mock → Replace with real API calls to `/api/auth/login` and `/api/auth/verify`
- Mock user data → Replace with real user from `/api/users/me`

### In ChatContext:
- All mock operations → Replace with real API calls
- Local state management → Integrate with WebSocket for real-time updates

## Backend Implementation Plan

1. **Database Schema Setup**
   - Users table
   - Chats table
   - Messages table
   - Chat participants junction table
   - Contacts table

2. **Authentication System**
   - Phone number verification with SMS
   - JWT token generation and validation
   - Session management

3. **Real-time Communication**
   - WebSocket implementation for live messaging
   - Typing indicators
   - Online status tracking
   - Message delivery confirmations

4. **File Upload System**
   - Image uploads for avatars and messages
   - File sharing functionality
   - Voice message recording and playback

5. **Multi-language Support**
   - Backend translations for error messages
   - Locale-specific formatting

## Frontend Integration Steps

1. **API Service Layer**
   - Create `src/services/api.js` for HTTP requests
   - Create `src/services/websocket.js` for real-time features
   - Implement authentication token management

2. **Context Updates**
   - Update `AuthContext` to use real authentication API
   - Update `ChatContext` to use real chat APIs and WebSocket
   - Add error handling and loading states

3. **Component Updates**
   - Replace mock data calls with real API calls
   - Add loading spinners and error states
   - Implement file upload functionality

4. **Real-time Features**
   - Integrate WebSocket for live messaging
   - Add typing indicators
   - Implement online status updates
   - Add message delivery status

This contract ensures seamless transition from mock data to full backend functionality while maintaining the current frontend interface and user experience.