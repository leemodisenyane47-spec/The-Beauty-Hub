import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import { createServer as createViteServer } from 'vite'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const isProd = process.env.NODE_ENV === 'production'

async function createServer() {
  const app = express()

  let vite: any
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom'
    })
    app.use(vite.middlewares)
  } else {
    app.use((await import('compression')).default())
    const serveStatic = (await import('serve-static')).default
    app.use(
      serveStatic(path.resolve(__dirname, isProd && __filename.endsWith('.cjs') ? 'client' : 'dist/client'), {
        index: false,
      })
    )
  }

  app.use('*', async (req, res, next) => {
    const url = req.originalUrl

    try {
      let template: string
      let render: any
      if (!isProd) {
        template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8')
        template = await vite.transformIndexHtml(url, template)
        render = (await vite.ssrLoadModule('/src/entry-server.tsx')).render
      } else {
        const distPath = __filename.endsWith('.cjs') ? __dirname : path.resolve(__dirname, 'dist')
        template = fs.readFileSync(path.resolve(distPath, 'client/index.html'), 'utf-8')
        // In production, we'll import the bundled server entry
        render = (await import(path.resolve(distPath, 'server/entry-server.js'))).render
      }

      const { html: appHtml } = await render()

      const html = template.replace(`<!--ssr-outlet-->`, appHtml)

      res.status(200).set({ 'Content-Type': 'text/html' }).end(html)
    } catch (e: any) {
      !isProd && vite.ssrFixStacktrace(e)
      console.log(e.stack)
      res.status(500).end(e.stack)
    }
  })

  app.listen(3000, '0.0.0.0', () => {
    console.log(`Server started at http://0.0.0.0:3000 in ${isProd ? 'production' : 'development'} mode`)
  })
}

createServer()
