import data from "./ExperienceContent.json"

/** Sets the measured results ("75%", "90 minutes") apart from the sentence around them. */
const withResults = (text: string) =>
  text.split(/(\d+%|\d+ (?:hours|minutes))/).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))

export default function ExperiencePage() {
  return (
    <section id="experience" className="sheet" aria-labelledby="experience-title">
      <h2 id="experience-title">Experience</h2>
      <div className="jobs">
        {data.experiences.map((job) => (
          <article key={job.id} className="job">
            <header>
              <time>{job.dateRange}</time>
              <h3>{job.title}</h3>
              <p>{job.company}</p>
            </header>
            <p className="job-summary">{withResults(job.summary)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
