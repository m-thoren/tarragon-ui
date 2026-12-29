import { expect, test } from '@playwright/test'

import { buildUrl } from './utils'

test('displays changelog entries and their Markdown content', async ({ page }) => {
	await page.goto(buildUrl('/changelog'))

	await expect(
		page.getByRole('heading', {
			name: 'v1.0.0 Package is now released',
		}),
	).toBeVisible()
	await expect(page.getByText('December 29, 2026')).toBeVisible()
	await expect(page.getByText(/The package is now ready to use in real projects!/)).toBeVisible()
})
