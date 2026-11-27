import { useState } from 'react'

export default function Base64Tool() {
  const [input, setInput]   = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode]     = useState('encode')
  const [copied, setCopied] = useState(false)

  const process = (m = mode) => {
    if (!input.trim()) return
    try {
      if (m === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))))
      } else {
        setOutput(decodeURIComponent(escape(atob(input))))
      }
    } catch {
      setOutput('⚠️  Invalid input for decoding')
    }
  }

  const switchMode = () => {
    const next = mode === 'encode' ? 'decode' : 'encode'
    setMode(next)
    process(next)
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div>
      <div className="tool-header">
        <h1>Base64 Encoder / Decoder</h1>
        <p>Encode plain text to Base64 or decode Base64 strings</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
          {['encode', 'decode'].map(m => (
            <button
              key={m}
              className={`btn ${mode === m ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => { setMode(m); process(m) }}
              style={{ textTransform: 'capitalize' }}
            >
              {m}
            </button>
          ))}
        </div>

        <label className="label">{mode === 'encode' ? 'Plain Text' : 'Base64 String'}</label>
        <textarea
          className="code-area"
          value={input}
          onChange={e => { setInput(e.target.value); setOutput('') }}
          placeholder={mode === 'encode' ? 'Enter text to encode...' : 'Paste Base64 string...'}
          rows={5}
          spellCheck={false}
        />

        <div className="btn-row">
          <button className="btn btn-primary" onClick={() => process()}>
            {mode === 'encode' ? 'Encode →' : '← Decode'}
          </button>
          <button className="btn btn-secondary" onClick={switchMode}>⇄ Swap</button>
          <button className="btn btn-secondary" onClick={() => { setInput(''); setOutput('') }}>Clear</button>
        </div>
      </div>

      {output && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <label className="label" style={{ marginBottom: 0 }}>
              {mode === 'encode' ? 'Encoded Base64' : 'Decoded Text'}
            </label>
            <button className="btn btn-secondary" style={{ padding: '4px 10px' }} onClick={copy}>
              {copied ? '✓' : 'Copy'}
            </button>
          </div>
          <textarea
            className="code-area"
            value={output}
            readOnly
            rows={5}
            spellCheck={false}
          />
        </div>
      )}

      {copied && <div className="copy-toast">Copied!</div>}
    </div>
  )
}
