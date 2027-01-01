import { renderToString } from "react-dom/server"
import App from "./App"
import { ThemeProvider } from "@/components/theme-provider"

/** The page as HTML, for the prerender step in vite.config.ts. Keep in step with main.tsx. */
export const render = () =>
  renderToString(
    <ThemeProvider>
      <App />
    </ThemeProvider>
  ).replace(/^(<link [^>]*>)+/, "") // index.html already preloads the card
