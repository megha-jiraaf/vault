# Vault — Jiraaf Internal AI Knowledge Assistant

Vault is an internal AI assistant for Jiraaf employees. Ask questions in plain language and get answers drawn from your company's knowledge base of uploaded documents.

---

## What is Vault?

- **Chat with your documents** — Upload PDFs, Word docs, Excel files, or text files and ask questions about them
- **Grounded answers** — Vault cites the exact documents it used to answer your question
- **Persistent history** — Your chat history and documents are saved in your browser
- **Web search fallback** — If the knowledge base doesn't have an answer, Vault can search the web

---

## Local Development

Vault uses a Vercel Edge Function to proxy API calls to Anthropic, keeping your API key server-side.

### Prerequisites
- [Node.js](https://nodejs.org) 18+
- [Vercel CLI](https://vercel.com/cli): `npm i -g vercel`

### Steps

1. **Clone and install dependencies:**
   ```bash
   cd "Jiraaf Vault"
   npm install
   ```

2. **Create your `.env` file:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

3. **Start local development with Vercel CLI:**
   ```bash
   vercel dev
   ```
   The app will open at `http://localhost:3000`.

> **Why `vercel dev` instead of `npm run dev`?**
> The `api/chat.js` Edge Function runs only in the Vercel environment. `vercel dev` simulates this locally, including reading the `.env` file server-side so your API key stays secure.

---

## How to Add Documents

1. Click **"+ Add Document"** in the Knowledge Base panel (right side)
2. Select a file — supported formats: `.pdf`, `.docx`, `.xlsx`, `.xls`, `.txt`, `.md`
3. The document is parsed and added to your knowledge base
4. Ask a question — Vault will search all documents and cite its sources

---

## Deploy to Vercel

1. Push this repository to GitHub
2. Import the project in [vercel.com/new](https://vercel.com/new)
3. In Vercel project settings → Environment Variables, add:
   ```
   ANTHROPIC_API_KEY = sk-ant-...
   ```
4. Deploy — Vercel will build the Vite app and serve the Edge Function

---

## Technical Notes

- **Data storage:** All documents and chat history are stored in your browser's `localStorage`. Clearing browser data will reset the knowledge base.
- **Document size limit:** Individual documents are capped at ~1MB of extracted text content. Large documents are truncated automatically.
- **Context window:** If you have many documents, older ones may be truncated from the AI context. A warning will appear if this happens.
- **API key security:** The `ANTHROPIC_API_KEY` is only used server-side in `api/chat.js`. It is never exposed to the browser.

---

## Tech Stack

- React 18 + Vite
- Tailwind CSS (brand colors: Jiraaf blue #003975, gold #FFA400)
- Claude via Anthropic API (proxied through Vercel Edge Function)
- pdfjs-dist (PDF parsing), mammoth (DOCX), xlsx (Excel)
- react-markdown + remark-gfm (markdown rendering)
