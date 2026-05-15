import { useEffect, useRef, useState } from 'react'
import { Icon } from '../icons.jsx'
import { renderMarkdown } from '../markdown.js'

export function Panel({ panel, body, status, onCopy, onRetry }) {
  const [copied, setCopied] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (status === 'streaming' && bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [body, status])

  const doCopy = () => {
    onCopy(panel.id)
    setCopied(true)
    setTimeout(() => setCopied(false), 1400)
  }

  const stateClass = status === 'streaming' ? 'streaming'
    : status === 'done' ? 'complete'
    : status === 'error' ? 'error' : ''

  return (
    <section className={`panel ${stateClass}`}>
      <header className="panel-header">
        <div className="panel-title">
          <span className="panel-icon">{panel.icon}</span>
          {panel.title}
          {status !== 'idle' && (
            <span className="panel-meta">
              {status === 'streaming' ? 'streaming' : status === 'done' ? 'ready' : status === 'error' ? 'failed' : ''}
            </span>
          )}
        </div>
        <div className="panel-actions">
          <button
            className={`icon-btn ${copied ? 'copied' : ''}`}
            disabled={status !== 'done'}
            onClick={doCopy}
            aria-label="Copy"
            style={{ opacity: status === 'done' ? 1 : 0.4, cursor: status === 'done' ? 'pointer' : 'not-allowed' }}
          >
            {copied ? Icon.Check : Icon.Copy}
            <span className="tip">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>
      </header>

      <div className="panel-body" ref={bodyRef}>
        {status === 'idle' && (
          <div className="empty">
            <div className="empty-icon">{panel.icon}</div>
            <div className="empty-title">No {panel.abbr} generated yet</div>
            <div className="empty-sub">Paste a user story above and tap Generate to populate this panel.</div>
          </div>
        )}

        {status === 'error' && (
          <div className="error-state">
            <span style={{ color: 'var(--danger)' }}>{Icon.Warning}</span>
            <div>
              <strong>Generation failed.</strong> The model returned an incomplete response for this panel.
              <br />
              <button className="retry" onClick={() => onRetry(panel.id)}>Retry this panel</button>
            </div>
          </div>
        )}

        {(status === 'streaming' || status === 'done') && (
          <>
            <div
              className="md"
              dangerouslySetInnerHTML={{
                __html: renderMarkdown(body) + (status === 'streaming' ? '<span class="caret"></span>' : ''),
              }}
            />
            {status === 'streaming' && (
              <div className="typing-row">
                <span className="typing-dots"><i /><i /><i /></span>
                generating {panel.abbr}…
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
