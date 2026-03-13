const DOCS_KEY = 'vault_documents'
const MSGS_KEY = 'vault_messages'

export class QuotaError extends Error {
  constructor(message) {
    super(message)
    this.name = 'QuotaError'
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    if (e.name === 'QuotaExceededError' || e.code === 22) {
      throw new QuotaError('Storage quota exceeded. Please delete some documents to free up space.')
    }
    throw e
  }
}

export function getDocs() {
  try {
    return JSON.parse(localStorage.getItem(DOCS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveDocs(docs) {
  safeSet(DOCS_KEY, docs)
}

export function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(MSGS_KEY) || '[]')
  } catch {
    return []
  }
}

export function saveMessages(msgs) {
  safeSet(MSGS_KEY, msgs)
}

export function clearMessages() {
  localStorage.removeItem(MSGS_KEY)
}
