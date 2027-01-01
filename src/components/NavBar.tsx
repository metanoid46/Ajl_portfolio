import { useEffect, useRef, useState } from "react"

const navItems = ["Home", "Projects", "Experience", "Contact"]

/** The section crossing a line just above the middle of the screen */
function useCurrentSection() {
  const [current, setCurrent] = useState("home")

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting)
        if (entered) setCurrent(entered.target.id)
      },
      { rootMargin: "-45% 0px -55% 0px" }
    )
    for (const item of navItems) {
      const section = document.getElementById(item.toLowerCase())
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return current
}

export default function ScrollNavBar() {
  const [isOpen, setIsOpen] = useState(false)
  const nav = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const current = useCurrentSection()

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setIsOpen(false)
      toggle.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setIsOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [isOpen])

  return (
    <nav ref={nav} className="nav" aria-label="Main">
      <button
        ref={toggle}
        type="button"
        className="nav-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="nav-links"
        aria-label={isOpen ? "Close menu" : "Open menu"}
      >
        <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
          {[6, 12, 18].map((y) => (
            <path key={y} d={`M3 ${y}q2.25-2 4.500 0t4.500 0t4.500 0t4.500 0`} />
          ))}
        </svg>
      </button>
      <ul id="nav-links" className={isOpen ? "open" : undefined}>
        {navItems.map((item) => {
          const id = item.toLowerCase()
          return (
            <li key={item}>
              <a href={`#${id}`} aria-current={current === id ? "location" : undefined} onClick={() => setIsOpen(false)}>
                <span>{item}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
