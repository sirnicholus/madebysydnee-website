import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'node:http'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { randomUUID } from 'node:crypto'
import { inquiryHandler } from '../server/inquiries.mjs'
import { validateInquiry } from '../shared/inquiry.js'

let server, directory, url
before(async () => {
  directory = await mkdtemp(join(tmpdir(), 'mbs-test-'))
  const handler = inquiryHandler(directory)
  server = createServer((req, res) => handler(req, res, () => { res.writeHead(404); res.end() }))
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  url = `http://127.0.0.1:${server.address().port}/api/inquiries`
})
after(async () => {
  await new Promise(resolve => server.close(resolve))
  await rm(directory, { recursive: true, force: true })
})
const post = data => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
const fields = { name: ' Studio test ', email: 'test@example.com', message: 'A sample inquiry.' }

test('shared validation rejects empty, malformed and oversized fields', () => {
  for (const [field, value] of [['name', '  '], ['email', 'not-an-email'], ['message', 'a'.repeat(2001)]]) {
    assert.equal(validateInquiry({ ...fields, [field]: value }).field, field)
  }
})
test('inquiry is acknowledged only after storage, and concurrent retries create one record', async () => {
  const id = randomUUID()
  const results = await Promise.all([post({ ...fields, id }), post({ ...fields, id })])
  for (const result of results) assert.deepEqual(await result.json(), { received: true })
  assert.deepEqual(await readdir(directory), [`${id}.json`])
  assert.equal(JSON.parse(await readFile(join(directory, `${id}.json`))).name, 'Studio test')
})
test('server rejects invalid content and does not expose saved inquiries', async () => {
  assert.equal((await post({ ...fields, id: randomUUID(), message: '' })).status, 422)
  assert.equal((await post({ ...fields, id: '../invalid' })).status, 400)
  assert.equal((await fetch(url)).status, 405)
  assert.equal((await fetch(url, { method: 'POST', body: 'invalid' })).status, 415)
  assert.equal((await post({ ...fields, message: 'x'.repeat(17000) })).status, 413)
})
