import { useState } from 'react'

const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum'.split(' ')

function word() { return WORDS[Math.floor(Math.random() * WORDS.length)] }
function sentence(n = 8 + Math.floor(Math.random() * 8)) {
  const w = Array.from({ length: n }, word)
  w[0] = w[0][0].toUpperCase() + w[0].slice(1)
  return w.join(' ') + '.'
}
function paragraph(n = 4 + Math.floor(Math.random() * 4)) {
  return Array.from({ length: n }, sentence).join(' ')
}

export default function LoremGenerator() {
  const [type,   setType]   = useState('paragraphs')
  const [count,  setCount]  = useState(3)
  const [output, setOutput] = useState('')
  const [copied, setCopied] = useState(false)

  const generate = () => {
    if (type === 'words')      setOutput(Array.from({ length: count }, word).join(' '))
    if (type === 'sentences')  setOutput(Array.from({ length: count }, sentence).join(' '))
    if (type === 'paragraphs') setOutput(Array.from({ length: count }, paragraph).join('\n\n'))
  }

  const copy = () => {
    navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div>
      <div className="tool-header">
        <h1>Lorem Ipsum Generator</h1>
        <p>Generate placeholder text for your designs and mockups</p>
      </div>

      <div className="card">
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <label className="label" style={{ marginBottom: 0 }}>Generate</label>
          <input
            type="number" min={1} max={200}
            value={count}
            onChange={e => setCount(Math.max(1, Math.min(200, +e.target.value)))}
            style={{
              width: 72, background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 7, color: 'var(--text)', padding: '7px 10px', fontSize: 14
            }}
          />
          <select
            value={type}
            onChange={e => setType(e.target.value)}
            style={{
              background: 'var(--bg)', border: '1px solid var(--border)',
              borderRadius: 7, color: 'var(--text)', padding: '7px 12px', fontSize: 14
            }}
          >
            <option value="words">Words</option>
            <option value="sentences">Sentences</option>
            <option value="paragraphs">Paragraphs</option>
          </select>
          <button className="btn btn-primary" onClick={generate}>Generate</button>
        </div>
      </div>

      {output && (
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <label className="label" style={{ marginBottom: 0 }}>Output</label>
            <button className="btn btn-secondary" style={{ padding: '5px 12px', fontSize: 12 }} onClick={copy}>
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
          <div style={{
            background: 'var(--bg)', border: '1px solid var(--border)',
            borderRadius: 7, padding: '14px', lineHeight: 1.8, fontSize: 14,
            color: 'var(--text)', whiteSpace: 'pre-wrap', maxHeight: 420, overflowY: 'auto'
          }}>
            {output}
          </div>
        </div>
      )}

      {copied && <div className="copy-toast">Copied!</div>}
    </div>
  )
}
