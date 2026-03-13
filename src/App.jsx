import { useState } from 'react'
import { BookOpen, MessageSquare } from 'lucide-react'
import ChatPanel from './components/ChatPanel.jsx'
import KnowledgePanel from './components/KnowledgePanel.jsx'
import { useDocuments } from './hooks/useDocuments.js'
import { useChat } from './hooks/useChat.js'

export default function App() {
  const { documents, addDocument, deleteDocument } = useDocuments()
  const { messages, isLoading, relevantDocs, sendMessage, searchWeb, clearChat } = useChat(documents)
  const [showKnowledge, setShowKnowledge] = useState(false)

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-vault-bg">
      {/* Mobile toggle bar */}
      <div className="md:hidden flex border-b border-gray-200 bg-white flex-shrink-0">
        <button
          onClick={() => setShowKnowledge(false)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            !showKnowledge ? 'text-vault-blue border-b-2 border-vault-blue' : 'text-vault-slate'
          }`}
        >
          <MessageSquare size={15} /> Chat
        </button>
        <button
          onClick={() => setShowKnowledge(true)}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium transition-colors ${
            showKnowledge ? 'text-vault-blue border-b-2 border-vault-blue' : 'text-vault-slate'
          }`}
        >
          <BookOpen size={15} /> Knowledge Base
          <span className="bg-vault-blue text-white text-xs px-1.5 py-0.5 rounded-full">
            {documents.length}
          </span>
        </button>
      </div>

      {/* Main layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Chat panel — 60% on desktop */}
        <div className={`${showKnowledge ? 'hidden' : 'flex'} md:flex flex-col md:w-3/5 w-full`}>
          <ChatPanel
            messages={messages}
            isLoading={isLoading}
            onSendMessage={sendMessage}
            onSearchWeb={searchWeb}
            onClearChat={clearChat}
          />
        </div>

        {/* Divider */}
        <div className="hidden md:block w-px bg-gray-200 flex-shrink-0" />

        {/* Knowledge panel — 40% on desktop */}
        <div className={`${showKnowledge ? 'flex' : 'hidden'} md:flex flex-col md:w-2/5 w-full`}>
          <KnowledgePanel
            documents={documents}
            relevantDocs={relevantDocs}
            onAddDocument={addDocument}
            onDeleteDocument={deleteDocument}
          />
        </div>
      </div>
    </div>
  )
}
