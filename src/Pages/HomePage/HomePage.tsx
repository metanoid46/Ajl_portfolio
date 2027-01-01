import { CoverDoodles, PortfolioWord } from "@/components/doodles"
import { JackCard } from "@/components/jack-card"
import about from "@/Pages/About/AboutContent.json"
import data from "./HomeContent.json"

const { Name, Title } = data.HomeContent

export default function HomePage() {
  return (
    <section id="home" className="sheet cover" aria-labelledby="home-title">
      <CoverDoodles />
      <PortfolioWord />
      <div className="cover-side cover-left">
        <h1 id="home-title">{Name}</h1>
        <p className="cover-role">{Title}</p>
      </div>
      <div className="cover-portrait">
        <JackCard name={Name} />
      </div>
      <div className="cover-side cover-right">
        <p>{about.Lead}</p>
        <p>{about.Description}</p>
      </div>
    </section>
  )
}
