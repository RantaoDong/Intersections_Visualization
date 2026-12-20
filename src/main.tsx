import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import concepts from './concepts.json'
import { findRelation, type Id } from './relations'
import './style.css'

// Preferred horizontal and vertical positions, type size and ink.
const anchors: Record<Id, [number, number, number, number]> = {
  photo: [22, 12, 36, 1],
  queer: [50, 6, 51, 2],
  education: [79, 14, 37, 0],
  kink: [11, 33, 44, 0],
  neuro: [37, 27, 38, 0],
  art: [68, 34, 54, 1],
  feminism: [24, 50, 47, 2],
  cinema: [85, 49, 42, 2],
  cs: [53, 47, 37, 1],
  care: [30, 72, 43, 1],
  ace: [65, 68, 49, 0],
  gender: [85, 82, 39, 1],
  disability: [31, 88, 39, 0],
  ecology: [56, 94, 43, 2],
}
const desktop: Id[][] = [
  ['photo', 'queer', 'education'],
  ['kink', 'neuro', 'art'],
  ['feminism', 'cs', 'cinema'],
  ['care', 'ace'],
  ['disability', 'ecology', 'gender'],
]
const mobile: Id[][] = [
  ['photo', 'queer'],
  ['kink', 'education'],
  ['neuro', 'art'],
  ['cinema', 'feminism'],
  ['cs', 'care'],
  ['gender', 'ace'],
  ['disability', 'ecology'],
]
const ids = desktop.flat()
const italic = new Set<Id>([
  'queer',
  'art',
  'feminism',
  'care',
  'ecology',
  'cinema',
])
const theme = {
  ink: ['#f5edff', '#c6b7fc', '#ffbadb', '#ff94ca'],
  faint: 0.045,
  minimum: 0.38,
  range: 0.56,
  mobileScale: 0.63,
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
  const bands = narrow ? mobile : desktop
  const step = h / bands.length
  const scale = narrow
    ? theme.mobileScale
    : Math.min((theme.desktopScale * w) / 1280, step / 85, 1.4)
  const points = new Map<Id, { left: number; top: number; fontSize: number }>()

  for (let r = 0; r < bands.length; r++) {
    const row = bands[r]
    const count = row.length
    const sizes = row.map((id) => Math.round(anchors[id][2] * scale))
    const gap = narrow ? Math.min(24, w * 0.055) : 32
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
        ? w * (0.24 + i * 0.51 + 0.105 * Math.sin(4 * r + i))
        : (w * x) / 100
      const left = Math.min(limit, Math.max(edge + halves[i], target))
      edge = left + halves[i] + gap
      // Keep a full touch target between adjacent bands even on short screens.
      const center = step * (r + 0.5)
      const drift = narrow
        ? step * 0.19 * Math.cos(r * 2.2 + i * 3)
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
    vertical ? Math.min(w * 0.98, h / 1.27) : Math.min(w / 1.4, h),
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
              transform: `translate(-50%,-50%) translate${vertical ? 'Y' : 'X'}(${side * (b ? (vertical ? 10 : 18) : 40)}%) scale(${b ? 1 : 0.6})`,
            }}
          />
        ))}
        {w > 0 &&
          ids.map((id) => {
            const pos = points.get(id)!
            const active = selected.includes(id)
            const side = id === a ? -1 : 1
            const paired = b && active
            const offset = side * d * (vertical ? 0.467 : 0.495)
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
                        (label * d * (vertical ? 0.62 : 0.308)) /
                          width(id, label),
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
            width: d * (vertical ? 0.75 : 0.5),
            fontSize: Math.min(
              theme.noteSize,
              Math.max(14, d * (vertical ? 0.04 : 0.03)),
            ),
          }}
        >
          {b && (
            <>
              <small>{relation?.lens ?? 'Unmapped'}</small>
              <strong>{relation?.keywords ?? 'To explore'}</strong>
              {relation?.explanation ??
                'This intersection has yet to be explored.'}
              {relation && <p>{relation.significance}</p>}
            </>
          )}
        </section>
      </div>
      <footer aria-live="polite">
        {b ? (
          relation ? (
            <>
              <span>In practice</span> {relation.example}
            </>
          ) : (
            'Tap outside to go back'
          )
        ) : a ? (
          'Select another concept'
        ) : (
          'Select a concept to begin'
        )}
      </footer>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
