/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-html/astro',
    'stylelint-config-recess-order'
  ],
  rules: {
    // Blank lines group the custom properties by type (colors, fonts, spacing)
    'custom-property-empty-line-before': null,
    // Colors come from the semantic tokens, never from literal values
    'color-named': 'never',
    'color-no-hex': true,
    'function-disallowed-list': [
      ['rgb', 'rgba', 'hsl', 'hsla', 'hwb', 'lab', 'lch', 'oklab', 'oklch', 'color'],
      { message: 'Use a semantic color token instead of a literal color' }
    ]
  },
  overrides: [
    {
      files: ['src/styles/tokens.css'],
      rules: {
        'color-no-hex': null,
        'function-disallowed-list': null
      }
    }
  ]
};
