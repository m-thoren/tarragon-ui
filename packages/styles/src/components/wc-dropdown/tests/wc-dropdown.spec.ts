import { snapshotTest } from '@/test-utils'

const componentName = 'wc-dropdown'
snapshotTest(componentName, 'default', async (page) => {
	await page.getByRole('button', { name: 'Open' }).click()
})
