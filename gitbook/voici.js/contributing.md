---
description: Contribute to voici.js
---

# 🧩 Contributing

Since voici.js is completly open source, any kind of contribution is welcome and highly appreciated.

### Guide

Check out the contribution guide on [GitHub](https://github.com/larswaechter/voici.js/blob/main/CONTRIBUTING.md).

### Workflow

Create a branch from `release` (or `main` if not existing), then run `npm run prettier`, `npm run lint` and `npm test` before opening a pull request.

### Tests

When adding new features make sure to include the according tests too. Have a look at the [existing ones](../../tests) to see how they work. Unfortunately, there's currently no way to test styles that were created using [chalk](https://www.npmjs.com/package/chalk) like text- and background-color for example.
