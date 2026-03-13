function readAsText(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => resolve(e.target.result)
    reader.onerror = reject
    reader.readAsText(file)
  })
}

export async function parseFile(file) {
  const ext = file.name.split('.').pop().toLowerCase()

  switch (ext) {
    case 'txt':
    case 'md':
      return readAsText(file)

    case 'pdf': {
      const pdfjsLib = await import('pdfjs-dist')
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).toString()
      const arrayBuffer = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise
      const pages = await Promise.all(
        Array.from({ length: pdf.numPages }, (_, i) =>
          pdf.getPage(i + 1).then((p) =>
            p.getTextContent().then((tc) =>
              tc.items.map((item) => item.str).join(' ')
            )
          )
        )
      )
      return pages.join('\n\n')
    }

    case 'docx': {
      const mammoth = await import('mammoth/mammoth.browser')
      const arrayBuffer = await file.arrayBuffer()
      const result = await mammoth.extractRawText({ arrayBuffer })
      return result.value
    }

    case 'xlsx':
    case 'xls': {
      const XLSX = await import('xlsx')
      const arrayBuffer = await file.arrayBuffer()
      const wb = XLSX.read(arrayBuffer, { type: 'array' })
      return wb.SheetNames.map((name) => {
        const ws = wb.Sheets[name]
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1 })
        const md = rows
          .filter((r) => r.length > 0)
          .map((r) => '| ' + r.join(' | ') + ' |')
          .join('\n')
        return `## Sheet: ${name}\n\n${md}`
      }).join('\n\n')
    }

    default:
      throw new Error(`Unsupported file type: .${ext}. Supported types: .pdf, .docx, .xlsx, .xls, .txt, .md`)
  }
}
