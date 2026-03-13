export const config = { runtime: 'edge' }

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
    })
  }

  let body
  try {
    body = await req.json()
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), {
      status: 400,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
    })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'API key not configured' }), {
      status: 500,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
    })
  }

  // Transform Anthropic-format request to Gemini format
  const { system, messages, max_tokens, tools } = body

  const geminiMessages = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.content }],
  }))

  const geminiBody = {
    ...(system && { system_instruction: { parts: [{ text: system }] } }),
    contents: geminiMessages,
    generationConfig: { maxOutputTokens: max_tokens || 2048 },
  }

  // Map google_search tool if present
  if (tools && tools.some((t) => t.google_search !== undefined)) {
    geminiBody.tools = [{ google_search: {} }]
  }

  const model = body.model || 'gemini-3-flash-preview'
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(geminiBody),
  })

  const data = await response.json()

  if (!response.ok) {
    return new Response(JSON.stringify({ error: data.error?.message || 'Gemini API error', details: data.error }), {
      status: response.status,
      headers: { ...corsHeaders, 'content-type': 'application/json' },
    })
  }

  // Normalize Gemini response to Anthropic-like shape: { content: [{ type, text }] }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
  const normalized = { content: [{ type: 'text', text }] }

  return new Response(JSON.stringify(normalized), {
    headers: { ...corsHeaders, 'content-type': 'application/json' },
    status: 200,
  })
}
