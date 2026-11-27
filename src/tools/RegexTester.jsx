import { useState, useMemo } from 'react'

const EXAMPLES = [
  { label: 'Email',    pattern: '[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}', flags: 'gi' },
  { label: 'URL',      pattern: 'https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_+.~#?&/=]*)', flags: 'gi' },
  { label: 'IPv4',     pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b', flags: 'g' },
  { label: 'Date',     pattern: '\\d{4}-\\d{2}-\\d{2}', flags: 'g' },
  { label: 'Hex Color',pattern: '#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b', flags: 'gi' },
]

function highlight(text, regex) {
  const parts = []
  let last = 0
  let match
  regex.lastIndex = 0
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index), hi: false })
    parts.push({ text: match[0], hi: true })
    last = match.index + match[0].length
    if (!regex.global) break
  }
  if (last < text.length) parts.push({ text: text.slice(last), hi: false })
  return parts
}

export default function RegexTester() {
  const [pattern, setPattern] = useState('[a-zA-Z0-9._%+\\-]+@[a-zA-Z0-9.\\-]+\\.[a-zA-Z]{2,}')
  const [flags,   setFlags]   = useState('gi')
  const [testStr, setTestStr] = useState('Send a message to hello@example.com or support@domain.org for help.')

  const { regex, error, matches, parts } = useMemo(() => {
    if (!pattern) return { regex: null, error: null, matches: [], parts: [] }
    try {
      const r = new RegExp(pattern, flags)
      const m = [...testStr.matchAll(new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'))]
      const p = highlight(testStr, new RegExp(pattern, flags.includes('g') ? flags : flags + 'g'))
      return { regex: r, error: null, matches: m, parts: p }
    } catch (e) {
      return { regex: null, error: e.message, matches: [], parts: [] }
    }
  }, [pattern, flags, testStr])

  return (
    <div>
      <div className="tool-header">
        <h1>Regex Tester</h1>
        <p>Test regular expressions with live highlighting</p>
      </div>

      <div className="card">
        <label className="label">Pattern</label>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>/</span>
          <input
            value={pattern}
            onChange={e => setPattern(e.target.value)}
            style={{
              flex: 1, background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 7, color: 'var(--text)', padding: '8px 12px',
              fontFamily: 'monospace', fontSize: 14,
              borderColor: error ? 'var(--error)' : undefined,
            }}
            placeholder="regex pattern..."
            spellCheck={false}
          />
          <span style={{ color: 'var(--text-muted)', fontSize: 18 }}>/</span>
          <input
            value={flags}
            onChange={e => setFlags(e.target.value)}
            style={{
              width: 60, background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 7, color: 'var(--accent)', padding: '8px 10px',
              fontFamily: 'monospace', fontSize: 14,
            }}
            placeholder="gi"
          />
        </div>
        {error && <p style={{ color: 'var(--error)', fontSize: 12, marginBottom: 8 }}>⚠ {error}</p>}

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
          {EXAMPLES.map(ex => (
            <button key={ex.label} className="btn btn-secondary"
              style={{ padding: '4px 10px', fontSize: 12 }}
              onClick={() => { setPattern(ex.pattern); setFlags(ex.flags) }}>
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="card">
        <label className="label">Test String</label>
        <textarea
          className="code-area"
          value={testStr}
          onChange={e => setTestStr(e.target.value)}
          rows={4}
          spellCheck={false}
        />
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <label className="label" style={{ marginBottom: 0 }}>Matches</label>
          <span className={`badge ${matches.length > 0 ? 'badge-success' : 'badge-info'}`}>
            {matches.length} {matches.length === 1 ? 'match' : 'matches'}
          </span>
        </div>
        <div style={{
          background: 'var(--bg)', border: '1px solid var(--border)',
          borderRadius: 7, padding: '12px', fontFamily: 'monospace',
          fontSize: 13, lineHeight: 1.8, minHeight: 48, whiteSpace: 'pre-wrap', wordBreak: 'break-all'
        }}>
          {parts.length > 0
            ? parts.map((p, i) => (
                <span key={i} style={p.hi ? {
                  background: 'rgba(108,99,255,0.3)', borderRadius: 3,
                  color: '#a8a4ff', outline: '1px solid rgba(108,99,255,0.5)'
                } : {}}>
                  {p.text}
                </span>
              ))
            : <span style={{ color: 'var(--text-muted)' }}>No matches</span>
          }
        </div>
      </div>
    </div>
  )
}
