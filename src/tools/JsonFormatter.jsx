import { useState } from 'react'

export default function JsonFormatter() {
  const [input, setInput]   = useState('')
  const [output, setOutput] = useState('')
  const [status, setStatus] = useState(null)
  const [copied, setCopied] = useState(false)

  const format = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed, null, 2))
      setStatus('valid')
    } catch (e) {
      setOutput(e.message)
      setStatus('error')
    }
  }

  const minify = () => {
    try {
      const parsed = JSON.parse(input)
      setOutput(JSON.stringify(parsed))
      setStatus('valid')
    } catch (e) {
      setOutput(e.message)
      setStatus('error')
    }
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const clear = () => { setInput(''); setOutput(''); setStatus(null) }

  return (
    <div>
      <div className="tool-header">
        <h1>JSON Formatter</h1>
        <p>Format, validate, and minify JSON data</p>
      </div>

      <div className="section-row">
        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <label className="label">Input JSON</label>
          <textarea
            className="code-area"
            style={{ flex: 1 }}
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder='Paste JSON here...'
            spellCheck={false}
          />
          <div className="btn-row">
            <button className="btn btn-primary" onClick={format}>Format</button>
            <button className="btn btn-secondary" onClick={minify}>Minify</button>
            <button className="btn btn-secondary" onClick={clear}>Clear</button>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
            <label className="label" style={{ marginBottom: 0 }}>Output</label>
            {status && (
              <span className={`badge ${status === 'valid' ? 'badge-success' : 'badge-error'}`}>
                {status === 'valid' ? '✓ Valid JSON' : '✗ Invalid'}
              </span>
            )}
          </div>
          <textarea
            className="code-area"
            style={{ flex: 1 }}
            value={output}
            readOnly
            placeholder='Formatted output...'
            spellCheck={false}
          />
          <div className="btn-row">
            <button className="btn btn-secondary" onClick={copy} disabled={!output}>
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </div>

      {copied && <div className="copy-toast">Copied to clipboard!</div>}
    </div>
  )
}
