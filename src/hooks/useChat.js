import { useState, useEffect, useCallback } from 'react'
import { getMessages, saveMessages, clearMessages } from '../utils/localStorage.js'

const MAX_MESSAGES = 20
const MAX_DOC_CONTENT_CHARS = 8000
const TOTAL_CONTEXT_LIMIT = 80000
const NOT_FOUND_PHRASE = "I couldn't find this in Jiraaf's knowledge base."

function buildSystemPrompt(documents) {
  let prompt = `You are Vault, Jiraaf's internal AI assistant. You help employees find information from the company's internal knowledge base.

IMPORTANT INSTRUCTIONS:
1. Always answer questions using the knowledge base documents provided below.
2. Be concise, accurate, and helpful. Use markdown formatting for clarity.
3. At the end of EVERY response that uses knowledge base content, include EXACTLY this block (nothing before or after the backticks):
\`\`\`sources
["Title of Doc Used", "Another Doc Title"]
\`\`\`
4. If the question cannot be answered from the knowledge base, respond with EXACTLY this phrase (nothing else): ${NOT_FOUND_PHRASE}
5. Do NOT include the sources block for responses where you couldn't find the answer.
6. Do NOT make up information. Only answer from the provided documents.

---

KNOWLEDGE BASE:
`

  let totalChars = prompt.length
  let truncated = false
  const docsToInclude = []

  for (const doc of documents) {
    const content =
      doc.content.length > MAX_DOC_CONTENT_CHARS
        ? doc.content.slice(0, MAX_DOC_CONTENT_CHARS) + '\n[...content truncated...]'
        : doc.content

    const docSection = `\n--- ${doc.title} (${doc.type}) ---\n${content}\n---\n`

    if (totalChars + docSection.length > TOTAL_CONTEXT_LIMIT) {
      truncated = true
      break
    }

    docsToInclude.push(docSection)
    totalChars += docSection.length
  }

  prompt += docsToInclude.join('')

  if (truncated) {
    prompt += '\n[Note: Some documents were omitted due to context length limits.]'
  }

  return { prompt, truncated }
}

function parseSourcesFromContent(content) {
  const regex = /```sources\n([\s\S]*?)\n```/
  const match = content.match(regex)

  if (!match) return { cleanContent: content, sources: [] }

  try {
    const sources = JSON.parse(match[1])
    const cleanContent = content.replace(regex, '').trim()
    return { cleanContent, sources: Array.isArray(sources) ? sources : [] }
  } catch {
    const cleanContent = content.replace(regex, '').trim()
    return { cleanContent, sources: [] }
  }
}

function matchSourcesToDocs(sourceTitles, documents) {
  return sourceTitles
    .map((title) =>
      documents.find(
        (doc) => doc.title.toLowerCase().includes(title.toLowerCase()) ||
          title.toLowerCase().includes(doc.title.toLowerCase())
      )
    )
    .filter(Boolean)
}

export function useChat(documents) {
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [relevantDocs, setRelevantDocs] = useState([])
  const [contextTruncated, setContextTruncated] = useState(false)

  useEffect(() => {
    const stored = getMessages()
    setMessages(stored)
  }, [])

  const addMessage = useCallback((message) => {
    setMessages((prev) => {
      const updated = [...prev, message]
      saveMessages(updated)
      return updated
    })
  }, [])

  const sendMessage = useCallback(
    async (userText) => {
      if (!userText.trim()) return

      const userMessage = {
        id: crypto.randomUUID(),
        role: 'user',
        content: userText,
        timestamp: new Date().toISOString(),
      }
      addMessage(userMessage)
      setIsLoading(true)

      try {
        const { prompt: systemPrompt, truncated } = buildSystemPrompt(documents)
        setContextTruncated(truncated)

        // Build conversation history (last N messages)
        const history = [...messages, userMessage].slice(-MAX_MESSAGES)
        const apiMessages = history.map((m) => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.content,
        }))

        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            model: 'gemini-3-flash-preview',
            system: systemPrompt,
            messages: apiMessages,
            max_tokens: 2048,
          }),
        })

        if (!response.ok) {
          const err = await response.json().catch(() => ({}))
          throw new Error(err.error?.message || `API error: ${response.status}`)
        }

        const data = await response.json()
        const rawContent = data.content?.[0]?.text || ''

        const isNotFound = rawContent.trim() === NOT_FOUND_PHRASE
        const { cleanContent, sources: sourceTitles } = parseSourcesFromContent(rawContent)
        const matchedDocs = matchSourcesToDocs(sourceTitles, documents)

        if (matchedDocs.length > 0) setRelevantDocs(matchedDocs)
        else if (!isNotFound) setRelevantDocs([])

        const aiMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: cleanContent,
          sources: matchedDocs,
          sourceTitles,
          isWebResult: false,
          needsWebSearch: isNotFound,
          originalQuery: userText,
          timestamp: new Date().toISOString(),
        }
        addMessage(aiMessage)
      } catch (e) {
        addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `Something went wrong: ${e.message}. Please try again.`,
          sources: [],
          isWebResult: false,
          needsWebSearch: false,
          timestamp: new Date().toISOString(),
        })
      } finally {
        setIsLoading(false)
      }
    },
    [documents, messages, addMessage]
  )

  const searchWeb = useCallback(
    async (originalQuery) => {
      setIsLoading(true)
      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({
            model: 'gemini-3-flash-preview',
            messages: [{ role: 'user', content: `Answer the following question using your general knowledge: ${originalQuery}` }],
            max_tokens: 2048,
          }),
        })

        if (!response.ok) {
          const err = await response.json().catch(() => ({}))
          throw new Error(err.error?.message || `API error: ${response.status}`)
        }

        const data = await response.json()
        const webContent = data.content?.[0]?.text || ''

        const aiMessage = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: webContent || 'No results found.',
          sources: [],
          sourceTitles: [],
          isWebResult: true,
          needsWebSearch: false,
          timestamp: new Date().toISOString(),
        }
        addMessage(aiMessage)
      } catch (e) {
        addMessage({
          id: crypto.randomUUID(),
          role: 'assistant',
          content: `Web search failed: ${e.message}`,
          sources: [],
          isWebResult: false,
          needsWebSearch: false,
          timestamp: new Date().toISOString(),
        })
      } finally {
        setIsLoading(false)
      }
    },
    [addMessage]
  )

  const clearChat = useCallback(() => {
    clearMessages()
    setMessages([])
    setRelevantDocs([])
  }, [])

  return {
    messages,
    isLoading,
    relevantDocs,
    contextTruncated,
    sendMessage,
    searchWeb,
    clearChat,
  }
}
