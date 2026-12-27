import { useState } from "react"

export default function NahDemo() {
  const [on, setOn] = useState(true)
  return (
    <figure className={`demo nah ${on ? "is-on" : ""}`}>
      <div className="nah-bar">
        <button type="button" role="switch" aria-checked={on} onClick={() => setOn(!on)}>
          <span className="nah-knob" aria-hidden="true" />
          Nah is {on ? "on" : "off"}
        </button>
        <span className="nah-grade" aria-hidden={!on}>
          <span className="sr-only">Grade </span>D
        </span>
      </div>

      <div className="nah-shop">
        <p className="nah-title">Your cart</p>
        <Row note="This was ticked before you touched it." on={on}>
          <span>☑ Breakage insurance</span>
          <span>₹99</span>
        </Row>
        <Row note="₹29 in fees, first shown here." on={on}>
          <span>Platform fee</span>
          <span>₹29</span>
        </Row>
        <Row note="You can just say no." on={on}>
          <span className="nah-guilt">No thanks, I hate saving money</span>
        </Row>
      </div>
      <figcaption>A made-up shop. Switch Nah off to see the page as the shop drew it.</figcaption>
    </figure>
  )
}

function Row({ note, on, children }) {
  return (
    <div className="nah-item">
      <div className="nah-line">
        {children}
        <svg viewBox="0 0 300 50" preserveAspectRatio="none" aria-hidden="true">
          <path
            vectorEffect="non-scaling-stroke"
            d="M150 4 C 60 1, 4 8, 3 25 C 2 44, 70 48, 160 47 C 250 46, 298 40, 297 23 C 296 6, 220 3, 120 6"
          />
        </svg>
      </div>
      <p className="nah-note" aria-hidden={!on}>
        {note}
      </p>
    </div>
  )
}
