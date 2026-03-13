import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { Globe, Mail } from 'lucide-react'

function ThinkingDots() {
  return (
    <div className="flex items-center gap-1 py-1">
      <span className="text-sm text-vault-slate mr-1">Vault is thinking</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-vault-gold animate-bounce"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </div>
  )
}

export default function MessageBubble({ message, onSearchWeb, isLoading }) {
  if (message.role === 'loading') {
    return (
      <div className="flex items-start gap-3 mb-4">
        <div className="w-7 h-7 rounded-full bg-vault-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
          <span className="text-vault-gold text-xs font-bold">V</span>
        </div>
        <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border-l-[3px] border-vault-gold max-w-[80%]">
          <ThinkingDots />
        </div>
      </div>
    )
  }

  if (message.role === 'user') {
    return (
      <div className="flex justify-end mb-4">
        <div className="bg-vault-blue text-white rounded-2xl rounded-tr-sm px-4 py-2.5 max-w-[80%] text-sm leading-relaxed">
          {message.content}
        </div>
      </div>
    )
  }

  // Assistant message
  return (
    <div className="flex items-start gap-3 mb-4">
      <div className="w-7 h-7 rounded-full bg-vault-gold/20 flex items-center justify-center flex-shrink-0 mt-0.5">
        <span className="text-vault-gold text-xs font-bold">V</span>
      </div>

      <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border-l-[3px] border-vault-gold max-w-[85%] min-w-0">
        {message.isWebResult && (
          <span className="inline-flex items-center gap-1 text-xs bg-vault-slate/10 text-vault-slate px-2 py-0.5 rounded-full mb-2 font-medium">
            <Globe size={10} /> Web Result
          </span>
        )}

        <div className="prose prose-sm max-w-none text-gray-800 [&_table]:text-xs [&_table]:border-collapse [&_th]:border [&_th]:border-gray-300 [&_th]:bg-gray-50 [&_th]:px-2 [&_th]:py-1 [&_td]:border [&_td]:border-gray-200 [&_td]:px-2 [&_td]:py-1 [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:rounded [&_pre]:bg-gray-100 [&_pre]:p-3 [&_pre]:rounded-lg [&_pre]:overflow-x-auto">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.content}
          </ReactMarkdown>
        </div>

        {/* Source chips */}
        {message.sources && message.sources.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3 pt-2 border-t border-gray-100">
            <span className="text-xs text-vault-slate">Sources:</span>
            {message.sources.map((doc) => (
              <span
                key={doc.id}
                className="inline-flex items-center text-xs bg-vault-gold/10 text-vault-gold border border-vault-gold/30 rounded-full px-2 py-0.5 font-medium"
              >
                {doc.title}
              </span>
            ))}
          </div>
        )}

        {/* Web search / escalate actions */}
        {message.needsWebSearch && (
          <div className="mt-3 pt-2 border-t border-gray-100">
            <button
              onClick={() => onSearchWeb(message.originalQuery)}
              disabled={isLoading}
              className="inline-flex items-center gap-1.5 text-xs bg-vault-blue text-white px-3 py-1.5 rounded-lg hover:bg-vault-blue/90 disabled:opacity-50 transition-colors font-medium mb-2"
            >
              <Globe size={12} /> Search the Web
            </button>
            <p className="text-xs text-vault-slate mb-1.5">Or reach out to the right team:</p>
            <div className="flex flex-wrap gap-2">
              {[
                { label: 'HR', email: 'hr@jiraaf.com' },
                { label: 'Product & Tech', email: 'pmel@jiraaf.com' },
                { label: 'IFA', email: 'ifa.team@jiraaf.com' },
                { label: 'Finance', email: 'finance@jiraaf.com' },
              ].map(({ label, email }) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-1.5 text-xs border border-vault-slate text-vault-slate px-3 py-1.5 rounded-lg hover:bg-vault-slate/10 transition-colors font-medium"
                >
                  <Mail size={12} /> {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
