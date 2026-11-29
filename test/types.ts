// The hand-written index.d.ts and the implementation's types must describe
// the same function: each is assignable to the other.
import fresh = require('..')
import type { Fresh, Headers } from '../src/index'
import type { IncomingHttpHeaders, OutgoingHttpHeaders } from 'node:http'

const declared: Fresh = fresh
const implemented: typeof fresh = null as unknown as Fresh
void declared
void implemented

const h1: Headers = {} as fresh.Headers
const h2: fresh.Headers = {} as Headers
void [h1, h2]

// what @types/fresh users write: Node's header objects
const reqHeaders: IncomingHttpHeaders = { 'if-none-match': '"a"' }
const resHeaders: OutgoingHttpHeaders = { etag: '"a"', 'content-length': 3 }
const isFresh: boolean = fresh(reqHeaders, resHeaders)
void isFresh

// @ts-expect-error both header objects are required
fresh(reqHeaders)
