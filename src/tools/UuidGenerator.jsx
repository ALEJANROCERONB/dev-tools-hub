import { useState } from 'react'

function uuid4() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
  })
}

export default function UuidGenerator() {
  const [uuids, setUuids]   = useState(() => [uuid4()])
  const [count, setCount]   = useState(5)
  const [copied, setCopied] = useState(null)

  const generate = () => setUuids(Array.from({ length: count }, uuid4))

  const copy = (val, idx) => {
    navigator.clipboard.writeText(val)
    setCopied(idx)
    setTimeout(() => setCopied(null), 1500)
  }

  const copyAll = () => {
    navigator.clipboard.writeText(uuids.join('\n'))
    setCopied('all')
    setTimeout(() => setCopied(null), 1500)
  }

  return (
    <div>
      <div className="tool-header">
        <h1>UUID Generator</h1>
        <p>Generate version 4 (random) UUIDs</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <label className="label" style={{ marginBottom: 0, whiteSpace: 'nowrap' }}>Quantity</label>
          <input
            type="number" min={1} max={100}
            value={count}
            onChange={e => setCount(Math.max(1, Math.min(100, +e.target.value)))}
            style={{
              width: 80, background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 7, color: 'var(--text)', padding: '7px 10px', fontSize: 14
            }}
          />
          <button className="btn btn-primary" onClick={generate}>Generate</button>
          {uuids.length > 1 && (
            <button className="btn btn-secondary" onClick={copyAll}>
              {copied === 'all' ? '✓ Copied all!' : 'Copy All'}
            </button>
          )}
        </div>
      </div>

      <div className="card">
        <label className="label">{uuids.length} UUID{uuids.length > 1 ? 's' : ''}</label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {uuids.map((u, i) => (
            <div key={u + i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <code style={{
                flex: 1, background: 'var(--bg)', border: '1px solid var(--border)',
                borderRadius: 6, padding: '8px 12px', fontFamily: 'monospace',
                fontSize: 13, letterSpacing: '0.03em', color: 'var(--text)'
              }}>{u}</code>
              <button
                className="btn btn-secondary"
                style={{ padding: '6px 12px', fontSize: 12 }}
                onClick={() => copy(u, i)}
              >
                {copied === i ? '✓' : 'Copy'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {copied === 'all' && <div className="copy-toast">All UUIDs copied!</div>}
    </div>
  )
}
