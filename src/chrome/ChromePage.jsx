import { ArrowUpRight } from "lucide-react"
import Navbar from "../components/Navbar"
import Contact from "../components/Contact"
import { chromeExtensions } from "../data/chromeExtensions"
import { useHashScroll } from "../useHashScroll"
import WoodshedDemo from "./WoodshedDemo"
import NahDemo from "./NahDemo"
import CarbonCopyDemo from "./CarbonCopyDemo"

const demos = { woodshed: WoodshedDemo, nah: NahDemo, "carbon-copy": CarbonCopyDemo }

export default function ChromePage() {
  useHashScroll()

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar current="/chrome-extensions/" />
      <main id="top">
        <header className="border-b-[1.5px] border-line">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-14 pt-14 sm:px-6 sm:pt-20 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:px-8 lg:pb-20">
            <div>
              <p className="kicker text-tomato">Chrome extensions</p>
              <h1 className="mt-5 max-w-[11ch] text-[clamp(3rem,8.5vw,6.8rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
                The web, minus <span className="accent text-tomato-bright">the annoying bit.</span>
              </h1>
            </div>
            <p className="max-w-[40ch] text-lg leading-8 text-ink-soft lg:justify-self-end">
              Three extensions, each fixing one thing. They’re coming to the Chrome Web Store soon. Until then, try the
              idea behind each one right here.
            </p>
          </div>
        </header>

        {chromeExtensions.map((extension, index) => (
          <Extension key={extension.slug} extension={extension} flip={index % 2 === 1} />
        ))}

        <Pass />
      </main>
      <Contact number="02" />
    </div>
  )
}

function Extension({ extension, flip }) {
  const Demo = demos[extension.slug]
  return (
    <section id={extension.slug} className="border-b-[1.5px] border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-24">
        <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
          <div className="flex items-center gap-4">
            <img src={extension.icon} alt="" width="64" height="64" className="h-16 w-16 shrink-0" />
            <div className="min-w-0">
              <h2 className="text-4xl font-extrabold leading-none tracking-[-0.04em] sm:text-5xl">{extension.name}</h2>
              <p className="mt-2 text-[15px] text-ink-soft">{extension.tagline}</p>
            </div>
          </div>

          <p className="mt-6 max-w-[50ch] text-lg leading-8 text-ink-soft">{extension.summary}</p>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <Features title="Free for good" items={extension.free} />
            <Features title="With the pass" items={extension.pass} />
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {extension.storeUrl ? (
              <a href={extension.storeUrl} target="_blank" rel="noreferrer" className="btn btn-tomato">
                Add to Chrome
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <span className="kicker inline-block rounded-full border-[1.5px] border-line px-3 py-2 text-ink-soft">
                Coming soon
              </span>
            )}
            <a
              href={`/chrome/${extension.slug}/privacy/`}
              className="py-2 text-[15px] font-semibold underline underline-offset-4 hover:text-tomato"
            >
              Privacy<span className="sr-only"> policy for {extension.name}</span>
            </a>
          </div>
        </div>

        <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
          <Demo />
        </div>
      </div>
    </section>
  )
}

function Features({ title, items }) {
  return (
    <div>
      <h3 className="kicker text-tomato">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li key={item} className="border-t border-line/20 pt-2 text-[15px] leading-6">
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Pass() {
  return (
    <section id="pass" className="border-b-[1.5px] border-line bg-denim-deep text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end lg:px-8 lg:py-24">
        <div>
          <p className="kicker text-cream/70">01 / The Dashovia Pass</p>
          <h2 className="mt-4 text-[clamp(2.6rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
            One pass. <span className="accent">Pay once.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-lg leading-8 text-cream/75">
            All three are free to use. The pass adds the extras in every one of them, with a single key and no
            subscription. You can try the extras free for 7 days first.
          </p>
        </div>
        <p>
          <span className="block text-[clamp(5rem,13vw,9rem)] font-extrabold leading-[0.8] tracking-[-0.06em]">$19</span>
          <span className="kicker mt-5 block text-cream/70">once · ₹799 in India</span>
        </p>
      </div>
    </section>
  )
}
