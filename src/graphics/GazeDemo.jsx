import { useEffect, useRef, useState } from 'react'
import { color, useCanvas } from './useCanvas.js'
import { demos } from '../data.js'

const copy = demos.gaze
const TURN = Math.PI * 2

// Wireframe eyeballs: rings around the gaze axis, plus meridians running to the back.
function drawEye(ctx, cx, cy, R, target, light) {
  const d = [target.x - cx, target.y - cy, R * 2.4]
  const len = Math.hypot(...d)
  const f = d.map((v) => v / len)
  const flat = Math.hypot(f[0], f[2])
  const r = [f[2] / flat, 0, -f[0] / flat]
  const u = [f[1] * r[2], f[2] * r[0] - f[0] * r[2], -f[1] * r[0]]
  const at = (theta, phi) => {
    const s = Math.sin(theta)
    const p = [0, 1, 2].map((k) => f[k] * Math.cos(theta) + (r[k] * Math.cos(phi) + u[k] * Math.sin(phi)) * s)
    return [cx + p[0] * R, cy + p[1] * R, p[2]]
  }
  const trace = (points, alpha, width) => {
    ctx.lineWidth = width
    for (const front of [false, true]) {
      ctx.globalAlpha = (front ? alpha : alpha * 0.18) * light
      ctx.beginPath()
      for (let i = 1; i < points.length; i++) {
        if ((points[i][2] + points[i - 1][2] > 0) !== front) continue
        ctx.moveTo(points[i - 1][0], points[i - 1][1])
        ctx.lineTo(points[i][0], points[i][1])
      }
      ctx.stroke()
    }
  }
  const circle = (theta) => Array.from({ length: 65 }, (_, i) => at(theta, (i / 64) * TURN))
  const fill = (theta, style, alpha) => {
    ctx.globalAlpha = alpha
    ctx.fillStyle = style
    ctx.beginPath()
    circle(theta).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)))
    ctx.fill()
  }

  const pupil = 0.17 + (1 - light) * 0.13
  ctx.strokeStyle = color.lavender
  for (const theta of [0.85, 1.2, 1.57, 1.95, 2.35]) trace(circle(theta), 0.4, 1)
  for (let m = 0; m < 12; m++) {
    trace(Array.from({ length: 33 }, (_, i) => at(0.5 + (i / 32) * 2.6, (m / 12) * TURN)), 0.3, 1)
  }
  fill(0.5, color.lavender, 0.2 * light)
  for (let m = 0; m < 40; m++) trace([at(pupil + 0.04, (m / 40) * TURN), at(0.47, (m / 40) * TURN)], 0.55, 1)
  trace(circle(0.5), 1, 2)
  fill(pupil, color.bg, 1)
  trace(circle(pupil), 1, 1.5)
  return at(0, 0)
}

export default function GazeDemo() {
  const [light, setLight] = useState(100)
  const pointer = useRef(null)
  const look = useRef(null)

  const [canvasRef, redraw] = useCanvas(({ ctx, w, h, t, dt, still }) => {
    const box = ctx.canvas.getBoundingClientRect()
    const target = pointer.current
      ? { x: pointer.current.x - box.left, y: pointer.current.y - box.top }
      : { x: w * (0.5 + 0.28 * Math.sin(t * 0.5)), y: h * (0.5 + 0.22 * Math.cos(t * 0.65)) }
    look.current ??= { ...target }
    const ease = still ? 1 : 1 - Math.exp(-dt * 7)
    look.current.x += (target.x - look.current.x) * ease
    look.current.y += (target.y - look.current.y) * ease
    const { x, y } = look.current

    const R = Math.min(w * 0.17, h * 0.34)
    const level = 0.25 + 0.75 * (light / 100)
    const poles = [-1, 1].map((side) => drawEye(ctx, w / 2 + side * R * 1.4, h / 2, R, look.current, level))

    // Sensor noise, as in a low-light image.
    ctx.fillStyle = color.text
    for (let i = 0; i < (1 - light / 100) * 1100; i++) {
      ctx.globalAlpha = Math.random() * 0.3
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.3, 1.3)
    }

    ctx.strokeStyle = ctx.fillStyle = color.text
    ctx.lineWidth = 1.25
    ctx.globalAlpha = 0.85
    ctx.beginPath()
    for (const [px, py] of poles) { ctx.moveTo(px, py); ctx.lineTo(x, y) }
    ctx.stroke()
    ctx.globalAlpha = 1
    ctx.beginPath()
    ctx.arc(x, y, 3, 0, TURN)
    ctx.fill()
    ctx.beginPath()
    ctx.arc(x, y, 9, 0, TURN)
    ctx.stroke()
  })

  useEffect(() => {
    const onMove = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY }
      redraw()
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onMove)
    }
  }, [redraw])

  return (
    <div className="demo">
      <div className="demo__stage"><canvas ref={canvasRef} role="img" aria-label={copy.label} /></div>
      <div className="demo__controls">
        <label className="slider">
          <span>{copy.light} <strong>{light}%</strong></span>
          <input type="range" min="10" max="100" value={light} onChange={(e) => setLight(Number(e.target.value))} />
        </label>
      </div>
      <p className="demo__note">{copy.note}</p>
    </div>
  )
}
