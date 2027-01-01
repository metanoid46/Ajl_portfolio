import { Fragment, useState } from "react"
import ideas from "@/assets/doodle-ideas.svg"
import data from "./ProjectsContent.json"

/** Keeps each result in one piece, so "60% less processing time, 80% more reliable" breaks at the comma. */
const Impact = ({ text }: { text: string }) => (
  <p className="impact">
    {text.split(/(?<=,) /).map((result) => (
      <Fragment key={result}>
        <span>{result}</span>{" "}
      </Fragment>
    ))}
  </p>
)

/** Turns over like the card on the cover: the result in front, the story behind it on the back. */
function Tile({ project }: { project: (typeof data.projects)[number] }) {
  const [turned, setTurned] = useState(false)
  return (
    <article className="tile">
      <div className={turned ? "tile-inner turned" : "tile-inner"}>
        <div className="tile-face" inert={turned}>
          <header>
            <h3>{project.title}</h3>
            <time>{project.date}</time>
            <p>{project.subtitle}</p>
          </header>
          <Impact text={project.impact} />
          <p>{project.description}</p>
          <p className="tile-tech">{project.tech.join(", ")}</p>
        </div>
        <div className="tile-face tile-back" inert={!turned}>
          <dl>
            <dt>The problem</dt>
            <dd>{project.problem}</dd>
            <dt>What I built</dt>
            <dd>{project.built}</dd>
          </dl>
          <svg viewBox="0 0 440 300" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
            <use href={`${ideas}#art`} />
          </svg>
        </div>
      </div>
      <button type="button" className="tile-turn" onClick={() => setTurned(!turned)}>
        <span>{turned ? "Back" : "How I built it"}</span>
        <span className="sr-only">: {project.title}</span>
      </button>
    </article>
  )
}

export default function ProjectsPage() {
  return (
    <section id="projects" className="sheet" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="bento">
        {data.projects.map((project) => (
          <Tile key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
