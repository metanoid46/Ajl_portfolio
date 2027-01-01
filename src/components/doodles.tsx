import builds from "@/assets/doodle-builds.svg"
import ideas from "@/assets/doodle-ideas.svg"
import word from "@/assets/portfolio.svg"
import roles from "@/assets/role-doodles.svg"

/** One simple drawing from role-doodles.svg. Class names are written out in full so Tailwind keeps their styles. */
const RoleDoodle = ({ id, className }: { id: string; className: string }) => (
  <svg className={`role-doodle ${className}`} viewBox="0 0 120 120">
    <use href={`${roles}#${id}`} />
  </svg>
)

/** Pen waves in the bottom corners, with four simple drawings: coffee and a neural network on the left, the web and a cocktail on the right. */
export function CoverDoodles() {
  return (
    <div className="cover-doodles" aria-hidden="true">
      <div className="doodles-left">
        <svg className="waves-left" viewBox="0 0 440 300">
          <use href={`${ideas}#art`} />
        </svg>
        <RoleDoodle id="coffee" className="doodle-coffee" />
        <RoleDoodle id="network" className="doodle-network" />
      </div>
      <div className="doodles-right">
        <svg className="waves-right" viewBox="0 0 440 380">
          <use href={`${builds}#art`} />
        </svg>
        <RoleDoodle id="browser" className="doodle-browser" />
        <RoleDoodle id="glass" className="doodle-glass" />
      </div>
    </div>
  )
}

/** "Portfolio" in cut-out letters. Decorative: the page heading is the name beside the card. */
export function PortfolioWord() {
  return (
    <svg className="cover-word" viewBox="36 24 1086 346" aria-hidden="true">
      <use href={`${word}#art`} />
    </svg>
  )
}
