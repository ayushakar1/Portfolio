import { useRef, useState } from 'react'
import { color, pointIn, useCanvas } from './useCanvas.js'
import { profile, cluster as copy } from '../data.js'

// A small live system. Requests start at the outer nodes and hop to the hub (the photo)
// along the shortest healthy path; taking a node down makes traffic reroute.
const DOWN_FOR = 7
const ring = (count, radius, offset, sizes, fills) =>
  Array.from({ length: count }, (_, i) => {
    const angle = offset + (i / count) * Math.PI * 2
    const r = radius + (i % 2 ? 0.018 : -0.012)
    return { x: 0.5 + Math.cos(angle) * r, y: 0.5 + Math.sin(angle) * r, size: sizes[i % sizes.length], fill: fills[i % fills.length], phase: i * 1.7 }
  })

const INNER = 6
const OUTER = 9
const layout = [
  { x: 0.5, y: 0.5, size: 0.2, phase: 0 },
  ...ring(INNER, 0.315, 0.35, [0.02, 0.015, 0.024], [color.lavender, color.violet, color.lavender]),
  ...ring(OUTER, 0.448, 0.1, [0.011, 0.015, 0.009], [color.violet, color.lavender]),
]
const edges = []
for (let i = 1; i <= INNER; i++) {
  edges.push([0, i], [i, (i % INNER) + 1])
}
for (let i = INNER + 1; i < layout.length; i++) {
  const near = Array.from({ length: INNER }, (_, k) => k + 1)
    .sort((a, b) => dist(layout[i], layout[a]) - dist(layout[i], layout[b]))
  edges.push([i, near[0]], [i, near[1]], [i, i + 1 < layout.length ? i + 1 : INNER + 1])
}
const neighbours = layout.map((_, i) => edges.flatMap(([a, b]) => (a === i ? [b] : b === i ? [a] : [])))

function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) }

// Next hop towards the hub for every node (Dijkstra from the hub, skipping dead nodes).
function route(down) {
  const cost = layout.map((_, i) => (i ? Infinity : 0))
  const next = layout.map(() => null)
  const open = new Set(layout.keys())
  while (open.size) {
    const at = [...open].reduce((best, i) => (cost[i] < cost[best] ? i : best))
    open.delete(at)
    if (cost[at] === Infinity) break
    for (const n of neighbours[at]) {
      const through = cost[at] + dist(layout[at], layout[n]) + 0.02
      if (!down.has(n) && through < cost[n]) { cost[n] = through; next[n] = at }
    }
  }
  return next
}

const freshState = () => ({ down: new Map(), next: route(new Map()), packets: [], spawn: 0, time: 0, hover: -1 })

