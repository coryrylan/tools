import type { OxfmtConfig } from 'oxfmt';

/**
 * Shared Oxfmt preferences so formatting isn't per-repo. Point
 * `oxfmt.config.ts` at `@coryrylan/tools/oxfmt`, or spread it locally.
 *
 * `embeddedLanguageFormatting: 'off'`: Lit templates are hand-formatted,
 * not Oxfmt reflowed.
 */
const config: OxfmtConfig = {
  trailingComma: 'none',
  tabWidth: 2,
  printWidth: 120,
  semi: true,
  singleQuote: true,
  arrowParens: 'avoid',
  bracketSameLine: true,
  embeddedLanguageFormatting: 'off',
  singleAttributePerLine: false,
  sortPackageJson: false
};

export default config;
