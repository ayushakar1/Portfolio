import { useEffect, useState } from 'react'
import { prefersReducedMotion } from './useCanvas.js'
import { demos } from '../data.js'

const copy = demos.assistant

export default function AssistantDemo() {
  const [picked, setPicked] = useState(0)
  const [typed, setTyped] = useState(copy.requests[0].config.length)
  const { config } = copy.requests[picked]

  useEffect(() => {
    if (typed >= config.length) return
    const timer = setTimeout(() => setTyped((n) => n + 3), 16)
    return () => clearTimeout(timer)
  }, [typed, config])

  const pick = (i) => {
    setPicked(i)
    setTyped(prefersReducedMotion() ? copy.requests[i].config.length : 0)
  }

  return (
    <div className="demo demo--text">
      <div className="requests" role="group" aria-label={copy.label}>
        {copy.requests.map((r, i) => (
          <button type="button" key={r.ask} aria-pressed={i === picked} onClick={() => pick(i)}>{r.ask}</button>
        ))}
      </div>
      <pre className="config">
        {config.slice(0, typed)}
        <span className="config__rest" aria-hidden="true">{config.slice(typed)}</span>
      </pre>
      <p className="demo__note">{copy.note}</p>
    </div>
  )
}