export default function Cluster() {
  const sim = useRef(null)
  const [down, setDown] = useState(0)

  const [canvasRef, redraw] = useCanvas(({ ctx, w, h, t, dt, still }) => {
    const s = (sim.current ??= freshState())
    s.time += dt
    const pos = layout.map((n, i) => ({
      x: (n.x + (i ? Math.sin(t * 0.6 + n.phase) * 0.006 : 0)) * w,
      y: (n.y + (i ? Math.cos(t * 0.5 + n.phase) * 0.006 : 0)) * h,
    }))

    for (const [i, until] of s.down) {
      if (s.time > until) {
        s.down.delete(i)
        s.next = route(s.down)
        setDown(s.down.size)
      }
    }

    s.spawn -= dt
    if (!still && s.spawn <= 0) {
      s.spawn = 0.13
      const from = INNER + 1 + Math.floor(Math.random() * OUTER)
      if (s.next[from] !== null && !s.down.has(from)) s.packets.push({ from, to: s.next[from], at: 0 })
    }
    s.packets = s.packets.filter((p) => {
      p.at += (dt * 0.2 * w) / Math.hypot(pos[p.to].x - pos[p.from].x, pos[p.to].y - pos[p.from].y)
      if (p.at < 1) return true
      if (p.to === 0 || s.next[p.to] === null) return false
      p.from = p.to
      p.to = s.next[p.from]
      p.at = 0
      return true
    })

    ctx.lineCap = 'round'
    for (const [a, b] of edges) {
      const dead = s.down.has(a) || s.down.has(b)
      const active = !dead && (s.next[a] === b || s.next[b] === a)
      ctx.strokeStyle = color.lavender
      ctx.globalAlpha = dead ? 0.14 : active ? 0.55 : 0.16
      ctx.lineWidth = active ? 1.25 : 1
      ctx.setLineDash(dead ? [3, 7] : [])
      ctx.beginPath()
      ctx.moveTo(pos[a].x, pos[a].y)
      ctx.lineTo(pos[b].x, pos[b].y)
      ctx.stroke()
    }
    ctx.setLineDash([])
    ctx.globalAlpha = 1

    for (const p of s.packets) {
      const x = pos[p.from].x + (pos[p.to].x - pos[p.from].x) * p.at
      const y = pos[p.from].y + (pos[p.to].y - pos[p.from].y) * p.at
      ctx.fillStyle = color.text
      for (const [r, alpha] of [[6, 0.16], [2.2, 1]]) {
        ctx.globalAlpha = alpha
        ctx.beginPath()
        ctx.arc(x, y, r, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    for (let i = 1; i < layout.length; i++) {
      const { x, y } = pos[i]
      const r = Math.max(s.down.has(i) ? 9 : 4, layout[i].size * w) * (s.hover === i ? 1.25 : 1)
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      if (s.down.has(i)) {
        ctx.fillStyle = color.bg
        ctx.fill()
        ctx.strokeStyle = color.alert
        ctx.lineWidth = 1.5
        ctx.stroke()
        const k = r * 0.38
        ctx.beginPath()
        ctx.moveTo(x - k, y - k); ctx.lineTo(x + k, y + k)
        ctx.moveTo(x + k, y - k); ctx.lineTo(x - k, y + k)
        ctx.stroke()
      } else {
        ctx.fillStyle = layout[i].fill
        ctx.fill()
        ctx.beginPath()
        ctx.arc(x, y, r + 5, 0, Math.PI * 2)
        ctx.strokeStyle = layout[i].fill
        ctx.globalAlpha = s.hover === i ? 0.8 : 0.28
        ctx.lineWidth = 1
        ctx.stroke()
        ctx.globalAlpha = 1
      }
    }
  })

  const hit = (event) => {
    const { x, y } = pointIn(event)
    const size = event.currentTarget.clientWidth
    let best = -1
    let closest = Infinity
    for (let i = 1; i < layout.length; i++) {
      const d = Math.hypot(layout[i].x * size - x, layout[i].y * size - y)
      if (d < Math.max(24, layout[i].size * size + 6) && d < closest) { best = i; closest = d }
    }
    return best
  }

  const toggle = (i) => {
    const s = (sim.current ??= freshState())
    if (i < 1) return
    if (s.down.has(i)) s.down.delete(i)
    else {
      s.down.set(i, s.time + DOWN_FOR)
      // Requests heading for the dead node turn back and find another way.
      s.packets = s.packets.filter((p) => p.from !== i || p.at > 0.5)
      for (const p of s.packets) if (p.to === i) { p.to = p.from; p.from = i; p.at = 1 - p.at }
    }
    s.next = route(s.down)
    setDown(s.down.size)
    redraw()
  }

  const breakOne = () => {
    const s = (sim.current ??= freshState())
    const healthy = Array.from({ length: INNER }, (_, i) => i + 1).filter((i) => !s.down.has(i))
    if (healthy.length) toggle(healthy[Math.floor(Math.random() * healthy.length)])
  }

  return (
    <div className="cluster">
      <div className="cluster__stage">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          onClick={(e) => toggle(hit(e))}
          onPointerMove={(e) => {
            const i = hit(e)
            if (sim.current) sim.current.hover = i
            e.currentTarget.style.cursor = i > 0 ? 'pointer' : ''
          }}
          onPointerLeave={() => { if (sim.current) sim.current.hover = -1 }}
        />
        <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="720" height="720" />
      </div>
      <div className="cluster__caption">
        <p aria-live="polite">{down ? copy.broken(down) : copy.healthy}</p>
        <button type="button" className="link" onClick={breakOne}>{copy.action}</button>
      </div>
    </div>
  )
}
