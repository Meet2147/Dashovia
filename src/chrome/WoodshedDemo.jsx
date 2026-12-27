import { useState } from "react"

const SPEEDS = [85, 90, 95, 100]
const REPS = 2
const START = { step: 0, rep: 0, locked: false }

export default function WoodshedDemo() {
  const [state, setState] = useState(START)
  const { step, rep, locked } = state

  function clean() {
    setState((s) => {
      if (s.locked) return START
      if (s.rep + 1 < REPS) return { ...s, rep: s.rep + 1 }
      if (s.step < SPEEDS.length - 1) return { ...s, step: s.step + 1, rep: 0 }
      return { ...s, rep: REPS, locked: true }
    })
  }
  const missed = () => setState((s) => ({ step: Math.max(0, s.step - 1), rep: 0, locked: false }))

  return (
    <figure className="demo ws">
      <div className="ws-top">
        <div aria-live="polite">
          <span className="ws-speed">{SPEEDS[step]}%</span>
          <span className="ws-state">{locked ? "Locked in" : `Rep ${rep + 1} of ${REPS}`}</span>
        </div>
        <div className={`ws-drum ${locked ? "is-locked" : ""}`} aria-hidden="true">
          {Array.from({ length: REPS }, (_, i) => (
            <span key={i} className={i < rep ? "is-on" : ""} />
          ))}
        </div>
      </div>

      <div className="ws-ladder" aria-hidden="true">
        {SPEEDS.map((speed, i) => (
          <div key={speed} className={i < step || locked ? "is-done" : i === step ? "is-now" : ""}>
            <span style={{ height: `${22 + i * 20}%` }} />
            {speed}
          </div>
        ))}
      </div>

      <div className="ws-buttons">
        <button type="button" className="ws-clean" onClick={clean}>
          {locked ? "Start again" : "Clean rep"}
        </button>
        <button type="button" onClick={missed}>
          Missed it
        </button>
      </div>
      <figcaption>Play it clean and the speed steps up. Miss it and you drop back one.</figcaption>
    </figure>
  )
}
