import test, { expect, Page } from '@playwright/test'

export function snapshotTest(
	componentName: string,
	file = 'default',
	setupAction?: (page: Page) => Promise<void>,
) {
	const testPath = `src/components/${componentName}/tests`

	test.describe(`${componentName}${file !== 'default' ? ` - ${file}` : ''}`, () => {
		test.beforeEach(async ({ page }) => {
			await page.goto(`${testPath}/${file}.html`)
			if (typeof setupAction === 'function') await setupAction(page)
		})

		test('should match screenshot - dark', async ({ page }) => {
			await expect(page).toHaveScreenshot()
		})

		test('should match screenshot - light', async ({ page }) => {
			const body = page.locator('body')
			await body.evaluate((el) => {
				el.classList.add('light')
			})
			await expect(page).toHaveScreenshot()
		})
	})
}
