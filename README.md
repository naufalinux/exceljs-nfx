# ExcelJS

[![Build Status](https://github.com/exceljs/exceljs/actions/workflows/tests.yml/badge.svg?branch=master&event=push)](https://github.com/exceljs/exceljs/actions/workflows/tests.yml)

Read, manipulate and write spreadsheet data and styles to XLSX and JSON.

Reverse engineered from Excel spreadsheet files as a project.

> This is a fork of [exceljs/exceljs](https://github.com/exceljs/exceljs) (upstream) with security dependency updates
> and slimmed-down docs. See [CHANGELOG.md](CHANGELOG.md) for differences from upstream 4.4.0.

# Translations

* [中文文档](README_zh.md)

# Installation

This fork is not published to npm. Install it from a GitHub release tarball:

```shell
npm install https://github.com/naufalinux/exceljs-nfx/releases/download/v4.4.1/exceljs-4.4.1.tgz
```

Or straight from the repository (requires building `dist/` with `npm run build` for browser bundles):

```shell
npm install github:naufalinux/exceljs-nfx
```

For the upstream release on npm, use `npm install exceljs` instead.

# Contributions

Contributions are very welcome! It helps me know what features are desired or what bugs are causing the most pain.

I have just one request; If you submit a pull request for a bugfix, please add a unit-test or integration-test (in the spec folder) that catches the problem.
 Even a PR that just has a failing test is fine - I can analyse what the test is doing and fix the code from that.

Note: Please try to avoid modifying the package version in a PR.
Versions are updated on release and any change will most likely result in merge collisions.

To be clear, all contributions added to this library will be included in the library's MIT licence.

### Let's chat together:

[![SiemaTeam](https://discordapp.com/api/guilds/976854442009825321/widget.png?style=banner2)](https://discord.gg/siema)

# Importing

```javascript
const ExcelJS = require('exceljs');
```

## ES5 Imports

To use the ES5 transpiled code, for example for legacy bundlers or browsers without modern syntax support, use the dist/es5 path.

```javascript
const ExcelJS = require('exceljs/dist/es5');
```

**Note:** The ES5 build has an implicit dependency on a number of polyfills which are no longer
 explicitly added by exceljs.
 You will need to add "core-js" and "regenerator-runtime" to your dependencies and
 include the following requires in your code before the exceljs import:

```javascript
// polyfills required by exceljs
require('core-js/modules/es.promise');
require('core-js/modules/es.string.includes');
require('core-js/modules/es.object.assign');
require('core-js/modules/es.object.keys');
require('core-js/modules/es.symbol');
require('core-js/modules/es.symbol.async-iterator');
require('regenerator-runtime/runtime');

const ExcelJS = require('exceljs/dist/es5');
```

For IE 11, you'll also need a polyfill to support unicode regex patterns. For example,

```js
const rewritePattern = require('regexpu-core');
const {generateRegexpuOptions} = require('@babel/helper-create-regexp-features-plugin/lib/util');

const {RegExp} = global;
try {
  new RegExp('a', 'u');
} catch (err) {
  global.RegExp = function(pattern, flags) {
    if (flags && flags.includes('u')) {
      return new RegExp(rewritePattern(pattern, flags, generateRegexpuOptions({flags, pattern})));
    }
    return new RegExp(pattern, flags);
  };
  global.RegExp.prototype = RegExp.prototype;
}
```

## Browserify

ExcelJS publishes two browserified bundles inside the dist/ folder:

One with implicit dependencies on core-js polyfills...
```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-polyfill/6.26.0/polyfill.js"></script>
<script src="exceljs.js"></script>
```

And one without...
```html
<script src="--your-project's-pollyfills-here--"></script>
<script src="exceljs.bare.js"></script>
```

# Documentation

Full documentation lives in [docs/](docs/):

* [Interface](docs/interface.md) - workbooks, worksheets, rows, cells, styles, file I/O and more
* [Value Types](docs/value-types.md)
* [Browser](docs/browser.md)
* [Config](docs/config.md)
* [Interface Changes](docs/interface-changes.md)
* [Caveats and Known Issues](docs/caveats-and-known-issues.md)
* [New Features](docs/new-features.md)
* [Release History](docs/release-history.md)
