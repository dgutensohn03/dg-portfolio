const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = 'http://127.0.0.1:8765/dg-portfolio/';
const live = 'https://dgutensohn03.github.io/dotnet-insurance-dashboard/';
const repo = 'https://github.com/dgutensohn03/dotnet-insurance-dashboard';
const property = 'https://dgutensohn03.github.io/PropertyOps/';
const caseUrl = new URL('insurance-operations/', base).href;
const deepUrl = new URL('insurance-operations/technical-deep-dive/', base).href;
const normalize = url => url.replace(/\/$/, '');

async function checkLinks(scope, urls, context) {
  const links = await scope.locator('a[href]').evaluateAll(anchors => anchors.map(a => a.href));
  for (const url of urls) {
    assert(links.some(link => normalize(link) === normalize(url)), context + ': missing link ' + url);
  }
}

async function main() {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
    const failures = [];
    page.on('pageerror', error => failures.push(error.message));
    const response = await page.goto(base);
    assert(response && response.ok(), 'Homepage failed to load');
    const desktopNav = page.locator('[data-portfolio-navbar]');
    await desktopNav.getByRole('button', { name: 'Projects', exact: true }).waitFor();
    const desktopFit = await desktopNav.evaluate(el => {
      const bounds = el.getBoundingClientRect();
      const controls = [...el.querySelectorAll('button')];
      return bounds.width <= 741 && controls.length === 6 &&
        controls.every(button => {
          const rect = button.getBoundingClientRect();
          return rect.left >= bounds.left && rect.right <= bounds.right + 1 &&
            rect.height >= 44 && rect.width >= 44;
        }) && getComputedStyle(controls[0]).flexDirection === 'row';
    });
    assert(desktopFit, 'Desktop navigation is not compact or correctly aligned');
    await page.getByRole('heading', { level: 1, name: /Senior Software Engineer/ }).waitFor();
    assert.equal(await page.locator('[data-career-stats]').getByText('100,000+', { exact: false }).count(), 1);
    await checkLinks(page.locator('#home'), [new URL('experience/', base).href], 'Homepage experience CTA');
    assert.equal(await page.locator('[data-career-stats] .career-stat-value').count(), 3);
    assert.equal(await page.locator('[data-career-stats]').getByText('Global', { exact: true }).count(), 1);
    assert.equal(await page.locator('[data-career-stats]').getByText('Developers supported and guided', { exact: true }).count(), 0);
    assert(await page.locator('[data-career-stats] .career-stat-value').evaluateAll(els => els.every(el => getComputedStyle(el).fontFamily.includes('Space Grotesk'))), 'Career facts use consistent typography');
    assert.equal(await page.locator('#home .portfolio-link-primary').count(), 1);
    const heroActions = page.locator('#home .portfolio-link-primary, #home .portfolio-link-secondary');
    assert.equal(await heroActions.count(), 2);
    assert(await heroActions.evaluateAll(els => els.every(el => {
      const style = getComputedStyle(el);
      return style.borderRadius === '8px' && style.textDecorationLine === 'none' && el.getBoundingClientRect().height >= 44;
    })), 'Homepage actions must share a compact button style and accessible touch target');

    await page.getByRole('button', { name: 'Explore my work' }).click();
    await page.waitForFunction(() => {
      const el = document.querySelector('#projects h2');
      return el && el.getBoundingClientRect().top >= 0 && el.getBoundingClientRect().top < innerHeight;
    });
    await page.locator('[data-about-layout]').getByRole('heading', { name: 'Engineering capabilities' }).waitFor();
    for (const [name, route] of [[/LRS Analytics.*React Dashboard/, 'lrs-analytics-case-study/'], [/AI-Assisted Engineering Across the Project Lifecycle/, 'ai-assisted-lifecycle/']]) {
      const feature = page.locator('#projects article').filter({ has: page.getByRole('heading', { name }) });
      assert.equal(await feature.count(), 1, 'Case study must appear exactly once in the project grid');
      await feature.getByRole('button', { name: /View project details:/ }).waitFor();
      await checkLinks(feature, [new URL(route, base).href], 'Unified project card');
      const src = await feature.locator('img').getAttribute('src');
      assert(src, 'Project card missing preview image');
      assert((await page.request.get(new URL(src, base).href)).ok(), 'Project card preview image failed');
    }
    const card = page.locator('article').filter({ has: page.getByRole('heading', { name: /InsureOps/ }) });
    await card.waitFor({ state: 'visible' });
    await checkLinks(card, [caseUrl, live, repo], 'InsureOps card');
    await checkLinks(page, [property, property + 'case-study/'], 'Homepage');
    const preview = card.locator('img');
    await preview.scrollIntoViewIfNeeded();
    const src = await preview.getAttribute('src');
    assert(src && src.startsWith('/dg-portfolio/'), 'Incorrect InsureOps preview base path');
    const imageResponse = await page.request.get(new URL(src, base).href);
    assert(imageResponse.ok(), 'InsureOps preview request failed');
    await card.getByRole('link', { name: 'Explore case study' }).click();
    await page.waitForURL(caseUrl);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await checkLinks(page, [base, deepUrl, live, repo], 'Case study');
    await page.getByRole('link', { name: /Read technical deep dive/i }).click();
    await page.waitForURL(deepUrl);
    await page.getByRole('heading', { level: 1 }).waitFor();
    await checkLinks(page, [caseUrl, repo], 'Technical deep dive');
    assert.deepEqual(failures, [], 'Browser runtime errors');
    for (const viewport of [{ width: 390, height: 844 }, { width: 320, height: 568 }, { width: 430, height: 932 }]) {
      const mobile = await browser.newPage({ viewport, isMobile: true, hasTouch: true });
      const mobileErrors = [];
      mobile.on('pageerror', error => mobileErrors.push(error.message));
      const mobileResponse = await mobile.goto(base);
      assert(mobileResponse && mobileResponse.ok(), 'Mobile homepage failed to load');
      const navbar = mobile.locator('[data-portfolio-navbar]');
      await navbar.getByRole('button', { name: 'Projects', exact: true }).waitFor();
      const navFit = await navbar.evaluate(el => {
        const header = el.getBoundingClientRect();
        const buttons = [...el.querySelectorAll('button')];
        return header.left >= 0 && header.right <= window.innerWidth + 1 &&
          buttons.length === 6 && buttons.every(button => {
            const rect = button.getBoundingClientRect();
            const icon = button.querySelector('svg')?.getBoundingClientRect();
            return rect.width >= 44 && rect.height >= 44 &&
              rect.left >= header.left && rect.right <= header.right + 1 &&
              icon && icon.width <= 19 && icon.height <= 19;
          }) && buttons.every((button, i) => i === 0 ||
            button.getBoundingClientRect().left >= buttons[i - 1].getBoundingClientRect().right - 1);
      });
      assert(navFit, 'Mobile navigation icons, touch targets, or spacing are incorrect');
      assert.equal(await mobile.getByRole('button', { name: 'Go to Projects', includeHidden: true }).count(), 1);
      assert.equal(await mobile.getByRole('button', { name: 'Go to Projects', includeHidden: true }).isVisible(), false, 'Redundant side navigation must be hidden on phones');
      await mobile.getByRole('heading', { level: 1, name: /Senior Software Engineer/ }).waitFor();
      const homeFits = await mobile.locator('#home').evaluate(el => el.scrollWidth <= el.clientWidth + 1 && el.querySelectorAll('h1').length === 1 && document.querySelectorAll('#home').length === 1);
      assert(homeFits, 'Mobile homepage has horizontal overflow or duplicate headings/IDs');
      await mobile.getByRole('button', { name: 'About', exact: true }).click();
      await mobile.locator('[data-about-layout]').getByRole('heading', { name: 'Engineering capabilities' }).waitFor();
      assert(await mobile.locator('[data-about-layout]').evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'Mobile About layout overflows');
      await mobile.getByRole('button', { name: 'Projects', exact: true }).click();
      const section = mobile.locator('#projects');
      const heading = section.getByRole('heading', { name: 'Enterprise Platforms & Solutions' });
      await heading.waitFor({ state: 'visible' });
      await mobile.waitForFunction(() => {
        const heading = document.querySelector('#projects h2');
        if (!heading) return false;
        const rect = heading.getBoundingClientRect();
        return rect.top >= 0 && rect.top < window.innerHeight && rect.bottom > 0;
      });
      assert.equal(await mobile.locator('[data-scroll-container]').evaluate(el => getComputedStyle(el).scrollSnapType), 'none', 'Mobile scrolling must not snap');
      const cards = section.locator('article').filter({ has: mobile.getByRole('heading', { name: /InsureOps/ }) });
      await cards.first().scrollIntoViewIfNeeded();
      const visible = await cards.first().evaluate(el => {
        for (let node = el; node; node = node.parentElement) {
          const style = getComputedStyle(node);
          if (Number(style.opacity) < 0.99 || style.visibility === 'hidden' || style.display === 'none') return false;
        }
        const rect = el.getBoundingClientRect();
        return rect.left >= 0 && rect.right <= window.innerWidth + 1 && rect.bottom > 0 && rect.top < window.innerHeight;
      });
      assert(visible, 'Project card is hidden, clipped, or outside the mobile viewport');
      await checkLinks(cards.first(), [caseUrl, live, repo], 'Mobile InsureOps card');
      await cards.first().getByRole('button', { name: /View project details:.*InsureOps/ }).click();
      const modal = mobile.locator('[data-project-modal]');
      const scroll = modal.locator('[data-project-modal-scroll]');
      const title = modal.locator('[data-project-modal-title]');
      await modal.waitFor({ state: 'visible' });
      await checkLinks(modal, [caseUrl, deepUrl, live, repo], 'Mobile InsureOps popup');
      const dimensions = await modal.evaluate(el => {
        const scroller = el.querySelector('[data-project-modal-scroll]');
        const metadata = el.querySelector('[data-project-modal-metadata]');
        return { ratio: scroller.clientHeight / el.clientHeight,
          overflow: scroller.scrollHeight > scroller.clientHeight,
          metadataPosition: getComputedStyle(metadata).position };
      });
      assert(dimensions.ratio >= 0.65, 'Mobile popup content occupies too little of the modal');
      assert(dimensions.overflow, 'Mobile popup content is not scrollable');
      assert.equal(dimensions.metadataPosition, 'relative', 'Mobile project metadata must scroll with the content');
      const titleBefore = await title.boundingBox();
      await scroll.evaluate(el => el.scrollTo({ top: el.scrollHeight, behavior: 'instant' }));
      await mobile.waitForFunction(() => {
        const el = document.querySelector('[data-project-modal-scroll]');
        return el && el.scrollTop + el.clientHeight >= el.scrollHeight - 3;
      });
      const titleAfter = await title.boundingBox();
      assert(Math.abs(titleBefore.y - titleAfter.y) <= 1, 'Project title should remain visible while scrolling');
      await modal.getByRole('button', { name: 'Close modal' }).click();
      await modal.waitFor({ state: 'hidden' });
      assert.deepEqual(mobileErrors, [], 'Mobile browser runtime errors');
      await mobile.close();
    }
    console.log('Rendered flagship navigation and mobile project visibility passed');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
