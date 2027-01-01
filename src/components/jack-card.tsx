import { useEffect, useRef, useState } from "react"
import ideas from "@/assets/doodle-ideas.svg"
import foil from "@/assets/jack-foil.webp"
import jack from "@/assets/jack.svg"

/**
 * Lets the card be held: it tilts towards the pointer and light slides over its gold leaf (see .card-foil in index.css).
 * Only the position is set here; the movement itself is CSS. Returns the foil once it has loaded.
 */
function useHeldCard(card: React.RefObject<HTMLButtonElement | null>) {
  const [foilReady, setFoilReady] = useState(false)

  useEffect(() => {
    const button = card.current
    if (!button || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const leaving = new AbortController()
    const options = { signal: leaving.signal, passive: true }

    const letGo = () => button.classList.remove("held")
    const hold = (event: PointerEvent) => {
      // Measured on the still frame around the card, so its moving edges can't slip out from under the pointer
      const { left, top, width, height } = button.parentElement!.getBoundingClientRect()
      const x = ((event.clientX - left) / width) * 2 - 1
      const y = ((event.clientY - top) / height) * 2 - 1
      const over = button.contains(event.target as Node) || button.classList.contains("held")
      if (!over || Math.abs(x) > 1 || Math.abs(y) > 1) return letGo()
      button.classList.add("held")
      button.style.setProperty("--tilt-x", x.toFixed(3))
      button.style.setProperty("--tilt-y", y.toFixed(3))
    }
    window.addEventListener("pointermove", hold, options)
    window.addEventListener("pointerdown", hold, options)
    window.addEventListener("pointercancel", letGo, options)
    window.addEventListener("pointerup", (event) => event.pointerType !== "mouse" && letGo(), options)
    document.documentElement.addEventListener("pointerleave", letGo, options)

    // The gold leaf isn't needed until someone touches the card, so it loads after everything else
    const image = new Image()
    const timer = setTimeout(() => {
      image.src = foil
      image.decode().then(() => !leaving.signal.aborted && setFoilReady(true), () => {})
    }, 1500)
    return () => {
      clearTimeout(timer)
      leaving.abort()
    }
  }, [card])

  return foilReady
}

/** Athul as the Jack of Diamonds, marked AJ for their name. Dealt face down when the page opens, then turned over; a click turns it again. */
export function JackCard({ name }: { name: string }) {
  const [turned, setTurned] = useState(false)
  const card = useRef<HTMLButtonElement>(null)
  const foilReady = useHeldCard(card)
  return (
    <button ref={card} type="button" className="card" aria-pressed={turned} onClick={() => setTurned(!turned)}>
      <span className="card-inner">
        <span className="card-front">
          <img src={jack} alt={`${name} illustrated on a playing card, the AJ of Diamonds.`} width="500" height="700" fetchPriority="high" />
          {foilReady && <span className="card-foil" style={{ maskImage: `url("${foil}")`, WebkitMaskImage: `url("${foil}")` }} />}
        </span>
        <svg className="card-back" viewBox="0 0 500 700" aria-hidden="true">
          <clipPath id="card-panel">
            <rect x="34" y="34" width="432" height="632" rx="10" />
          </clipPath>
          <rect className="card-paper" x="4" y="4" width="492" height="692" rx="26" />
          <rect className="card-panel" x="34" y="34" width="432" height="632" rx="10" />
          <g clipPath="url(#card-panel)">
            <use href={`${ideas}#art`} transform="translate(34 352) scale(1.04)" />
            <use href={`${ideas}#art`} transform="rotate(180 250 350) translate(34 352) scale(1.04)" />
          </g>
          <path className="card-pip" d="M250 296Q262 332 290 350Q262 368 250 404Q238 368 210 350Q238 332 250 296Z" />
        </svg>
      </span>
      <span className="sr-only">Turn the card over</span>
    </button>
  )
}
