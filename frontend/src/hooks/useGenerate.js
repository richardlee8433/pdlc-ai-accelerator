import { useCallback, useEffect, useRef, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

const PANEL_TO_API = {
  ac: 'acceptance_criteria',
  tc: 'test_cases',
  cc: 'compliance',
  dod: 'definition_of_done',
}

async function streamPanel({ panelId, userStory, industry, onChunk, onDone, onError, signal }) {
  try {
    const res = await fetch(`${API_URL}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userStory,
        industry,
        panel: PANEL_TO_API[panelId],
      }),
      signal,
    })

    if (!res.ok) {
      const errBody = await res.text().catch(() => '')
      throw new Error(`HTTP ${res.status}: ${errBody || res.statusText}`)
    }

    const reader = res.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })

      const lines = buffer.split('\n')
      buffer = lines.pop()

      for (const line of lines) {
        if (!line.startsWith('data: ')) continue
        const data = line.slice(6).trim()
        if (data === '[DONE]') {
          onDone()
          return
        }
        try {
          const payload = JSON.parse(data)
          if (payload.error) throw new Error(payload.error)
          if (payload.chunk) onChunk(payload.chunk)
        } catch (err) {
          if (err.name === 'SyntaxError') continue
          throw err
        }
      }
    }
    onDone()
  } catch (err) {
    if (err.name === 'AbortError') return
    onError(err)
  }
}

export function useGenerate(panelIds) {
  const initial = () => Object.fromEntries(panelIds.map(p => [p, '']))
  const initialStatus = () => Object.fromEntries(panelIds.map(p => [p, 'idle']))

  const [text, setText] = useState(initial)
  const [status, setStatus] = useState(initialStatus)
  const abortRef = useRef(null)

  const reset = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    setText(initial())
    setStatus(initialStatus())
  }, [panelIds])

  const generate = useCallback((userStory, industry) => {
    if (abortRef.current) abortRef.current.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setText(initial())
    setStatus(Object.fromEntries(panelIds.map(p => [p, 'streaming'])))

    panelIds.forEach(pid => {
      streamPanel({
        panelId: pid,
        userStory,
        industry,
        signal: controller.signal,
        onChunk: (chunk) => setText(t => ({ ...t, [pid]: t[pid] + chunk })),
        onDone: () => setStatus(s => ({ ...s, [pid]: 'done' })),
        onError: (err) => {
          console.error(`Panel ${pid} failed:`, err)
          setStatus(s => ({ ...s, [pid]: 'error' }))
        },
      })
    })
  }, [panelIds])

  const retry = useCallback((pid, userStory, industry) => {
    setText(t => ({ ...t, [pid]: '' }))
    setStatus(s => ({ ...s, [pid]: 'streaming' }))
    const controller = abortRef.current || new AbortController()
    streamPanel({
      panelId: pid,
      userStory,
      industry,
      signal: controller.signal,
      onChunk: (chunk) => setText(t => ({ ...t, [pid]: t[pid] + chunk })),
      onDone: () => setStatus(s => ({ ...s, [pid]: 'done' })),
      onError: (err) => {
        console.error(`Panel ${pid} retry failed:`, err)
        setStatus(s => ({ ...s, [pid]: 'error' }))
      },
    })
  }, [])

  useEffect(() => () => abortRef.current?.abort(), [])

  return { text, status, generate, retry, reset }
}
