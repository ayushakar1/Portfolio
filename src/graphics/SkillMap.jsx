import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { skills, skillMap } from '../data.js'

// Pick a skill and lines connect it to the work where it was used.
export default function SkillMap() {
  const [active, setActive] = useState(skillMap.start)
  const [lines, setLines] = useState([])
  const root = useRef(null)
  const used = skillMap.usedIn[active]

  const measure = useCallback(() => {
    const el = root.current
    const from = el.querySelector('[aria-pressed="true"]')?.getBoundingClientRect()
    const box = el.getBoundingClientRect()
    if (!from) return
    setLines([...el.querySelectorAll('[data-used="true"]')].map((item) => {
      const to = item.getBoundingClientRect()
      const x1 = from.right - box.left
      const y1 = from.top + from.height / 2 - box.top
      const x2 = to.left - box.left
      const y2 = to.top + to.height / 2 - box.top
      const bend = Math.max(40, (x2 - x1) / 2)
      return `M${x1},${y1} C${x1 + bend},${y1} ${x2 - bend},${y2} ${x2},${y2}`
    }))
  }, [])

  useLayoutEffect(measure, [active, measure])
  useEffect(() => {
    const sized = new ResizeObserver(measure)
    sized.observe(root.current)
    document.fonts?.ready.then(() => root.current && measure())
    return () => sized.disconnect()
  }, [measure])

  return (
    <div className="map" ref={root}>
      <svg className="map__lines" aria-hidden="true">
        {lines.map((d) => <path key={active + d} d={d} pathLength="1" />)}
      </svg>
      <div className="map__skills">
        <p>{skillMap.hint}</p>
        {skills.map(([group, items]) => (
          <div key={group}>
            <h3>{group}</h3>
            <ul className="chips">
              {items.map((skill) => (
                <li key={skill}>
                  {skillMap.usedIn[skill] ? (
                    <button
                      type="button"
                      aria-pressed={skill === active}
                      onClick={() => setActive(skill)}
                      onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(skill) }}
                    >{skill}</button>
                  ) : <span>{skill}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="map__work">
        <h3 aria-live="polite">{skillMap.heading(active)}</h3>
        <ul>
          {skillMap.work.map(({ id, title, href }) => (
            <li key={id} data-used={used.includes(id)}><a href={href}>{title}</a></li>
          ))}
        </ul>
      </div>
    </div>
  )
}
