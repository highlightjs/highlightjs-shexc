![logo](ShEx-Logo.svg)

## Shape Expressions Compact Syntax (ShExC) language syntax highlighting plugin for [highlight.js](https://highlightjs.org/)

[Demo](https://highlightjs.github.io/highlightjs-shexc/)

ShEx is a schema language for [RDF](https://en.wikipedia.org/wiki/Resource_Description_Framework). It defines and validates the structural requires for RDF graphs.

For more about ShEx here:

* [Home Page](http://shex.io/)
* [Primer](http://shex.io/primer/)
* [Specification](http://shex.io/spec/)
* [Shape Maps](http://shex.io/shape-map/)
* [gitter](https://gitter.im/shapeExpressions/Lobby)


## Getting started

### Browser

Load the [Highlight.js browser build](https://highlightjs.org/download/) first,
then `dist/shexc.min.js` from this repository. The second script registers
`shexc` automatically. For example, with both projects served locally:

```html
<link rel="stylesheet" href="/highlightjs-shexc/style/shexc.css">
<pre><code class="language-shexc">PREFIX : &lt;https://example.org/&gt;</code></pre>
<script src="/highlight.min.js"></script>
<script src="/highlightjs-shexc/dist/shexc.min.js"></script>
<script>hljs.highlightAll();</script>
```

### Node.js

Register the exported grammar with your Highlight.js instance:

```javascript
const hljs = require('highlight.js/lib/core');
const shexc = require('highlightjs-shexc');

hljs.registerLanguage('shexc', shexc);
const html = hljs.highlight('PREFIX : <https://example.org/>', { language: 'shexc' }).value;
```

### Rebuilding the browser script

After editing `src/shexc.js`, run `npm ci`, `npm run minify` and `npm test` from
this directory. Commit the regenerated `dist/shexc.min.js` with the source.

## Licence

© 2019 [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT) Eric Prud'hommeaux
