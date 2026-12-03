import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium, devices } = require(process.env.HRG_PLAYWRIGHT_PACKAGE || 'playwright');
const base = new URL(process.env.HRG_QA_URL || 'http://127.0.0.1:4181').origin;
const browser = await chromium.launch({
  ...(process.env.HRG_CHROMIUM_PATH ? {executablePath:process.env.HRG_CHROMIUM_PATH} : {}),
  args:['--no-sandbox','--disable-dev-shm-usage'],
  proxy:base.startsWith('https:')&&process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined,
});
try {
  for (const [name, opts] of [
    ['desktop',{viewport:{width:1440,height:960}}],
    ['iphone',devices['iPhone 13']],
    ['compact',{viewport:{width:320,height:610},reducedMotion:'reduce'}]
  ]) {
    const page=await browser.newPage({...opts,ignoreHTTPSErrors:true});
    const failures=[]; const urls=[];
    page.on('pageerror',e=>failures.push(e.message));
    page.on('request',r=>urls.push(new URL(r.url()).pathname));
    await page.route('**/*', route => {
      const u = new URL(route.request().url());
      if (u.origin === base && u.pathname.startsWith('/api/apps/public/')) return route.fulfill({json:{}});
      return u.origin === base && ['GET','HEAD'].includes(route.request().method()) ? route.continue() : route.abort();
    });
    if (process.env.HRG_QA_ACCESS) await page.goto(process.env.HRG_QA_ACCESS,{waitUntil:'domcontentloaded'});
    assert.equal((await page.goto(base,{waitUntil:'domcontentloaded'})).status(),200);
    await page.locator('.hrg-hero h1').waitFor();
    const tour=page.locator('#home-tour');
    const trigger = tour.getByRole('button',{name:'Walk through this home'});
    const poster=tour.locator('figure img');
    await tour.scrollIntoViewIfNeeded();
    await poster.evaluate(el=>el.decode());
    assert.ok(await page.locator('.hrg-hero-film video').count());
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'),'https://www.hrgprefab.com/');
    assert.equal(await page.evaluate(()=>{const h=document.querySelector('.hrg-hero'),t=document.querySelector('#home-tour'),b=document.querySelector('#build');return !!(h.compareDocumentPosition(t)&4)&&!!(t.compareDocumentPosition(b)&4)}),true);
    assert.deepEqual([...new Set(urls.filter(v=>v.includes('/virtual-build/courtyard/')))],['/virtual-build/courtyard/living-poster.webp']);
    assert.equal(urls.some(v=>/CourtyardTour-.+\.js$/.test(v)),false);
    if (name!=='compact' && !process.env.HRG_NO_PICS) await tour.screenshot({path:`/tmp/hrg-courtyard-${name}-intro.png`});
    await trigger.click();
    const view=tour.getByRole('region',{name:'Courtyard One walkthrough'});
    const img=view.locator('.hrg-courtyard-scene img');
    await img.evaluate(el=>el.decode());
    const expected=['Entry','Living','Kitchen','Bedroom'];
    for(const room of expected) {
      await view.getByRole('button',{name:room,exact:true}).click();
      await view.getByRole('button',{name:'Finished',exact:true}).click();
      await img.evaluate(el=>el.decode());
      assert.match(await img.getAttribute('src'),new RegExp(room.toLowerCase()+'-finished'));
      assert.equal(await view.getByRole('img',{name:new RegExp('Floor plan showing '+room)}).count(),1);
      await view.getByRole('button',{name:'Model',exact:true}).click();
      await img.evaluate(el=>el.decode());
      assert.match(await img.getAttribute('src'),new RegExp(room.toLowerCase()+'-model'));
    }
    await view.getByRole('button',{name:'Next room'}).click();
    assert.equal(await view.getByRole('button',{name:'Entry',exact:true}).getAttribute('aria-pressed'),'true');
    await view.getByRole('button',{name:'Living',exact:true}).click();
    await view.getByRole('button',{name:'Finished',exact:true}).click();
    await img.evaluate(el=>el.decode());
    if (name!=='compact' && !process.env.HRG_NO_PICS) await view.screenshot({path:`/tmp/hrg-courtyard-${name}-tour.png`});
    assert.equal(await tour.evaluate(el=>el.scrollWidth>innerWidth),false);
    for (const target of await view.getByRole('button').all()) {
      const b=await target.boundingBox(); assert.ok(b.width>=44&&b.height>=44, JSON.stringify(b));
    }
    await page.keyboard.press('Escape');
    await trigger.waitFor();
    await page.waitForFunction(()=>document.activeElement?.textContent.includes('Walk through this home'));
    await tour.getByRole('link',{name:'Start Project Builder'}).click();
    await page.waitForURL('**/#build');
    await page.locator('#build').getByRole('button',{name:/Materials only/}).waitFor();
    await page.goBack(); await trigger.waitFor();
    await page.locator('.hrg-hero').getByRole('link',{name:'Preview in 3D'}).click();
    await page.waitForURL('**/#virtual-build');
    await page.locator('#virtual-build').getByRole('button',{name:'Try an 800 sq. ft. example'}).waitFor();
    assert.deepEqual(failures,[]);
    console.log(`${name} PASS: deferred tour code and media, 8 paired views, highlight, controls, Escape focus, Project Builder, history, Virtual Build and canonical`);
    await page.close();
  }
} finally {
  await browser.close();
}
