import path from "path"
import react from "@vitejs/plugin-react"
import { createServer, defineConfig, type Plugin } from "vite"

const resolve = { alias: { "@": path.resolve(__dirname, "./src") } }
// drawings are reused through <use href>, which doesn't work with inlined files
const build = { assetsInlineLimit: 0 }
// Vercel serves the site from the top of its address, GitHub Pages from a folder named after the repository
const home = process.env.VERCEL ? "/" : "/Ajl_portfolio/"

/** Writes the finished page into index.html when building, so visitors see it before the script has loaded. */
function prerender(): Plugin {
  return {
    name: "prerender",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      async handler(html, { bundle = {} }) {
        const server = await createServer({
          configFile: false,
          plugins: [react()],
          resolve,
          build,
          appType: "custom",
          server: { middlewareMode: true, ws: false },
          optimizeDeps: { noDiscovery: true },
        })
        try {
          const { render } = await server.ssrLoadModule("/src/prerender.tsx")
          let page: string = render()
          for (const file of Object.values(bundle)) {
            if (file.type !== "asset") continue
            for (const source of file.originalFileNames) page = page.replaceAll(`/${source}`, `${home}${file.fileName}`)
          }
          if (/\/src\/|data:image/.test(page)) throw new Error("prerender: a file on the page is missing from the build")
          return html.replace('<div id="root"></div>', () => `<div id="root">${page}</div>`)
        } finally {
          await server.close()
        }
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, isPreview }) => ({
  base: command === "build" || isPreview ? home : "/",
  plugins: [react(), prerender()],
  resolve,
  build,
}))
