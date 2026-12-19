import { useRef } from 'react'
import { color, pointIn, useCanvas } from './useCanvas.js'
import { demos } from '../data.js'

const copy = demos.stereo
const EYE_GAP = 0.16

// A wireframe virtual classroom: one scene, drawn once per eye with a small offset.
// Each panel is [centre x, depth, half width, bottom, top, turn towards the viewer].
const panels = [[0, 6, 1.5, 0.7, 2.5, 0], [-2.7, 5, 0.95, 0.8, 2.2, 0.6], [2.7, 5, 0.95, 0.8, 2.2, -0.6]]
const desks = [[-1.15, 3.6], [1.15, 3.6]]

function drawEye(ctx, x0, w, h, eye, yaw, pitch) {
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(x0, 0, w, h, 14)
  ctx.clip()
  const focal = w * 0.85
  const horizon = h * 0.46 + pitch * focal
  const project = (x, y, z) => {
    const rx = (x - eye) * Math.cos(yaw) - z * Math.sin(yaw)
    const rz = Math.max(0.2, (x - eye) * Math.sin(yaw) + z * Math.cos(yaw))
    return [x0 + w / 2 + (rx / rz) * focal, horizon - ((y - 1.35) / rz) * focal, focal / rz]
  }

  const line = (points, close) => {
    ctx.beginPath()
    points.forEach((p, i) => {
      const [x, y] = project(...p)
      if (i) ctx.lineTo(x, y)
      else ctx.moveTo(x, y)
    })
    if (close) ctx.closePath()
  }
  const stroke = (alpha, width = 1) => {
    ctx.globalAlpha = alpha
    ctx.lineWidth = width
    ctx.stroke()
  }

  ctx.fillStyle = color.bg
  ctx.fillRect(x0, 0, w, h)
  ctx.strokeStyle = color.lavender
  ctx.lineJoin = 'round'
  for (let i = -8; i <= 8; i++) { line([[i, 0, 1.2], [i, 0, 14]]); stroke(0.2) }
  for (let z = 1.2; z < 14; z++) { line([[-8, 0, z], [8, 0, z]]); stroke(0.34 * (1 - z / 15)) }

  panels.forEach(([cx, cz, half, low, high, turn], n) => {
    const at = (u, y) => [cx + u * half * Math.cos(turn), y, cz - Math.abs(u * half * Math.sin(turn)) * Math.sign(u * turn || 1)]
    line([at(-1, low), at(1, low), at(1, high), at(-1, high)], true)
    ctx.globalAlpha = 1
    ctx.fillStyle = color.surface
    ctx.fill()
    stroke(0.95, 1.5)
    const span = high - low
    if (n === 0) {
      line(Array.from({ length: 25 }, (_, i) => {
        const u = -0.8 + (i / 24) * 1.6
        return at(u, low + span * (0.48 + 0.24 * Math.sin(u * 4.5)))
      }))
      stroke(1, 2)
      line([at(-0.8, low + span * 0.15), at(0.8, low + span * 0.15)])
      stroke(0.4)
    } else {
      for (const [k, end] of [0.7, 0.3, 0.55, 0.1].entries()) {
        line([at(-0.75, high - span * (0.22 + k * 0.19)), at(end, high - span * (0.22 + k * 0.19))])
        stroke(0.5, 1.5)
      }
    }
  })

  for (const [x, z] of desks) {
    const top = [[x - 0.6, 0.75, z - 0.3], [x + 0.6, 0.75, z - 0.3], [x + 0.6, 0.75, z + 0.3], [x - 0.6, 0.75, z + 0.3]]
    for (const [lx, ly, lz] of top) { line([[lx, 0, lz], [lx, ly, lz]]); stroke(0.6) }
    line(top, true)
    ctx.globalAlpha = 0.9
    ctx.fillStyle = color.violet
    ctx.fill()
    stroke(1)
  }
  ctx.globalAlpha = 1
  ctx.restore()
}

export default function StereoDemo() {
  const aim = useRef(null)
  const view = useRef({ yaw: 0, pitch: 0 })

  const [canvasRef, redraw] = useCanvas(({ ctx, w, h, t, dt, still }) => {
    const target = aim.current ?? { yaw: Math.sin(t * 0.5) * 0.22, pitch: Math.sin(t * 0.37) * 0.04 }
    const ease = still ? 1 : 1 - Math.exp(-dt * 6)
    view.current.yaw += (target.yaw - view.current.yaw) * ease
    view.current.pitch += (target.pitch - view.current.pitch) * ease
    const gap = 12
    const lens = (w - gap) / 2
    drawEye(ctx, 0, lens, h, -EYE_GAP / 2, view.current.yaw, view.current.pitch)
    drawEye(ctx, lens + gap, lens, h, EYE_GAP / 2, view.current.yaw, view.current.pitch)
  })

  return (
    <div className="demo">
      <div className="demo__stage demo__stage--inset">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={copy.label}
          onPointerMove={(e) => {
            const { x, y } = pointIn(e)
            aim.current = {
              yaw: (x / e.currentTarget.clientWidth - 0.5) * 1.1,
              pitch: (y / e.currentTarget.clientHeight - 0.5) * 0.4,
            }
            redraw()
          }}
          onPointerLeave={() => { aim.current = null; redraw() }}
        />
      </div>
      <p className="demo__note">{copy.note}</p>
    </div>
  )
}
