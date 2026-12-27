import { useState } from "react"

const SAMPLE =
  "I let the ripest fruit go soft on the windowsill, then scoop the seeds into a jar. After three days the good ones sink."

export default function CarbonCopyDemo() {
  const [text, setText] = useState("")
  const [lost, setLost] = useState(SAMPLE)
  const offering = Boolean(lost) && !text

  function crash() {
    setLost(text)
    setText("")
  }

  return (
    <figure className="demo cc">
      <label htmlFor="cc-box">Your comment</label>
      <div className="cc-box">
        <textarea
          id="cc-box"
          rows="5"
          maxLength={220}
          value={text}
          onChange={(event) => setText(event.target.value)}
          aria-describedby={offering ? "cc-ghost" : undefined}
        />
        {offering ? (
          <p id="cc-ghost" className="cc-ghost">
            {lost}
          </p>
        ) : null}
      </div>
      <div className="cc-row">
        <button type="button" className="cc-crash" onClick={crash} disabled={!text.trim()}>
          Crash the page
        </button>
        {offering ? (
          <div className="cc-slip">
            <span>Page lost this</span>
            <button type="button" onClick={() => setText(lost)}>
              Put it back
            </button>
          </div>
        ) : null}
      </div>
      <figcaption>Put it back, or type something of your own and crash the page. Nothing you type here is sent.</figcaption>
    </figure>
  )
}
