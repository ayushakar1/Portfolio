import { useRef, useState } from 'react'
import { color, useCanvas } from './useCanvas.js'
import { demos } from '../data.js'

const copy = demos.estimator
const COLS = 36
const ROWS = 15
const TOTAL = COLS * ROWS

const noise = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v) }
// Rows that satisfy the query: clustered, as real data tends to be.
const matches = Array.from({ length: TOTAL }, (_, i) => {
  const x = (i % COLS) / COLS
  const y = Math.floor(i / COLS) / ROWS
  const density = Math.exp(-((x - 0.3) ** 2 + (y - 0.45) ** 2) * 14) + 0.8 * Math.exp(-((x - 0.78) ** 2 + (y - 0.6) ** 2) * 26)
  return noise(i + 1) < density * 0.85
})
const actual = matches.filter(Boolean).length

function shuffle() {
  const order = Array.from({ length: TOTAL }, (_, i) => i)
  for (let i = TOTAL - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

export default function SamplingDemo() {
  const [rate, setRate] = useState(15)
  const [order, setOrder] = useState(shuffle)
  const shown = useRef(new Float32Array(TOTAL))

  const size = Math.round((rate / 100) * TOTAL)
  const sample = new Set(order.slice(0, size))
  let hits = 0
  for (const i of sample) if (matches[i]) hits++
  const estimate = Math.max(1, Math.round((hits / size) * TOTAL))
  const error = Math.max(estimate / actual, actual / estimate)

  const [canvasRef] = useCanvas(({ ctx, w, h, dt, still }) => {
    const pad = Math.min(32, w * 0.06)
    const stepX = (w - pad * 2) / (COLS - 1)
    const stepY = (h - pad * 2) / (ROWS - 1)
    const full = Math.min(stepX, stepY) * 0.34
    const ease = still ? 1 : 1 - Math.exp(-dt * 10)
    for (let i = 0; i < TOTAL; i++) {
      const s = (shown.current[i] += ((sample.has(i) ? 1 : 0) - shown.current[i]) * ease)
      ctx.beginPath()
      ctx.arc(pad + (i % COLS) * stepX, pad + Math.floor(i / COLS) * stepY, 1.1 + (full - 1.1) * s, 0, Math.PI * 2)
      ctx.fillStyle = matches[i] ? color.lavender : color.muted
      ctx.globalAlpha = matches[i] ? 0.4 + 0.6 * s : 0.28 + 0.12 * s
      ctx.fill()
    }
    ctx.globalAlpha = 1
  })

  const readouts = [[copy.sampled, `${size} of ${TOTAL}`], [copy.estimate, estimate], [copy.actual, actual], [copy.error, error.toFixed(2)]]

  return (
    <div className="demo">
      <div className="demo__stage"><canvas ref={canvasRef} role="img" aria-label={copy.label} /></div>
      <dl className="readouts">
        {readouts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
      </dl>
      <div className="demo__controls">
        <label className="slider">
          <span>{copy.rate} <strong>{rate}%</strong></span>
          <input type="range" min="2" max="100" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
        </label>
        <button type="button" className="btn btn--line" onClick={() => setOrder(shuffle())}>{copy.again}</button>
      </div>
      <p className="demo__note">{copy.note}</p>
    </div>
  )
}
