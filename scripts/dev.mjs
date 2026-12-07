import { parseArgs } from 'node:util'
import { build, createServer, preview } from 'vite'

const { values } = parseArgs({ options: {
  port: { type: 'string', default: process.env.PORT || '5173' },
  host: { type: 'string', default: '127.0.0.1' },
  strictPort: { type: 'boolean', default: false },
} })
const options = { ...values, port: Number(values.port) }

if (process.platform !== 'win32' && process.cwd().includes(':')) {
  // Vite deliberately rejects colon-containing source paths in dev mode.
  // Serve compiled output in this case, retaining its filesystem safeguards.
  const watcher = await build({ build: { watch: {} } })
  let starting = false
  watcher.on('event', async event => {
    if (event.code === 'END' && !starting) {
      starting = true
      const server = await preview({ preview: options })
      server.printUrls()
    }
  })
} else {
  const server = await createServer({ server: options })
  await server.listen()
  server.printUrls()
}
