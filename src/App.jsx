import { useState } from 'react'
import './App.css'

const FONTS = [
  { label: 'Inter', stack: "'Inter', sans-serif" },
  { label: 'Georgia', stack: 'Georgia, serif' },
  { label: 'System Mono', stack: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' },
]

const RATIOS = [
  { label: 'Minor Second',    value: 1.067 },
  { label: 'Major Second',    value: 1.125 },
  { label: 'Minor Third',     value: 1.2   },
  { label: 'Major Third',     value: 1.25  },
  { label: 'Perfect Fourth',  value: 1.333 },
  { label: 'Augmented Fourth',value: 1.414 },
  { label: 'Perfect Fifth',   value: 1.5   },
  { label: 'Golden Ratio',    value: 1.618 },
]

const TOKENS = ['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl']
const BASE_INDEX = 2

function buildScale(ratio) {
  return TOKENS.map((token, i) => {
    const size = Math.pow(ratio, i - BASE_INDEX)
    const lh = +(1.5 - (i / (TOKENS.length - 1)) * 0.4).toFixed(2)
    return { token, size, lh }
  })
}

function fmtRem(n) {
  return n.toFixed(3) + 'rem'
}

function SunIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  )
}

export default function App() {
  const [fontIdx, setFontIdx] = useState(0)
  const [ratioIdx, setRatioIdx] = useState(4)
  const [copied, setCopied] = useState(false)
  const [dark, setDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  )

  const font = FONTS[fontIdx]
  const ratio = RATIOS[ratioIdx].value
  const scale = buildScale(ratio)

  function toggleDark() {
    const next = !dark
    setDark(next)
    document.documentElement.dataset.theme = next ? 'dark' : 'light'
  }

  function copyAll() {
    const vars = scale.map(({ token, size }) => `  --text-${token}: ${fmtRem(size)};`).join('\n')
    navigator.clipboard.writeText(`:root {\n${vars}\n}`).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  return (
    <div className="app">
      <aside className="config">
        <div className="config-header">
          <h1>Typographic Scale Generator</h1>
          <button className="btn-theme" onClick={toggleDark} aria-label="Toggle dark mode">
            {dark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
          <div className="field">
            <label htmlFor="font">Font Family</label>
            <div className="select-wrap">
              <select id="font" value={fontIdx} onChange={e => setFontIdx(+e.target.value)}>
                {FONTS.map((f, i) => (
                  <option key={f.label} value={i}>{f.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="ratio">Scale Ratio</label>
            <div className="ratio-display">
              {RATIOS[ratioIdx].label} · {RATIOS[ratioIdx].value}
            </div>
            <input
              id="ratio"
              type="range"
              min="0"
              max={RATIOS.length - 1}
              step="1"
              value={ratioIdx}
              onChange={e => setRatioIdx(+e.target.value)}
              className="ratio-slider"
            />
          </div>

          <div className="field">
            <label>Base Size</label>
            <span className="fixed-value">16px / 1rem</span>
          </div>

          <button className="btn-copy-all" onClick={copyAll}>
            {copied ? '✓ Copied!' : 'Copy as CSS'}
          </button>
        </aside>

        <main className="output-wrap">
          <div className="output-panel">
          <div className="output-scroll">
          <table className="scale-table">
            <thead>
              <tr>
                <th>Token</th>
                <th>Size</th>
                <th>px</th>
                <th>Line height</th>
                <th>Preview</th>
              </tr>
            </thead>
            <tbody>
              {scale.map(({ token, size, lh }) => (
                <tr key={token} data-base={token === 'base' ? '' : undefined}>
                  <td className="col-token">--text-{token}</td>
                  <td className="col-size">{fmtRem(size)}</td>
                  <td className="col-size">{Math.round(size * 16)}px</td>
                  <td className="col-lh">{lh}</td>
                  <td className="col-preview">
                    <span style={{ fontFamily: font.stack, fontSize: `${size}rem`, lineHeight: lh }}>
                      The quick brown fox jumps over the lazy dog
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
          </div>
        </main>
    </div>
  )
}
