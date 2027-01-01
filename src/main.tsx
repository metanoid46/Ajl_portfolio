import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

const root = document.getElementById("root")!
const page = (
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)

// The build writes the page into index.html (see vite.config.ts); while developing it starts empty
if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
