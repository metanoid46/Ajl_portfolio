import AppBar from "@/components/Navigation/AppBar/AppBar"
import ContactPage from "@/Pages/Contact/ContactPage"
import ExperiencePage from "@/Pages/Experience/ExperiencePage"
import HomePage from "@/Pages/HomePage/HomePage"
import ProjectsPage from "@/Pages/Projects/ProjectsPage"

export default function MainLayout() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <AppBar />
      <main id="main" tabIndex={-1}>
        <HomePage />
        <ProjectsPage />
        <ExperiencePage />
      </main>
      <ContactPage />
    </>
  )
}
