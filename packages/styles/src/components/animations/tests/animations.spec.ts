import { expect, test } from '@playwright/test'

test.describe('animation utilities', () => {
	test.beforeEach(async ({ page }) => {
		await page.goto('src/components/animations/tests/default.html')
	})

	test('composes an effect with the scroll trigger', async ({ page }) => {
		const supportsScrollTimeline = await page.evaluate(
			() =>
				CSS.supports('animation-timeline: view()') &&
				CSS.supports('animation-range: entry'),
		)
		const loadStyles = await page.locator('#load').evaluate((element) => {
			const computed = getComputedStyle(element)

			return {
				name: computed.animationName,
				duration: computed.animationDuration,
				timeline: computed.getPropertyValue('animation-timeline').trim(),
			}
		})
		const styles = await page.locator('#scroll').evaluate((element) => {
			const computed = getComputedStyle(element)

			return {
				name: computed.animationName,
				duration: computed.animationDuration,
				timeline: computed.getPropertyValue('animation-timeline').trim(),
			}
		})

		expect(loadStyles).toEqual({
			name: 'fade-in',
			duration: '0.3s',
			timeline: 'auto',
		})
		expect(styles.name).toBe('fade-in')

		if (supportsScrollTimeline) {
			expect(styles.duration).toBe('auto')
			expect(styles.timeline).toBe('view()')
			await expect(page.locator('#scroll-slide')).toHaveCSS(
				'animation-timing-function',
				'ease',
			)
		} else {
			expect(styles.duration).toBe('0.3s')
			expect(styles.timeline).toBe('auto')
		}
	})

	test('disables animation for reduced-motion users', async ({ page }) => {
		await page.emulateMedia({ reducedMotion: 'reduce' })
		await page.reload()

		await expect(page.locator('#load')).toHaveCSS('animation-name', 'none')
	})

	test('staggers load effects but not supported scroll effects', async ({ page }) => {
		const support = await page.evaluate(() => ({
			scrollTimeline:
				CSS.supports('animation-timeline: view()') &&
				CSS.supports('animation-range: entry'),
			siblingIndex: CSS.supports(
				'animation-delay: calc(150ms + (sibling-index() - 1) * 80ms)',
			),
		}))
		const delays = await Promise.all(
			['#stagger-first', '#stagger-second', '#stagger-scroll'].map((selector) =>
				page
					.locator(selector)
					.evaluate((element) => getComputedStyle(element).animationDelay),
			),
		)
		const timings = await Promise.all(
			['#stagger-first', '#stagger-second', '#stagger-scroll'].map((selector) =>
				page
					.locator(selector)
					.evaluate((element) => getComputedStyle(element).animationTimingFunction),
			),
		)

		expect(timings.slice(0, 2)).toEqual(['ease-out', 'ease-out'])
		if (support.siblingIndex) {
			expect(delays.slice(0, 2)).toEqual(['0.15s', '0.23s'])
			expect(delays[2]).toBe(support.scrollTimeline ? '0s' : '0.31s')
		} else {
			expect(delays).toEqual(['0s', '0s', '0s'])
		}
		expect(timings[2]).toBe(support.scrollTimeline ? 'linear' : 'ease-out')
	})
})
