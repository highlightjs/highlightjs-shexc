'use strict';

const fs = require('fs');
const minify = require('minify');
const shexc = require('./src/shexc');

// The CommonJS entry exports a standalone factory. Browser builds register it
// directly, without requiring a module shim or a second copy of Highlight.js.
const bundle = minify.js(`hljs.registerLanguage("shexc", ${shexc});`);
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/shexc.min.js', bundle + '\n');
