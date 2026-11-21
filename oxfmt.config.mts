import { defineConfig } from 'oxfmt'

export const oxfmtConfig = defineConfig({
	useTabs: true,
	tabWidth: 4,
	printWidth: 100,
	semi: false,
	singleQuote: true,
	trailingComma: 'all',
	bracketSpacing: true,
	arrowParens: 'always',
	endOfLine: 'lf',
	bracketSameLine: false,
	singleAttributePerLine: false,
	jsxSingleQuote: true,
	htmlWhitespaceSensitivity: 'ignore',
	sortPackageJson: false,
	astro: {},
	sortImports: {
		groups: [
			'type-import',
			['value-builtin', 'value-external'],
			'type-internal',
			'value-internal',
			['type-parent', 'type-sibling', 'type-index'],
			['value-parent', 'value-sibling', 'value-index'],
			'unknown',
		],
	},
	ignorePatterns: ['.agents/**'],
})

export default oxfmtConfig
