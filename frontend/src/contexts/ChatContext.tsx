import { createContext, useContext, useState, ReactNode } from 'react'

export interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: Date
  read: boolean
}

export interface Conversation {
  id: string
  participants: {
    id: string
    name: string
    avatar?: string
    online: boolean
  }[]
  messages: Message[]
  lastMessage?: Message
  unreadCount: number
}

interface ChatContextType {
  conversations: Conversation[]
  activeConversation: string | null
  setActiveConversation: (id: string | null) => void
  sendMessage: (conversationId: string, content: string) => void
  markAsRead: (conversationId: string) => void
  totalUnread: number
}

const ChatContext = createContext<ChatContextType | undefined>(undefined)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      participants: [
        { id: '1', name: 'Sarah Johnson', avatar: '', online: true },
        { id: 'me', name: 'Me', avatar: '', online: true },
      ],
      messages: [
        {
          id: '1',
          senderId: '1',
          senderName: 'Sarah Johnson',
          content: 'Hey! I saw your product review video',
          timestamp: new Date(Date.now() - 3600000),
          read: true,
        },
        {
          id: '2',
          senderId: 'me',
          senderName: 'Me',
          content: 'Thanks! Which product are you interested in?',
          timestamp: new Date(Date.now() - 3000000),
          read: true,
        },
        {
          id: '3',
          senderId: '1',
          senderName: 'Sarah Johnson',
          content: 'The wireless headphones! Are they worth it?',
          timestamp: new Date(Date.now() - 1800000),
          read: false,
        },
      ],
      unreadCount: 1,
    },
    {
      id: '2',
      participants: [
        { id: '2', name: 'Mike Chen', avatar: '', online: false },
        { id: 'me', name: 'Me', avatar: '', online: true },
      ],
      messages: [
        {
          id: '4',
          senderId: '2',
          senderName: 'Mike Chen',
          content: 'Do you ship internationally?',
          timestamp: new Date(Date.now() - 7200000),
          read: false,
        },
      ],
      unreadCount: 1,
    },
  ])

  const [activeConversation, setActiveConversation] = useState<string | null>(null)

  const totalUnread = conversations.reduce((sum, conv) => sum + conv.unreadCount, 0)

  const sendMessage = (conversationId: string, content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      senderName: 'Me',
      content,
      timestamp: new Date(),
      read: true,
    }

    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastMessage: newMessage,
            }
          : conv
      )
    )

    // Simulate response
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: conversationId,
        senderName: conversations.find(c => c.id === conversationId)?.participants[0].name || 'User',
        content: 'Thanks for your message! I\'ll get back to you soon.',
        timestamp: new Date(),
        read: false,
      }

      setConversations(prev =>
        prev.map(conv =>
          conv.id === conversationId
            ? {
                ...conv,
                messages: [...conv.messages, response],
                lastMessage: response,
                unreadCount: conv.unreadCount + 1,
              }
            : conv
        )
      )
    }, 2000)
  }

  const markAsRead = (conversationId: string) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: conv.messages.map(msg => ({ ...msg, read: true })),
              unreadCount: 0,
            }
          : conv
      )
    )
  }

  return (
    <ChatContext.Provider value={{
      conversations,
      activeConversation,
      setActiveConversation,
      sendMessage,
      markAsRead,
      totalUnread,
    }}>
      {children}
    </ChatContext.Provider>
  )
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within ChatProvider')
  }
  return context
}
