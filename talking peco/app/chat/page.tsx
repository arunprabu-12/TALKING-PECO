'use client'

import { AppWrapper } from '@/components/app-wrapper'
import { ChatInterface } from '@/components/chat-interface'

export default function ChatPage() {
  return (
    <AppWrapper title="Chat with Peco">
      <div className="space-y-6 h-full">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Chat with Peco</h1>
          <p className="text-muted-foreground">Share your thoughts and feelings with your emotional companion</p>
        </div>

        {/* Full Height Chat */}
        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20 overflow-hidden flex-1">
          <ChatInterface />
        </div>
      </div>
    </AppWrapper>
  )
}
