# oxfmt

Opinionated Oxfmt defaults shared across every project instead of re-decided per repo.

## Usage

```sh
pnpm add -D @coryrylan/tools oxfmt
```

Create `oxfmt.config.ts` in the project root and re-export the shared config:

```ts
// oxfmt.config.ts
export { default } from '@coryrylan/tools/oxfmt';
```

Oxfmt discovers both `oxfmt.config.ts` and `oxfmt.config.mts`. Use `.mts` when the project does not declare `"type": "module"`. Don't add an `.oxfmtrc.json` file in the same directory.

For project-specific overrides, import the default export and spread it into the config:

```ts
// oxfmt.config.ts
import { defineConfig } from 'oxfmt';
import config from '@coryrylan/tools/oxfmt';

export default defineConfig({
  ...config,
  printWidth: 100
});
```

A JSON config cannot import an npm package directly. The JavaScript/TypeScript config is the sharing mechanism; it can also compose and override the shared object with normal JavaScript.

## Preferences

| Option                       | Value     | Why                                                                                                                                                                |
| ---------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `trailingComma`              | `'none'`  | No dangling commas on the last item of a multiline list.                                                                                                           |
| `tabWidth`                   | `2`       | Two-space indentation.                                                                                                                                             |
| `printWidth`                 | `120`     | Modern displays comfortably fit wider lines than the 80-column default; fewer forced wraps.                                                                        |
| `semi`                       | `true`    | Explicit statement terminators - no ASI ambiguity.                                                                                                                 |
| `singleQuote`                | `true`    | Single quotes for strings, consistent with most JS style guides.                                                                                                   |
| `arrowParens`                | `'avoid'` | Drop parens around a single arrow-function parameter (`x => x`, not `(x) => x`).                                                                                   |
| `bracketSameLine`            | `true`    | A JSX/HTML tag's closing `>` stays on the last attribute's line instead of dropping to its own.                                                                    |
| `embeddedLanguageFormatting` | `'off'`   | Embedded template literals (Lit `html`/`css` tagged templates) are hand-formatted; Oxfmt's embedded-language reflow tends to mangle multi-line markup readability. |
| `singleAttributePerLine`     | `false`   | A single attribute doesn't force a tag onto its own multiline block.                                                                                               |
| `sortPackageJson`            | `false`   | Leave `package.json` key ordering under the repository's control instead of sorting it.                                                                            |

## Peer requirements

- `oxfmt >=0.83`, installed by the consumer as an optional peer dependency. The npm package supports JavaScript/TypeScript config files; the standalone binary does not load dynamic configs.
- Node.js 22.18+ or 24+ for `.ts`/`.mts` configs, because Node loads them with type stripping.
