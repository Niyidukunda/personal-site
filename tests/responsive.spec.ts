import { test, expect } from '@playwright/test';

const pages = [
  '/',
  '/projects',
  '/writing',
  '/writing/building-delegateit-practice',
  '/about',
  '/contact',
];

const viewports = [
  { name: 'mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'wide', width: 1920, height: 1080 },
];

test.describe('Responsive layout', () => {
  for (const pagePath of pages) {
    for (const vp of viewports) {
      test(`Page ${pagePath} should be responsive at ${vp.name}`, async ({ page }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(pagePath);
        const hasHorizontalScroll = await page.evaluate(() => {
          return document.body.scrollWidth > document.body.clientWidth + 2;
        });
        expect(hasHorizontalScroll).toBeFalsy();
        const main = await page.$('main');
        expect(main).not.toBeNull();
        const box = await main!.boundingBox();
        expect(box).not.toBeNull();
        expect(box!.width).toBeGreaterThan(200);
        expect(box!.height).toBeGreaterThan(200);
      });
    }
  }
});
