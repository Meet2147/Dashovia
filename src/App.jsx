import { useEffect } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Apps from "./components/Apps"
import Preview from "./components/Preview"
import Contact from "./components/Contact"

export default function App() {
  // Coming from another page with a #section, the browser looks before the section exists.
  useEffect(() => {
    if (window.location.hash.length < 2) return
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: "instant" })
  }, [])

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <Apps />
        <Preview />
      </main>
      <Contact />
    </div>
  )
}
