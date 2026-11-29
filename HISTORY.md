2.0.1-fork.0 / unreleased
==========================

  * Fork of fresh 2.0.0 at abedmurrar/fresh, with the same results except for tabs (below)
  * fix: treat a tab like a space before and after each `If-None-Match` list member (RFC 9110 optional whitespace), from jshttp/fresh#77 by spokodev; `Cache-Control` already did
  * Strict TypeScript in `src/`, compiled to CommonJS, with hand-written `index.d.ts`
  * `import` sees the same names as in 2.0.0 (`default` and `module.exports`, no `__esModule`)
  * Requires Node.js 22 or newer
  * No `var`: `const`, or `let` where reassigned (Biome's `noVar` rule)
  * Tests on `node:test`, plus a property test against fresh 2.0.0
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, benchmark

2.0.0 - 2024-09-04
==========
 * Drop support for Node.js <18

1.0.0 - 2024-09-04
==========

  * Drop support for Node.js below 0.8
  * Fix: Ignore `If-Modified-Since` in the presence of `If-None-Match`, according to [spec](https://www.rfc-editor.org/rfc/rfc9110.html#section-13.1.3-5). Fixes [#35](https://github.com/jshttp/fresh/issues/35)

0.5.2 / 2017-09-13
==================

  * Fix regression matching multiple ETags in `If-None-Match`
  * perf: improve `If-None-Match` token parsing

0.5.1 / 2017-09-11
==================

  * Fix handling of modified headers with invalid dates
  * perf: improve ETag match loop

0.5.0 / 2017-02-21
==================

  * Fix incorrect result when `If-None-Match` has both `*` and ETags
  * Fix weak `ETag` matching to match spec
  * perf: delay reading header values until needed
  * perf: skip checking modified time if ETag check failed
  * perf: skip parsing `If-None-Match` when no `ETag` header
  * perf: use `Date.parse` instead of `new Date`

0.4.0 / 2017-02-05
==================

  * Fix false detection of `no-cache` request directive
  * perf: enable strict mode
  * perf: hoist regular expressions
  * perf: remove duplicate conditional
  * perf: remove unnecessary boolean coercions

0.3.0 / 2015-05-12
==================

  * Add weak `ETag` matching support

0.2.4 / 2014-09-07
==================

  * Support Node.js 0.6

0.2.3 / 2014-09-07
==================

  * Move repository to jshttp

0.2.2 / 2014-02-19
==================

  * Revert "Fix for blank page on Safari reload"

0.2.1 / 2014-01-29
==================

  * Fix for blank page on Safari reload

0.2.0 / 2013-08-11
==================

  * Return stale for `Cache-Control: no-cache`

0.1.0 / 2012-06-15
==================

  * Add `If-None-Match: *` support

0.0.1 / 2012-06-10
==================

  * Initial release
