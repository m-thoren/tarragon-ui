const config = {
	'**/*.{js,jsx,ts,tsx,astro,scss,css}': ['oxfmt'],
	'**/*.{js,jsx,ts,tsx,astro}': ['oxlint --fix'],
	'packages/styles/**/*.{scss,css}': ['pnpm --filter @tarragon-ui/styles exec stylelint --fix'],
}

export default config
