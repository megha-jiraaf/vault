import { Trash2, FileText, FileSpreadsheet, BookOpen, Briefcase, Users } from 'lucide-react'

const TYPE_STYLES = {
  'SOP': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  'Process Guide': { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200' },
  'Product Spec': { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200' },
  'HR Policy': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  'Reference': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
}

function typeStyle(type) {
  return TYPE_STYLES[type] || { bg: 'bg-gray-50', text: 'text-gray-700', border: 'border-gray-200' }
}

function DocIcon({ filename }) {
  const ext = filename?.split('.').pop()?.toLowerCase()
  if (ext === 'xlsx' || ext === 'xls') return <FileSpreadsheet size={15} className="text-vault-slate" />
  return <FileText size={15} className="text-vault-slate" />
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function DocumentCard({ doc, onDelete, onClick }) {
  const style = typeStyle(doc.type)

  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-xl border border-gray-200 p-3 hover:border-vault-blue/30 hover:shadow-sm transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <DocIcon filename={doc.filename} />
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate leading-tight">{doc.title}</p>
            <p className="text-xs text-vault-slate mt-0.5 line-clamp-2 leading-relaxed">{doc.preview}</p>
          </div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation()
            onDelete(doc.id)
          }}
          className="flex-shrink-0 opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-all"
          aria-label="Delete document"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${style.bg} ${style.text} ${style.border}`}>
          {doc.type}
        </span>
        <span className="text-xs text-gray-400">{formatDate(doc.uploadedAt)}</span>
      </div>
    </div>
  )
}
