import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import sirv from 'sirv'
import { inquiryHandler } from './inquiries.mjs'

const assets = sirv(fileURLToPath(new URL('../dist', import.meta.url)), { etag: true })
const inquiries = inquiryHandler()
const port = Number(process.env.PORT || 3000)
createServer((req, res) => inquiries(req, res, () => assets(req, res))).listen(port, () => console.log(`Studio listening on port ${port}`))
