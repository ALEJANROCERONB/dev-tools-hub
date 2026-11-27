import { useState } from 'react'

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3), 16)
  const g = parseInt(hex.slice(3,5), 16)
  const b = parseInt(hex.slice(5,7), 16)
  return { r, g, b }
}

function hexToHsl(hex) {
  let { r, g, b } = hexToRgb(hex)
  r /= 255; g /= 255; b /= 255
  const max = Math.max(r, g, b), min = Math.min(r, g, b)
  let h, s, l = (max + min) / 2
  if (max === min) { h = s = 0 }
  else {
    const d = max - min
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
      case g: h = ((b - r) / d + 2) / 6; break
      case b: h = ((r - g) / d + 4) / 6; break
    }
  }
  return { h: Math.round(h*360), s: Math.round(s*100), l: Math.round(l*100) }
}

const PALETTES = ['#6c63ff','#ff6584','#43d08a','#f6c90e','#ff5370','#00b4d8','#e040fb','#ff9800']

export default function ColorPicker() {
  const [color, setColor]   = useState('#6c63ff')
  const [copied, setCopied] = useState(null)

  const { r, g, b } = hexToRgb(color)
  const { h, s, l } = hexToHsl(color)

  const copy = (val, label) => {
    navigator.clipboard.writeText(val)
    setCopied(label)
    setTimeout(() => setCopied(null), 1600)
  }

  const formats = [
    { label: 'HEX',  value: color.toUpperCase() },
    { label: 'RGB',  value: `rgb(${r}, ${g}, ${b})` },
    { label: 'HSL',  value: `hsl(${h}, ${s}%, ${l}%)` },
    { label: 'RGBA', value: `rgba(${r}, ${g}, ${b}, 1)` },
  ]

  return (
    <div>
      <div className="tool-header">
        <h1>Color Picker</h1>
        <p>Pick colors and copy in multiple formats</p>
      </div>

      <div className="card" style={{ display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 160, height: 160, borderRadius: 12,
              background: color,
              boxShadow: `0 8px 32px ${color}66`,
              transition: 'background 0.2s, box-shadow 0.2s',
            }}
          />
          <input
            type="color"
            value={color}
            onChange={e => setColor(e.target.value)}
            style={{ width: 48, height: 36, border: 'none', cursor: 'pointer', background: 'none' }}
          />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Click to pick</span>
        </div>

        <div style={{ flex: 1, minWidth: 220 }}>
          <label className="label">Color Formats</label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {formats.map(f => (
              <div key={f.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{
                  width: 44, fontSize: 11, fontWeight: 600,
                  color: 'var(--text-muted)', textTransform: 'uppercase'
                }}>{f.label}</span>
                <code style={{
                  flex: 1, background: 'var(--bg)', border: '1px solid var(--border)',
                  borderRadius: 6, padding: '7px 10px', fontFamily: 'monospace',
                  fontSize: 13, color: 'var(--text)'
                }}>{f.value}</code>
                <button
                  className="btn btn-secondary"
                  style={{ padding: '5px 10px', fontSize: 12 }}
                  onClick={() => copy(f.value, f.label)}
                >
                  {copied === f.label ? '✓' : 'Copy'}
                </button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20 }}>
            <label className="label">Quick Palette</label>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {PALETTES.map(c => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  style={{
                    width: 32, height: 32, borderRadius: 7,
                    background: c, border: color === c ? '2px solid white' : '2px solid transparent',
                    cursor: 'pointer', transition: 'transform 0.15s',
                  }}
                  title={c}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {copied && <div className="copy-toast">Copied {copied}!</div>}
    </div>
  )
}
