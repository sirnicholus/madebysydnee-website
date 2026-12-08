import type { NextApiRequest, NextApiResponse } from 'next'
import { inquiryHandler } from '../../../server/inquiries.mjs'

// Keep the request stream intact so the existing handler enforces its byte limit.
export const config = { api: { bodyParser: false } }
const handle = inquiryHandler()

export default function inquiries(req: NextApiRequest, res: NextApiResponse) {
  return handle(req, res, () => res.status(404).end())
}
