import { useRef, useState } from 'react'
import { Plus, BookOpen, Sparkles, AlertCircle, X } from 'lucide-react'
import DocumentCard from './DocumentCard.jsx'
import DocumentPreviewModal from './DocumentPreviewModal.jsx'
import { parseFile } from '../utils/fileParser.js'

function Toast({ message, type, onDismiss }) {
  return (
    <div className={`flex items-start gap-2 p-3 rounded-lg text-sm ${type === 'error' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
      {type === 'error' ? <AlertCircle size={15} className="flex-shrink-0 mt-0.5" /> : <Sparkles size={15} className="flex-shrink-0 mt-0.5" />}
      <span className="flex-1">{message}</span>
      <button onClick={onDismiss} className="flex-shrink-0 opacity-60 hover:opacity-100">
        <X size={13} />
      </button>
    </div>
  )
}

export default function KnowledgePanel({ documents, relevantDocs, onAddDocument, onDeleteDocument }) {
  const fileInputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [previewDoc, setPreviewDoc] = useState(null)
  const [toast, setToast] = useState(null)

  function showToast(message, type = 'success') {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  async function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    e.target.value = ''

    setUploading(true)
    setUploadProgress(10)

    try {
      setUploadProgress(30)
      const content = await parseFile(file)
      setUploadProgress(70)

      const title = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      const ext = file.name.split('.').pop().toLowerCase()
      const typeMap = { pdf: 'Document', docx: 'Document', xlsx: 'Spreadsheet', xls: 'Spreadsheet', md: 'Reference', txt: 'Reference' }

      await onAddDocument({
        title: title.charAt(0).toUpperCase() + title.slice(1),
        type: typeMap[ext] || 'Document',
        filename: file.name,
        content,
      })

      setUploadProgress(100)
      showToast(`"${file.name}" added to your knowledge base.`, 'success')
    } catch (err) {
      showToast(err.message, 'error')
    } finally {
      setTimeout(() => {
        setUploading(false)
        setUploadProgress(0)
      }, 500)
    }
  }

  return (
    <div className="h-full flex flex-col bg-vault-bg overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-gray-200 bg-white flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-2">
          <BookOpen size={16} className="text-vault-blue" />
          <span className="font-semibold text-vault-dark text-sm">Knowledge Base</span>
          <span className="bg-vault-blue text-white text-xs px-1.5 py-0.5 rounded-full font-medium">
            {documents.length}
          </span>
        </div>
        <button
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-1.5 bg-vault-blue text-white text-xs px-3 py-1.5 rounded-lg hover:bg-vault-blue/90 disabled:opacity-50 transition-colors font-medium"
        >
          <Plus size={13} /> Add Document
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,.xlsx,.xls,.txt,.md"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Upload progress */}
        {uploading && (
          <div className="bg-white rounded-xl p-3 border border-gray-200">
            <div className="flex items-center justify-between text-xs text-vault-slate mb-1.5">
              <span>Processing document…</span>
              <span>{uploadProgress}%</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-vault-gold transition-all duration-300 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Toast */}
        {toast && (
          <Toast message={toast.message} type={toast.type} onDismiss={() => setToast(null)} />
        )}

        {/* Relevant Sources */}
        <div>
          <p className="text-xs font-semibold text-vault-slate uppercase tracking-wider mb-2">
            Relevant Sources
          </p>
          {relevantDocs.length > 0 ? (
            <div className="space-y-2">
              {relevantDocs.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  onDelete={onDeleteDocument}
                  onClick={() => setPreviewDoc(doc)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-dashed border-gray-200 p-4 text-center">
              <Sparkles size={18} className="text-gray-300 mx-auto mb-1.5" />
              <p className="text-xs text-gray-400">Ask a question to see relevant sources appear here</p>
            </div>
          )}
        </div>

        {/* All Documents */}
        <div>
          <p className="text-xs font-semibold text-vault-slate uppercase tracking-wider mb-2">
            All Documents
          </p>
          {documents.length > 0 ? (
            <div className="space-y-2">
              {documents.map((doc) => (
                <DocumentCard
                  key={doc.id}
                  doc={doc}
                  onDelete={onDeleteDocument}
                  onClick={() => setPreviewDoc(doc)}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-dashed border-gray-200 p-4 text-center">
              <BookOpen size={18} className="text-gray-300 mx-auto mb-1.5" />
              <p className="text-xs text-gray-400">No documents yet. Add one above.</p>
            </div>
          )}
        </div>
      </div>

      {/* Preview modal */}
      {previewDoc && (
        <DocumentPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} />
      )}
    </div>
  )
}
