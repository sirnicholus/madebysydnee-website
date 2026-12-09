// Run after `npm run build`. Exercise actual server-rendered URLs without a browser session.
import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readdir, rm } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import next from 'next'

let app, server, origin, directory
before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'mbs-routes-'))
  process.env.INQUIRY_DIR = directory
  app = next({ dev: false, hostname: '127.0.0.1' })
  await app.prepare()
  server = createServer(app.getRequestHandler())
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  origin = `http://127.0.0.1:${server.address().port}`
})
after(async () => {
  if (server) await new Promise(resolve => server.close(resolve))
  await app?.close()
  if (directory) await rm(directory, { recursive: true, force: true })
})

const headings = {
  '/': 'FIX YOUR CROWN', '/about': 'Made by Sydnee', '/services': 'The style scrolls',
  '/work': 'Portrait studies', '/book': 'Book your ritual', '/contact': 'Contact the studio',
  '/policies': 'Studio policies', '/privacy': 'Inquiry privacy',
}
test('all eight direct URLs serve different documents with a real heading, metadata and working navigation', async () => {
  const titles = new Set(), descriptions = new Set()
  for (const [path, heading] of Object.entries(headings)) {
    const response = await fetch(origin + path)
    assert.equal(response.status, 200, path)
    const html = await response.text()
    const document = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    const h1 = [...document.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)]
    assert.deepEqual(h1.map(match => match[1].replace(/<[^>]*>/g, '')), [heading], path)
    const title = document.match(/<title>([^<]+)<\/title>/)?.[1]
    const description = document.match(/<meta name="description" content="([^"]+)"/)?.[1]
    assert.ok(title && description, path)
    titles.add(title)
    descriptions.add(description)
    for (const target of Object.keys(headings)) assert.ok(document.includes(`href="${target}"`), `${path} → ${target}`)
    assert.doesNotMatch(document, /href="#(?:services|gallery|studio|privacy)"/)
    if (path === '/') assert.equal((document.match(/<img\b/g) || []).length, 2)
    if (path === '/contact') assert.match(document, /<form[\s>]/)
    else assert.doesNotMatch(document, /<form[\s>]/)
  }
  assert.equal(titles.size, 8)
  assert.equal(descriptions.size, 8)
  assert.equal((await fetch(origin + '/no-such-page')).status, 404)
})

test('the routed inquiry API still validates and saves submissions outside the public files', async () => {
  const endpoint = origin + '/api/inquiries'
  assert.equal((await fetch(endpoint)).status, 405)
  const id = randomUUID()
  const submit = fields => fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, ...fields }) })
  assert.equal((await submit({})).status, 422)
  const receipt = await submit({ name: 'Page test', email: 'test@example.com', message: 'Route test.' })
  assert.equal(receipt.status, 201)
  assert.deepEqual(await receipt.json(), { received: true })
  assert.deepEqual(await readdir(directory), [`${id}.json`])
})
