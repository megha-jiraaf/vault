import { useEffect, useRef } from 'react'
import { Trash2 } from 'lucide-react'

function VaultDoorIcon({ size = 24, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      {/* Outer circular frame */}
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
      {/* Inner circular door panel */}
      <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.2"/>
      {/* Combination dial ring */}
      <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.5"/>
      {/* Inner dial center */}
      <circle cx="12" cy="12" r="1.2" fill="currentColor"/>
      {/* Dial notches */}
      <line x1="12" y1="8.5" x2="12" y2="9.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="15" y1="10.3" x2="14.1" y2="10.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="15" y1="13.7" x2="14.1" y2="13.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="12" y1="15.5" x2="12" y2="14.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="9" y1="13.7" x2="9.9" y2="13.2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="9" y1="10.3" x2="9.9" y2="10.8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
      {/* Handle bar */}
      <rect x="17" y="11.2" width="2" height="1.6" rx="0.8" fill="currentColor"/>
    </svg>
  )
}
import MessageBubble from './MessageBubble.jsx'
import InputBar from './InputBar.jsx'
import SuggestionChips from './SuggestionChips.jsx'
import jiraafLogo from './jiraaf-logo.png'

export default function ChatPanel({ messages, isLoading, onSendMessage, onSearchWeb, onClearChat }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const isEmpty = messages.length === 0 && !isLoading

  return (
    <div className="h-full flex flex-col bg-vault-bg overflow-hidden">
      {/* Header */}
      <div className="bg-vault-dark text-white px-5 py-3.5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-vault-gold/20 flex items-center justify-center">
            <VaultDoorIcon size={18} className="text-vault-gold" />
          </div>
          <div>
            <h1 className="font-bold text-base leading-tight">Vault</h1>
            <p className="text-xs text-white/50 leading-tight">Jiraaf Internal Knowledge</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {messages.length > 0 && (
            <button
              onClick={onClearChat}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors px-2 py-1 rounded"
              title="Clear chat"
            >
              <Trash2 size={13} /> Clear
            </button>
          )}
          <img src={jiraafLogo} alt="Jiraaf" className="h-6 object-contain" />
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        {isEmpty ? (
          <div className="h-full flex flex-col items-center justify-center text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-vault-blue/10 flex items-center justify-center mb-4">
              <VaultDoorIcon size={32} className="text-vault-blue" />
            </div>
            <h2 className="text-xl font-bold text-vault-dark mb-1">Welcome to Vault</h2>
            <p className="text-sm text-vault-slate mb-6 max-w-xs">
              Your AI-powered window into Jiraaf's internal knowledge base. Ask anything.
            </p>
            <SuggestionChips onSelect={(text) => onSendMessage(text)} />
          </div>
        ) : (
          <>
            {messages.map((msg) => (
              <MessageBubble
                key={msg.id}
                message={msg}
                onSearchWeb={(query) => onSearchWeb(query || msg.content)}
                isLoading={isLoading}
              />
            ))}
            {isLoading && (
              <MessageBubble
                message={{ role: 'loading', id: 'loading' }}
                onSearchWeb={() => {}}
                isLoading={true}
              />
            )}
          </>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <InputBar onSend={onSendMessage} isLoading={isLoading} />
    </div>
  )
}
