/// <reference types="node" />

// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/fresh 0.5 (DefinitelyTyped, MIT), so code
// typed against @types/fresh compiles unchanged.

/** Check freshness of the response using request and response headers. */
declare function fresh(reqHeaders: fresh.Headers, resHeaders: fresh.Headers): boolean

declare namespace fresh {
  /** Request or response headers, as Node gives them (lower-case names). */
  interface Headers {
    [header: string]: string | string[] | number | undefined
  }
}

export = fresh
