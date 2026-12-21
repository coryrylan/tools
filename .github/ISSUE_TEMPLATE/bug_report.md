---
name: Bug report
about: Create a report to help us improve
title: ''
labels: bug
assignees: ''
---

**Surface**

Which `@coryrylan/tools` surface is affected?

- [ ] `@coryrylan/tools/eslint` — ESLint configs and custom rules
- [ ] `@coryrylan/tools/prettier` — Prettier config
- [ ] `@coryrylan/tools/oxfmt` — Oxfmt config
- [ ] `@coryrylan/tools/stylelint` — Stylelint config
- [ ] `@coryrylan/tools/vite` — Vite config factories and plugins
- [ ] `@coryrylan/tools/vitest` — Vitest presets
- [ ] Vale — prose lint config and styles

**Describe the bug**

A clear and concise description of what the bug is.

**To Reproduce**

Steps to reproduce the behavior. Include a minimal example where possible:

```js
// eslint.config.js / oxfmt.config.ts / stylelint.config.js (if applicable)
```

```ts
// vite.config.ts / vitest.config.ts (if applicable)
```

```ts
// Source code the rule or config misbehaves on (if applicable)
```

**Expected behavior**

A clear and concise description of what you expected to happen.

**Actual behavior**

What actually happened, including any error output or incorrect rule messages.

**Environment**

- Package version: [e.g. 1.0.0]
- Node version: [e.g. Node 26]
- OS: [e.g. macOS 15, Ubuntu 24]
- Tool version (if applicable): [e.g. ESLint 10.x, Vitest 4.x]

**Additional context**

Add any other context about the problem here, such as relevant parts of your lint or build configuration.
