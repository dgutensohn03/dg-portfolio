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
    console.log('Rendered flagship card, image, case study and technical navigation passed');
  } finally {
    await browser.close();
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
