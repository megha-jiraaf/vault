import { useState, useEffect, useCallback } from 'react'
import { getDocs, saveDocs } from '../utils/localStorage.js'
import { sampleDocs } from '../utils/sampleDocs.js'

const MAX_DOC_CONTENT_SIZE = 1024 * 1024 // 1MB

export function useDocuments() {
  const [documents, setDocuments] = useState([])

  useEffect(() => {
    const stored = getDocs()
    if (stored.length === 0) {
      // Seed with sample docs on first load
      saveDocs(sampleDocs)
      setDocuments(sampleDocs)
    } else {
      setDocuments(stored)
    }
  }, [])

  const addDocument = useCallback(({ title, type, filename, content }) => {
    if (content.length > MAX_DOC_CONTENT_SIZE) {
      throw new Error(
        `Document "${filename}" is too large (${(content.length / 1024).toFixed(0)}KB). Maximum size is 1MB. Consider splitting the document.`
      )
    }

    const newDoc = {
      id: crypto.randomUUID(),
      title,
      type,
      filename,
      uploadedAt: new Date().toISOString(),
      preview: content.slice(0, 150).replace(/\n/g, ' '),
      content,
    }

    setDocuments((prev) => {
      const updated = [newDoc, ...prev]
      saveDocs(updated) // throws QuotaError if storage full
      return updated
    })

    return newDoc
  }, [])

  const deleteDocument = useCallback((id) => {
    setDocuments((prev) => {
      const updated = prev.filter((doc) => doc.id !== id)
      saveDocs(updated)
      return updated
    })
  }, [])

  return { documents, addDocument, deleteDocument }
}
