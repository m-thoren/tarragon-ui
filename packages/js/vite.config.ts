import { resolve } from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
	resolve: {
		alias: [{ find: /^@\//, replacement: `${resolve(import.meta.dirname, 'src')}/` }],
	},
	build: {
		// Library entry points
		lib: {
			entry: {
				index: resolve(__dirname, 'src/tarragon-ui.ts'),
				// Add more entries here for other components you want to expose directly
				// e.g., button: resolve(__dirname, 'src/button.ts'),
			},
			name: 'tarragon',
			formats: ['es'],
			fileName: () => 'tarragon-ui.js',
		},
		rolldownOptions: {
			// Externalize deps that shouldn't be bundled with your library
			external: [], // Add any external dependencies here, e.g., ['react', 'vue']
			output: {
				exports: 'named',
			},
		},
		// Output directory
		outDir: 'dist',
		emptyOutDir: true, // Clean the dist directory before building
	},
})
