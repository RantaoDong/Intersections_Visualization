import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import concepts from './concepts.json'
import { findRelation, type Id } from './relations'
import './style.css'

// Preferred horizontal and vertical positions, type size and ink.
const anchors: Record<Id, [number, number, number, number]> = {
  photo: [22, 10, 32, 1],
  desire: [48, 6, 46, 2],
  adhd: [75, 11, 34, 0],
  language: [11, 28, 34, 0],
  queer: [35, 24, 55, 3],
  tech: [60, 22, 32, 1],
  body: [86, 30, 36, 2],
  intimacy: [23, 43, 43, 2],
  art: [50, 40, 58, 0],
  neuro: [72, 45, 38, 1],
  kink: [10, 61, 40, 1],
  identity: [36, 57, 49, 0],
  feminism: [60, 60, 46, 3],
  cinema: [88, 63, 38, 0],
  cs: [22, 78, 35, 0],
  perception: [47, 75, 35, 1],
  ace: [75, 79, 44, 2],
  power: [34, 94, 37, 2],
  consent: [58, 91, 32, 0],
  creativity: [82, 96, 34, 1],
}
const ids = Object.keys(anchors) as Id[]
const italic = new Set<Id>([
  'desire',
  'queer',
  'intimacy',
  'art',
  'feminism',
  'cinema',
  'power',
  'creativity',
])
const theme = {
  ink: ['#f5edff', '#c6b7fc', '#ffbadb', '#ff94ca'],
  faint: 0.085,
  minimum: 0.34,
  range: 0.61,
  mobileScale: 0.57,
  desktopScale: 1,
  selection: 1.07,
  maxDiameter: 660,
  noteSize: 17,
  labelSize: 40,
}
const measure = document.createElement('canvas').getContext('2d')!
function width(id: Id, size: number) {
  measure.font =
    (italic.has(id) ? 'italic ' : '') + size + 'px "Times New Roman", serif'
  return measure.measureText(concepts[id]).width
}

function layout(w: number, h: number) {
  const narrow = w < 760
  const rows = narrow ? 10 : 6
  const step = h / rows
  const scale = narrow
    ? theme.mobileScale
    : Math.min((theme.desktopScale * w) / 1280, step / 85, 1.4)
  const points = new Map<Id, { left: number; top: number; fontSize: number }>()
  let index = 0
  for (let r = 0; r < rows; r++) {
    const count = narrow ? 2 : [3, 4, 3, 4, 3, 3][r]
    const row = ids.slice(index, index + count)
    index += count
    const sizes = row.map((id) => Math.round(anchors[id][2] * scale))
    const gap = narrow ? 14 : 22
    const available = w - gap * (count + 1)
    const fit = Math.min(
      1,
      available /
        row.reduce((sum, id, i) => sum + width(id, sizes[i]) * 1.1, 0),
    )
    const fonts = sizes.map((size) => Math.floor(size * fit))
    const halves = row.map((id, i) => width(id, fonts[i]) * 0.55)
    let edge = gap
    row.forEach((id, i) => {
      const [x, y] = anchors[id]
      const limit =
        w -
        halves.slice(i + 1).reduce((sum, v) => sum + 2 * v + gap, gap) -
        halves[i]
      const target = narrow
        ? w * (0.24 + i * 0.51 + 0.075 * Math.sin(4 * r + i))
        : (w * x) / 100
      const left = Math.min(limit, Math.max(edge + halves[i], target))
      edge = left + halves[i] + gap
      // Keep a full touch target between adjacent bands even on short screens.
      const center = step * (r + 0.5)
      const drift = narrow
        ? step * 0.14 * Math.cos(r * 3 + i * 3)
        : (h * y) / 100 - center
      const room = Math.max(0, (step - Math.max(46, 60 * scale)) / 2)
      const top = center + Math.max(-room, Math.min(room, drift))
      points.set(id, { left, top, fontSize: fonts[i] })
    })
  }
  return points
}

