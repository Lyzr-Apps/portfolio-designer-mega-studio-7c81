'use client'

import React, { useState, useRef, useEffect } from 'react'
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi'
import { callAIAgent } from '@/lib/aiAgent'

const AGENT_ID = '69a2a34896ed232cfb0c7d1b'

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
  sources?: string[]
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: "Hello! I'm Himangshu's portfolio assistant. Ask me anything about his work, skills, or design process.",
    },
  ])
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const handleSend = async () => {
    const msg = input.trim()
    if (!msg || loading) return

    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: msg }])
    setLoading(true)

    try {
      const result = await callAIAgent(msg, AGENT_ID)
      if (result.success) {
        const answer =
          result?.response?.result?.answer ||
          result?.response?.message ||
          'I could not find an answer to that question.'
        const sources = Array.isArray(result?.response?.result?.sources)
          ? result.response.result.sources
          : []
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: answer, sources },
        ])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: result?.error || 'Something went wrong. Please try again.',
          },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'A network error occurred. Please try again.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat bubble */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-24 right-6 z-40 w-12 h-12 bg-primary text-primary-foreground flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105"
          aria-label="Open chat"
        >
          <FiMessageCircle className="w-5 h-5" />
          {/* Subtle pulse */}
          <span className="absolute inset-0 bg-primary animate-ping opacity-20" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-40 w-[340px] sm:w-[380px] bg-card border border-border shadow-xl flex flex-col" style={{ maxHeight: '500px' }}>
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] text-foreground font-normal">
                Ask about my work
              </h3>
              <p className="text-[10px] text-muted-foreground font-light mt-0.5">
                Portfolio Assistant
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="p-1 text-muted-foreground hover:text-foreground transition-colors duration-200"
              aria-label="Close chat"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4" style={{ maxHeight: '340px' }}>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 text-xs font-light leading-[1.7] ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`}
                >
                  {msg.content}
                  {Array.isArray(msg.sources) && msg.sources.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border/40">
                      <span className="text-[10px] uppercase tracking-[0.1em] opacity-60">
                        Sources:
                      </span>
                      {msg.sources.map((src, si) => (
                        <p key={si} className="text-[10px] opacity-60 mt-0.5 truncate">
                          {src}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-secondary px-4 py-3 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="border-t border-border px-4 py-3 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a question..."
              disabled={loading}
              className="flex-1 bg-transparent text-xs text-foreground font-light placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="p-2 text-primary hover:text-primary/80 disabled:opacity-30 transition-colors duration-200"
              aria-label="Send message"
            >
              <FiSend className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
