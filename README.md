# fresh

[![CI][ci-image]][ci-url]

HTTP response freshness testing

## This fork

This is [abedmurrar/fresh](https://github.com/abedmurrar/fresh), a fork of
[jshttp/fresh](https://github.com/jshttp/fresh) used by
[abedmurrar/express](https://github.com/abedmurrar/express). The `2.x`
branch gives the result fresh 2.0.0 gives, for every input (a property
test checks it against the npm package), except for one upstream fix that
is not released yet, and differs otherwise only in how it is built:

  * strict TypeScript in `src/`, compiled to CommonJS (never ESM-only)
  * Node.js 22 or newer, and no dependencies
  * tests on `node:test`, with 100% coverage, and a benchmark against 2.0.0

The fix is upstream's unreleased "Add HTAB as optional whitespace"
(jshttp/fresh#77): a tab before or after an `If-None-Match` list member is
skipped like a space, so `"bar",\t"foo"` matches the ETag `"foo"` (2.0.0
says stale). A tab inside a member, as in `"a\tb"`, is still part of it.

`master` mirrors upstream.

It is not published to npm: abedmurrar/express vendors it into
`src/fresh`.

## Installation

This is a [Node.js](https://nodejs.org/en/) module available through the
[npm registry](https://www.npmjs.com/). Installation is done using the
[`npm install` command](https://docs.npmjs.com/getting-started/installing-npm-packages-locally):

```
$ npm install fresh
```

(That installs upstream's package. This fork isn't on npm; see "This fork".)

## API

```js
const fresh = require('fresh')
```

### fresh(reqHeaders, resHeaders)

Check freshness of the response using request and response headers.

When the response is still "fresh" in the client's cache `true` is
returned, otherwise `false` is returned to indicate that the client
cache is now stale and the full response should be sent.

When a client sends the `Cache-Control: no-cache` request header to
indicate an end-to-end reload request, this module will return `false`
to make handling these requests transparent.

## Known Issues

This module is designed to only follow the HTTP specifications, not
to work-around all kinda of client bugs (especially since this module
typically does not receive enough information to understand what the
client actually is).

There is a known issue that in certain versions of Safari, Safari
will incorrectly make a request that allows this module to validate
freshness of the resource even when Safari does not have a
representation of the resource in the cache. The module
[jumanji](https://www.npmjs.com/package/jumanji) can be used in
an Express application to work-around this issue and also provides
links to further reading on this Safari bug.

## Example

### API usage

```js
fresh({ 'if-none-match': '"foo"' }, { etag: '"bar"' })
// => false

fresh({ 'if-none-match': '"foo"' }, { etag: '"foo"' })
// => true
```

### Using with Node.js http server

```js
const fresh = require('fresh')
const http = require('http')

const server = http.createServer(function (req, res) {
  // perform server logic
  // ... including adding ETag / Last-Modified response headers

  if (isFresh(req, res)) {
    // client has a fresh copy of resource
    res.statusCode = 304
    res.end()
    return
  }

  // send the resource
  res.statusCode = 200
  res.end('hello, world!')
})

function isFresh (req, res) {
  return fresh(req.headers, {
    etag: res.getHeader('ETag'),
    'last-modified': res.getHeader('Last-Modified')
  })
}

server.listen(3000)
```

## Benchmark

`npm run bench` compares this fork with fresh 2.0.0 on the same inputs
(tinybench). CI runs it on every pull request and writes the table to the
job summary.

## License

[MIT](LICENSE)

[ci-image]: https://github.com/abedmurrar/fresh/actions/workflows/ci.yml/badge.svg?branch=2.x
[ci-url]: https://github.com/abedmurrar/fresh/actions/workflows/ci.yml
