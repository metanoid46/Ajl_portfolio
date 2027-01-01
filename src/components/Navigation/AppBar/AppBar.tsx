import AnimatedThemeToggler from "@/components/animated-theme-toggler"
import ScrollNavBar from "@/components/NavBar"
import "./AppBar.css"

export default function AppBar() {
  return (
    <header className="appBar">
      <a href="#home" className="appBar-logo" aria-label="Back to top">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.8" aria-hidden="true">
          <path d="M50 2.7 97.3 50 50 97.3 2.7 50ZM45.2 20.5V79.5M54.8 20.5V79.5M20.5 65.5Q27.5 44 45.2 36.5M79.5 34.5Q72.5 56 54.8 63.5" />
        </svg>
      </a>
      <ScrollNavBar />
      <AnimatedThemeToggler />
    </header>
  )
}
