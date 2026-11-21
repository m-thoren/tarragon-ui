import { snapshotTest } from '@/test-utils'

const componentName = 'wc-popover'
snapshotTest(componentName, 'default', async (page) => {
	await page.getByRole('button', { name: 'Open' }).click()
})
