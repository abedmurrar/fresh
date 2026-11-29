'use strict'

// The fork against fresh 2.0.0 on the same inputs: operations per second for
// each, and the ratio. Run with `npm run bench`. CI writes the table to the
// job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('fresh-2.0.0')

const date = 'Thu, 01 Jan 2026 00:00:00 GMT'
const inputs = {
  unconditional: [{}, { etag: '"a"' }],
  'If-None-Match matches': [{ 'if-none-match': '"abc-123"' }, { etag: '"abc-123"' }],
  'If-None-Match, 4 tags, last matches': [{ 'if-none-match': '"a", "b", "c", W/"abc-123"' }, { etag: 'W/"abc-123"' }],
  'If-None-Match misses': [{ 'if-none-match': '"zzz"' }, { etag: '"abc-123"' }],
  'If-Modified-Since, fresh': [{ 'if-modified-since': date }, { 'last-modified': date }],
  'Cache-Control: no-cache': [{ 'if-none-match': '"a"', 'cache-control': 'no-cache' }, { etag: '"a"' }]
}

async function main() {
  const rows = []
  for (const [name, [req, res]] of Object.entries(inputs)) {
    if (fork(req, res) !== reference(req, res)) throw new Error('different result for ' + name)
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.0.0', () => reference(req, res))
    bench.add('fork', () => fork(req, res))
    await bench.run()
    const [ref, ours] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(ours) + ' | ' + (ours / ref).toFixed(2) + 'x |')
  }
  const table = ['| Input | 2.0.0 (ops/s) | fork (ops/s) | fork / 2.0.0 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