function App() {
  const stage = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState([0, 0])
  const [selected, select] = useState<Id[]>([])
  const [a, b] = selected
  const relation = b && findRelation(a, b)
  const back = () => select((current) => current.slice(0, -1))
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setSize([entry.contentRect.width, entry.contentRect.height]),
    )
    observer.observe(stage.current!)
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') back()
    }
    window.addEventListener('keydown', escape)
    return () => {
      observer.disconnect()
      window.removeEventListener('keydown', escape)
    }
  }, [])
  const [w, h] = size
  const points = layout(w, h)
  const vertical = w < 760 || h < 440
  const d = Math.min(
    theme.maxDiameter,
    vertical ? Math.min(w * 0.98, h / 1.44) : Math.min(w / 1.54, h),
  )
  return (
    <main onClick={back}>
      <header>
        <h1>
          <span className="mark" />
          Intersections
        </h1>
        <nav onClick={(event) => event.stopPropagation()}>
          {b && <button onClick={back}>← Back</button>}
          <button disabled={!a} onClick={() => select([])}>
            <span aria-hidden="true">↺</span> Reset
          </button>
        </nav>
      </header>
      <div
        className="stage"
        ref={stage}
        style={{ visibility: w ? 'visible' : 'hidden' }}
      >
        {[-1, 1].map((side) => (
          <div
            key={side}
            className="orb"
            style={{
              width: d,
              height: d,
              opacity: b ? 1 : 0,
              transform: `translate(-50%,-50%) translate${vertical ? 'Y' : 'X'}(${side * (b ? (vertical ? 21 : 26) : 40)}%) scale(${b ? 1 : 0.6})`,
            }}
          />
        ))}
        {w > 0 &&
          ids.map((id) => {
            const pos = points.get(id)!
            const active = selected.includes(id)
            const side = id === a ? -1 : 1
            const paired = b && active
            const offset = side * d * (vertical ? 0.35 : 0.49)
            const label = Math.min(theme.labelSize, d * 0.076)
            const opacity =
              !a || active
                ? 1
                : b
                  ? theme.faint
                  : theme.minimum +
                    theme.range * (findRelation(a, id)?.weight ?? 0)
            return (
              <button
                key={id}
                className="word"
                aria-pressed={active}
                disabled={!!b && !active}
                onClick={(event) => {
                  event.stopPropagation()
                  if (active) back()
                  else select([...selected, id])
                }}
                style={{
                  left:
                    paired && !vertical
                      ? w / 2 + offset
                      : paired
                        ? w / 2
                        : pos.left,
                  top:
                    paired && vertical
                      ? h / 2 + offset
                      : paired
                        ? h / 2
                        : pos.top,
                  fontSize: paired
                    ? Math.min(
                        label,
                        (label * d * (vertical ? 0.8 : 0.4)) / width(id, label),
                      )
                    : pos.fontSize,
                  fontStyle: italic.has(id) ? 'italic' : 'normal',
                  color: active ? 'white' : theme.ink[anchors[id][3]],
                  opacity,
                  scale: active && !b ? theme.selection : 1,
                }}
              >
                {concepts[id]}
              </button>
            )
          })}
        <section
          aria-live="polite"
          className={b ? 'visible' : ''}
          style={{
            width: d * (vertical ? 0.72 : 0.41),
            fontSize: Math.min(theme.noteSize, Math.max(14, d * 0.039)),
          }}
        >
          {b && (
            <>
              <small>{relation?.status ?? 'Unmapped'}</small>
              <strong>{relation?.keywords ?? 'To explore'}</strong>
              {relation?.explanation ??
                'This intersection has yet to be explored.'}
            </>
          )}
        </section>
      </div>
      <footer aria-live="polite">
        {b
          ? 'Tap outside to go back'
          : a
            ? 'Select another concept'
            : 'Select a concept to begin'}
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
