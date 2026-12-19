import { useCallback, useEffect, useRef } from 'react'

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Runs `draw({ ctx, w, h, t, dt, still })` on a crisp, resizing canvas.
// Pauses off screen. With reduced motion it draws single frames, on demand via redraw().
export function useCanvas(draw) {
  const ref = useRef(null)
  const drawRef = useRef(draw)
  const redrawRef = useRef(() => {})

  useEffect(() => {
    drawRef.current = draw
    redrawRef.current()
  })

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = prefersReducedMotion()
    let frame = 0
    let last = 0
    let visible = false

    const paint = (now) => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0
      last = now
      drawRef.current({ ctx, w, h, t: still ? 0 : now / 1000, dt, still })
    }
    const loop = (now) => {
      paint(now)
      frame = requestAnimationFrame(loop)
    }
    const redraw = () => { if (still) paint(performance.now()) }
    redrawRef.current = redraw

    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return
      visible = entry.isIntersecting
      cancelAnimationFrame(frame)
      last = 0
      if (visible && !still) frame = requestAnimationFrame(loop)
      else redraw()
    })
    seen.observe(canvas)
    const sized = new ResizeObserver(() => paint(performance.now()))
    sized.observe(canvas)

    return () => {
      cancelAnimationFrame(frame)
      seen.disconnect()
      sized.disconnect()
      redrawRef.current = () => {}
    }
  }, [])

  const redraw = useCallback(() => redrawRef.current(), [])
  return [ref, redraw]
}

export const pointIn = (event) => {
  const box = event.currentTarget.getBoundingClientRect()
  return { x: event.clientX - box.left, y: event.clientY - box.top }
}

// Keep in step with the tokens in App.css.
export const color = {
  bg: '#0e0b16', surface: '#151121', text: '#efecf8', muted: '#a8a1bd',
  lavender: '#bfaef5', violet: '#8468d6', alert: '#ff9aa8',
}
