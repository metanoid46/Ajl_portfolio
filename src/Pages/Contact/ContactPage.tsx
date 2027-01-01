const links = [
  { name: "LinkedIn", action: "Send me a message", url: "https://www.linkedin.com/in/athuljoseliju/" },
  { name: "GitHub", action: "See my code", url: "https://github.com/metanoid46" },
]

export default function ContactPage() {
  return (
    <footer id="contact" className="sheet back-cover" aria-labelledby="contact-title">
      <h2 id="contact-title">Let’s connect</h2>
      <ul>
        {links.map(({ name, action, url }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              <strong>{name}</strong>
              <span>
                {action}
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  )
}
