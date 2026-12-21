import { describe, expect, it } from 'vitest';
import { format } from 'oxfmt';
import config from './index.js';

describe('@coryrylan/tools/oxfmt', () => {
  it('should lock every preference to its confirmed value', () => {
    expect(config).toEqual({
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
    });
  });

  it('should format strings, multiline objects, and single-param arrows per the confirmed preferences', async () => {
    const source = [
      'const settings = {',
      '  name: "test",',
      '  value: 1',
      '};',
      '',
      'const double = (x) => { return x * 2 };',
      ''
    ].join('\n');

    const { code, errors } = await format('test.ts', source, config);

    expect(errors).toEqual([]);
    expect(code).toBe(
      [
        'const settings = {',
        "  name: 'test',",
        '  value: 1',
        '};',
        '',
        'const double = x => {',
        '  return x * 2;',
        '};',
        ''
      ].join('\n')
    );
  });

  it('should preserve package.json key order', async () => {
    const source = ['{', '  "name": "example",', '  "version": "1.0.0",', '  "private": true', '}', ''].join('\n');

    const { code, errors } = await format('package.json', source, config);

    expect(errors).toEqual([]);
    expect(code).toBe(source);
  });
});
