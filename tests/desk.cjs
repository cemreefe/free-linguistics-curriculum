// Optional browser smoke test: NODE_PATH=$(npm root -g) node tests/desk.cjs
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');

(async () => {
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL });
  try {
    for (const width of [1120, 360]) {
      const page = await browser.newPage({viewport:{width,height:860}, offline:true, reducedMotion:'reduce'});
      const errors = [];
      page.on('pageerror', error => errors.push(error));
      page.setDefaultTimeout(3000);
      await page.goto(pathToFileURL(resolve(__dirname, '../desk/index.html')).href);
      const fit = async () => assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
      await fit();
      if (process.env.DESK_PREVIEW) await page.screenshot({path:`/tmp/desk-${width}.png`,fullPage:true});
      const submit = async answer => {
        await page.fill('input', answer);
        await page.click('form .action');
      };
      await page.click('.hero .action');
      await page.click('[data-form="are"]');
      assert.match(await page.innerText('[role=status]'), /try again/);
      await page.click('[data-form="is"]');
      assert.match(await page.innerText('[role=status]'), /evidence against/);
      await page.fill('#analysis', 'The head is route.');
      await page.reload();
      assert.equal(await page.inputValue('#analysis'), 'The head is route.');
      await fit();
      await page.click('a[href="#0"]');
      await submit('wrong');
      await page.click('form summary');
      assert.match(await page.innerText('form'), /toe-s/);
      for (const answer of ['toe-s','2','un-lock-s','repack','painter','inflection','kediler','kapılar','vek','nu-sol-ka','nuvekka','nutamka']) {
        await submit(answer);
        await fit();
        assert.match(await page.innerText('#practice'), /Correct/i);
        if (answer === 'toe-s') await page.reload();
        else await page.click('#practice .action');
      }
      await page.waitForSelector('.line');
      assert.match(await page.innerText('.line small'), /5 of 5/);
      await page.clock.setFixedTime(new Date(Date.now()+90000000));
      await page.reload();
      await page.click('.notice');
      for (const answer of ['zorb-s','re-fill-s','derivation','kalemler','masupo']) {
        await submit(answer);
        await page.click('#practice .action');
      }
      await page.waitForSelector('.hero');
      assert.equal(await page.locator('.notice').count(), 0);
      await page.click('a.row[href="#assignment"]');
      await page.fill('#draft', 'Two analyses');
      await page.locator('article summary').first().click();
      await page.fill('#revision', 'The vowel rule');
      await fit();
      await page.reload();
      assert.equal(await page.inputValue('#draft'), 'Two analyses');
      assert.equal(await page.inputValue('#revision'), 'The vowel rule');
      assert.deepEqual(errors, []);
      console.log('Offline study and reviews passed:', width);
    }
  } finally { await browser.close(); }
})();
