import { useEffect } from "react"

// Coming from another page with a #section, the browser looks before the section exists.
export function useHashScroll() {
  useEffect(() => {
    if (window.location.hash.length < 2) return
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [])
}
