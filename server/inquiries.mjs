import { randomUUID } from 'node:crypto'
import { link, mkdir, unlink, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { validateInquiry } from '../shared/inquiry.js'

export function inquiryHandler(directory = process.env.INQUIRY_DIR || join(homedir(), '.madebysydnee', 'inquiries')) {
  return async (req, res, next) => {
    if (req.url?.split('?')[0] !== '/api/inquiries') return next()
    const reply = (status, data) => {
      res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
      res.end(JSON.stringify(data))
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return reply(405, { error: 'Use POST.' }) }
    if (req.headers['content-type']?.split(';')[0] !== 'application/json') return reply(415, { error: 'Send a JSON inquiry.' })
    try {
      let size = 0
      const chunks = []
      for await (const chunk of req) {
        size += chunk.length
        if (size > 16384) return reply(413, { error: 'Your message is too long.' })
        chunks.push(chunk)
      }
      let data
      try { data = JSON.parse(Buffer.concat(chunks).toString()) } catch { return reply(400, { error: 'Invalid request.' }) }
      const { fields, error } = validateInquiry(data)
      if (error) return reply(422, { error })
      if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(data.id)) return reply(400, { error: 'Invalid inquiry reference.' })
      await mkdir(directory, { recursive: true, mode: 0o700 })
      const temp = join(directory, `.${randomUUID()}.tmp`)
      const dest = join(directory, `${data.id}.json`)
      try {
        await writeFile(temp, JSON.stringify({ ...fields, receivedAt: new Date().toISOString() }), { flag: 'wx', mode: 0o600 })
        // Publish only a complete record. A retried submission cannot replace it.
        try { await link(temp, dest) } catch (e) { if (e.code !== 'EEXIST') throw e }
      } finally {
        await unlink(temp).catch(() => {})
      }
      reply(201, { received: true })
    } catch {
      reply(503, { error: 'Your inquiry could not be saved. Please try again.' })
    }
  }
}
