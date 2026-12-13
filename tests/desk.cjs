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
      const root = pathToFileURL(resolve(__dirname, '../index.html')).href;
      const desk = new URL('desk/index.html',root).href;
      await page.goto(root+'#intro');
      await page.waitForURL(desk+'#intro');
      await page.waitForSelector('#analysis');
      await page.goto(root);
      await page.waitForURL(desk);
      const fit = async () => assert(await page.evaluate(() => document.body.scrollWidth <= innerWidth));
      await fit();
      if (process.env.DESK_PREVIEW) await page.screenshot({path:`/tmp/desk-${width}.png`,fullPage:true});
      const submit = async answer => {
        await page.fill('input', answer);
        await page.click('form .action');
      };
      await page.click('.hero .action');
      const study = page.locator('.agreement-study');
      for (const [toggle,expected] of [
        [null,'The key to the cabinets is missing.'],
        [0,'The keys to the cabinets are missing.'],
        [1,'The keys to the cabinet are missing.'],
        [0,'The key to the cabinet is missing.']
      ]) {
        if (toggle !== null) await study.locator('button').nth(toggle).click();
        assert.equal(await study.locator('.example-line').innerText(),expected);
        await fit();
      }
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
      await page.waitForSelector('#draft');
      await page.click('nav a[href="#desk"]');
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
      await page.click('a[href="#phonetics"]');
      for (const id of ['phonetics','phonology','constituents','dependencies','semantics','pragmatics','variation','history','transmission','acquisition','sign']) {
        await page.fill('textarea#'+id, 'Written response: '+id);
        if (id === 'phonetics') {
          for (const b of await page.locator('[data-tone]').all()) await b.click();
          await page.waitForSelector('figure small:not(:empty)');
          assert.match(await page.innerText('figure small'), /Selected/);
        }
        for (const s of await page.locator('article section').all()) {
          const results = [];
          for (const b of await s.locator('button').all()) {
            await b.click();
            results.push(await s.locator('[role=status]').innerText());
          }
          assert.equal(results.filter(t => t.startsWith('Correct.')).length, 1);
          assert(!results.join('').includes('undefined'));
        }
        await fit();
        await page.click('article a.action');
      }
      await page.fill('#exam0','Exam response');
      await page.fill('#essay','Revised response');
      await page.reload();
      assert.equal(await page.inputValue('#essay'), 'Revised response');
      await fit();
      const download = page.waitForEvent('download');
      await page.click('#export');
      const work = require('node:fs').readFileSync(await (await download).path(),'utf8');
      assert.equal(work.match(/Written response:/g).length,11);
      assert(work.includes('The head is route.') && work.includes('Revised response'));
      await page.click('nav a[href="#desk"]');
      await page.waitForSelector('.hero a[href="#final"]');
      await page.click('nav a[href="#courses"]');
      await page.click('a[href="#LING-102"]');
      await page.click('.hero a');
      for (let n=0; n<10; n++) {
        await page.waitForURL('**/index.html#LING-102/'+['tract','english','detail','places','vowels','vot','spectrum','air','prosody','inventory'][n]);
        await page.waitForFunction(() => !document.querySelector('article details[open]'));
        await page.fill('#response','Phonetics '+n);
        if (n===5) {
          await page.locator('#burst').fill('32');
          await page.locator('#onset').fill('92');
          assert.match(await page.innerText('output'), /= 60 ms/);
          await page.reload();
          assert.equal(await page.inputValue('#response'),'Phonetics 5');
        }
        await page.click('article summary');
        await fit();
        await page.click('article a.action');
      }
      const portfolio = page.waitForEvent('download');
      await page.click('#portfolio');
      const notes = require('node:fs').readFileSync(await (await portfolio).path(),'utf8');
      assert.equal(notes.match(/Phonetics [0-9]/g).length,10);
      assert(!notes.includes('The head is route.'));
      for (const [course,forms] of [
        ['LING-103',['saʃi','ʃiʃi','ʃiʃ','sesi','a.kra','ap.ra']],
        ['LING-104',['dom-et-o-j-n','gözü','gözleri','ilianguka','taomir','ra']],
        ['LING-105',['on a shelf','3','written','have']],
        ['LING-106',['TF','2','A']],
        ['LING-107',['3','1','50']],
        ['LING-108',['65','3','45']],
        ['LING-201',['400','425','-35']],
        ['LING-202',['2','2']],
        ['LING-203',['mira-n sol-tu','T']],
        ['LING-204',['3','1','1','x']],
        ['LING-205',['2','y','6']],
        ['LING-206',['45','luta','40']],
        ['LING-207',['210','60','30']],
        ['LING-208',['64','6','4']],
        ['LING-301',['9','lina-n toma mir-ta','600']],
        ['LING-302',['3','2','34']],
        ['BREADTH-1',['4','450','2']],
        ['BREADTH-2',['1','4200','sali baku miru']],
        ['DEPTH-1',['2','2']],
        ['DEPTH-2',['0','2']],
        ['LING-399',['2','0','601']]
      ]) {
        await page.click('nav a[href="#courses"]');
        await page.click('a[href="#'+course+'"]');
        await page.waitForSelector('#portfolio');
        const routes = await page.locator('article .row').evaluateAll(rows => rows.map(a=>a.hash));
        assert.equal(routes.length,11);
        await page.click('.hero a');
        for (const route of routes) {
          await page.waitForURL('**/index.html'+route);
          await page.waitForSelector('article a[href="#'+course+'"]');
          await page.waitForFunction(() => !document.querySelector('article details[open]'));
          for (const form of await page.locator('.derivation').all()) {
            await form.locator('input').fill('wrong');
            await form.locator('button').click();
            assert.doesNotMatch(await form.locator('[role=status]').innerText(),/Correct/);
            await form.locator('input').fill(forms.shift());
            await form.locator('button').click();
            assert.match(await form.locator('[role=status]').innerText(),/^Correct/);
          }
          if (route === '#LING-399/families') {
            const lab = page.locator('#familyProject');
            const result = lab.getByRole('status');
            assert.match(await result.innerText(),/981 binary records. 19 matched families, 601 languages.*family mean 56.19/);
            const pending = page.waitForEvent('download');
            await lab.getByRole('button').click();
            const table = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            assert.equal(table.split('\tYes\t').length-1,19);
            await lab.locator('select').nth(1).selectOption('2');
            assert.match(await result.innerText(),/12 matched families, 568 languages.*family mean 66.83/);
            await lab.locator('select').first().selectOption('Africa');
            await lab.locator('select').nth(1).selectOption('5');
            assert.match(await result.innerText(),/53 languages.*family mean 78.57/);
            assert((await lab.innerText()).includes('Undefined'));
          }
          if (route === '#DEPTH-2/transfer') {
            const lab = page.locator('#phaseSearch');
            const choices = lab.locator('select');
            for (const inner of [0,1]) for (const outer of [0,1]) {
              await choices.nth(0).selectOption({index:inner});
              await choices.nth(1).selectOption({index:outer});
              for (const rival of [0,1,2]) for (const probe of [0,1]) {
                await choices.nth(2).selectOption({index:rival});
                await choices.nth(3).selectOption({index:probe});
                const verdict = inner ? 'Inner Transfer' : outer ? 'Outer Transfer'
                  : rival>probe ? 'Competitor wins' : 'Target reaches';
                assert((await lab.getByRole('status').innerText()).startsWith(verdict));
              }
            }
          }
          if (route === '#DEPTH-1/licensing') {
            const lab = page.locator('#caseChain');
            const choices = lab.locator('select');
            for (const frame of [0,1,2]) {
              await choices.nth(0).selectOption({index:frame});
              for (const finite of [0,1]) {
                await choices.nth(1).selectOption({index:finite});
                for (const raised of [0,1]) {
                  await choices.nth(2).selectOption({index:raised});
                  const verdict = raised ? finite ? 'finite boundary' : frame===1 ? 'intervenes' : 'Licensed above'
                    : finite || frame===1 ? 'Licensed below' : 'unlicensed overt';
                  assert((await lab.innerText()).includes(verdict));
                }
              }
            }
          }
          if (route === '#BREADTH-2/alignment') {
            const lab = page.locator('#transcriptLab');
            const button = lab.getByRole('button',{name:'Export timing table'});
            assert(await button.isDisabled());
            for (const [label,value] of [['N2 end','2700'],['N3 start','2800'],['N4 end','6100']]) {
              await lab.locator('summary').filter({hasText:label.slice(0,2)}).click();
              await lab.getByLabel(label).fill(value);
            }
            assert.match(await lab.innerText(),/5700 ms annotated; 500 ms unassigned/);
            const pending = page.waitForEvent('download');
            await button.click();
            const table = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            assert(table.includes('N3\t2800\t4200\tpaku rima'));
            await lab.getByLabel('N3 start').fill('');
            assert(await button.isDisabled());
          }
          if (route === '#BREADTH-1/tiers') {
            const lab = page.locator('#tierLab');
            const active = lab.getByRole('status');
            assert.equal(await active.innerText(),'700 ms: MOVE, Surface hold, Raised brows, Shake.');
            await lab.getByLabel('Headshake onset').selectOption('800');
            assert.equal(await active.innerText(),'700 ms: MOVE, Surface hold, Raised brows.');
            await lab.getByRole('slider').evaluate(el=>{el.value=900;el.dispatchEvent(new Event('input'));});
            assert.equal(await active.innerText(),'900 ms: STOP, Surface hold, Raised brows, Shake.');
          }
          if (route === '#LING-302/lines') {
            const lab = page.locator('#concordance');
            assert.match(await lab.innerText(), /16 hits in 3324/);
            await lab.locator('summary').first().click();
            assert.match(await lab.innerText(), /Emma was aware/);
            await lab.getByText('Next lines').click();
            assert.equal(await lab.locator('ol').getAttribute('start'),'7');
            await lab.getByLabel('Chapter selection').selectOption('All six chapters');
            const query = lab.getByLabel('Word or phrase');
            await query.fill('Very much');
            assert.match(await lab.innerText(), /6 hits in 15265.*PMI 3.69/);
            await lab.getByLabel('Novel').selectOption('Sense and Sensibility');
            assert.match(await lab.innerText(), /3 hits in 9402.*PMI 5.07/);
            await query.fill('must');
            const pending = page.waitForEvent('download');
            await lab.getByText('Export all matches').click();
            const exportText = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            assert.equal(exportText.split('\n').filter(line=>/^\d+\.\d+\.\d+\t/.test(line)).length,17);
            await query.fill('!!!');
            assert(await lab.getByText('Export all matches').isDisabled());
          }
          if (route === '#LING-301/atlas') {
            const lab = page.locator('#atlasLab');
            assert.match(await lab.innerText(), /981 of 1582/);
            assert.match(await lab.innerText(), /97.1%/);
            await lab.getByLabel('Rate weighting').selectOption('Families');
            assert.match(await lab.innerText(), /18.3%/);
            await lab.getByLabel('Macroarea').selectOption('Africa');
            assert.match(await lab.innerText(), /228 of 405/);
            assert.match(await lab.innerText(), /96.7%/);
            await lab.getByLabel('Find by name').fill('Iraqw');
            assert.match(await lab.innerText(), /Iraqw .*OV, Prepositions/);
            await lab.getByLabel('Inspect records').selectOption('Excluded records');
            assert.match(await lab.innerText(), /0 matches/);
          }
          if (route === '#LING-208/randomization') {
            const lab = page.locator('#pairedLab');
            const input = lab.locator('input');
            assert.match(await lab.innerText(), /SD 18.71; SE 7.64.*2\/64/);
            await input.fill('10,20,30,40,50,−60');
            assert.match(await lab.innerText(), /28\/64/);
            await input.fill('0,0');
            assert.match(await lab.innerText(), /4\/4/);
            await input.fill('1,,2');
            assert.match(await lab.innerText(), /leave no blanks/);
            await input.fill('8,12,6,-2,4,2,10,0');
            assert.match(await lab.innerText(), /12\/256/);
          }
          if (route === '#LING-207/cohort') {
            const lab = page.locator('#cohortLab');
            assert.match(await lab.innerText(), /73.2%/);
            await lab.getByLabel('Segments heard').selectOption('3');
            assert.match(await lab.innerText(), /95.1%/);
            await lab.getByLabel('Input').selectOption('pam');
            assert.match(await lab.innerText(), /No strict candidate remains/);
            await lab.getByLabel('Input').selectOption('bat');
            assert.match(await lab.innerText(), /34.9%/);
            await lab.getByLabel('Starting weights').selectOption('Equal');
            assert.match(await lab.innerText(), /1.210/);
          }
          if (route === '#LING-206/chronology') {
            const lab = page.locator('#chronologyLab');
            assert.match(await lab.innerText(), /All six predictions match/);
            await lab.getByLabel('First change').selectOption('Final vowel loss');
            assert.match(await lab.innerText(), /Mismatches: pati, lati/);
            await lab.getByLabel('First change').selectOption('Intervocalic voicing');
            assert.match(await lab.innerText(), /padi/);
          }
          if (route === '#LING-205/inference') {
            const lab = page.locator('#entailmentLab');
            const result = () => lab.locator('p').innerText();
            assert.match(await result(), /Premise true/);
            await lab.getByLabel('Direction').selectOption('Downward');
            assert.match(await result(), /^0 countermodels in 216 triples/);
            await lab.getByLabel('Position').selectOption('Scope');
            assert.match(await result(), /Premise true/);
            await lab.getByLabel('Direction').selectOption('Upward');
            await lab.getByLabel('Determiner').selectOption('Exactly one');
            await lab.getByLabel('Individuals').selectOption('1');
            assert.match(await result(), /^0 countermodels in 6 triples/);
            await lab.getByLabel('Individuals').selectOption('2');
            assert.match(await result(), /^2 countermodels in 36 triples/);
          }
          if (route === '#LING-204/cycle') {
            const lab = page.locator('#boundaryLab');
            const result = () => lab.locator('p').innerText();
            assert.match(await result(), /Permitted/);
            await lab.getByLabel('Path').selectOption('Three clauses');
            await lab.getByLabel('Stop at outer').uncheck();
            assert.match(await result(), /Step 2 exits 2/);
            await lab.getByLabel('Stop at innermost').uncheck();
            assert.match(await result(), /Step 1 exits 3/);
            await lab.getByLabel('Path').selectOption('Nominal complement');
            assert.match(await result(), /Step 2 exits 2/);
          }
          if (route === '#LING-203/alignment') {
            const lab = page.locator('#caseLab');
            const result = () => lab.locator('p').innerText();
            await lab.getByLabel('Tense').selectOption('Past');
            assert.match(await result(), /mira luma=ku ven-tu/);
            await lab.getByLabel('Grammar').selectOption('Split');
            assert.match(await result(), /mira=ka luma ven-tu/);
            await lab.getByLabel('Transitive order').selectOption('Patient first');
            assert.match(await result(), /luma mira=ka ven-tu/);
            await lab.getByLabel('Tense').selectOption('Nonpast');
            assert.match(await result(), /luma=ku mira ven-a/);
            await lab.getByLabel('Grammar').selectOption('Uniform ergative');
            assert.match(await result(), /luma mira=ka ven-a/);
          }
          if (route === '#LING-202/ranking') {
            const result = () => page.innerText('#rankingLab p');
            for (const [order,winner] of Object.entries({'012':'pa.ti','102':'pa.ti','021':'pa','201':'pa','120':'pat','210':'pat'})) {
              await page.selectOption('#priority',order);
              assert.equal(await result(),'Ranked: '+winner+'. Weighted: pa.ti.');
            }
            await page.selectOption('#priority','012');
            await page.selectOption('#competition','Abstract');
            assert.equal(await result(),'Ranked: B. Weighted: A.');
            await page.getByLabel('NOCODA weight').selectOption('4');
            assert.equal(await result(),'Ranked: B. Weighted: A, B.');
            await page.selectOption('#competition','/pantak/');
            await page.getByLabel('NOCODA weight').selectOption('5');
            await page.getByLabel('DEP weight').selectOption('2');
            assert.equal(await result(),'Ranked: pa.ni.ta.ki. Weighted: pa.ta, pa.ni.ta.ki, pa.ni.ta.');
          }
          if (route === '#LING-201/spectrum') {
            const peaks = () => page.innerText('#spectrum p');
            assert.match(await peaks(), /10 Hz. Peaks: 500, 550 Hz/);
            await page.selectOption('#durationMs','20');
            assert.match(await peaks(), /50 Hz. Peaks: 500 Hz/);
            await page.selectOption('#taper','Hann');
            await page.selectOption('#durationMs','100');
            assert.match(await peaks(), /500, 550 Hz/);
            await page.selectOption('#components','complex');
            assert.match(await peaks(), /400, 500, 600 Hz/);
            assert.match(await page.innerText('#spectrum output'), /500 Hz: 0.0 dB/);
            await page.locator('#spectrum input').press('Home');
            assert.match(await page.innerText('#spectrum output'), /or lower/);
          }
          if (route === '#LING-105/trees') {
            assert.match(await page.innerText('#treeResult'), /Valid NP/);
            const original = await page.inputValue('#brackets');
            const vp = '[S [NP [D the] [N dogs]] [VP [VP [V chased] [NP [D a] [N cat]]] [PP [P in] [NP [D the] [N yard]]]]]';
            for (const invalid of [original.slice(0,-1),vp+' ]',vp.replace('dogs','cat'),vp.replace('VP','PP')]) {
              await page.fill('#brackets',invalid);
              await page.click('#drawTree');
              assert.doesNotMatch(await page.innerText('#treeResult'), /Valid/);
              assert.equal(await page.locator('.phraseTree').count(),0);
            }
            await page.fill('#brackets',vp);
            await page.click('#drawTree');
            assert.match(await page.innerText('#treeResult'), /Valid VP/);
            await page.click('#resetTree');
            assert.equal(await page.inputValue('#brackets'),original);
          }
          if (route === '#LING-106/quantifiers') {
            const lab = page.locator('#scopeLab');
            const result = lab.locator('[role=status]');
            assert.match(await result.innerText(),/first: true.*first: false/);
            await lab.getByLabel('Reviewer 3 read paper A').check();
            assert.match(await result.innerText(),/first: true.*first: true/);
            await lab.locator('button').click();
            assert.match(await result.innerText(),/first: false.*first: false/);
          }
          if (route === '#LING-107/rates') {
            const lab = page.locator('#variationLab');
            assert.match(await lab.innerText(),/62\.9%.*53\.3%/s);
            await lab.getByLabel('C',{exact:true}).uncheck();
            assert.match(await lab.innerText(),/26\.7%.*42\.5%/s);
            await lab.getByLabel('A',{exact:true}).uncheck();
            await lab.getByLabel('B',{exact:true}).uncheck();
            assert.match(await lab.innerText(),/No rate is defined/);
            await lab.getByLabel('A',{exact:true}).check();
          }
          await page.fill('#response',route);
          if (route === '#LING-399/defense') {
            assert.equal(await page.locator('#yearDrafts details').count(),7);
            const pending = page.waitForEvent('download');
            await page.click('#yearExport');
            const year = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            for (const id of ['LING-301','LING-302','BREADTH-1','BREADTH-2','DEPTH-1','DEPTH-2','LING-399']) assert(year.includes('#'+id+'/'));
            assert(!year.includes('#LING-20') && !year.includes('#LING-10'));
            assert(year.includes(route));
          }
          if (route === '#LING-208/proposal') {
            assert.equal(await page.locator('#yearDrafts details').count(),8);
            const pending = page.waitForEvent('download');
            await page.click('#yearExport');
            const year = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            for (let n=1;n<=8;n++) assert(year.includes('#LING-20'+n+'/'));
            assert(!year.includes('LING-10'));
            assert(year.includes(route));
          }
          if (route === '#LING-108/paper') {
            assert.equal(await page.locator('#yearDrafts details').count(),8);
            const pending = page.waitForEvent('download');
            await page.click('#yearExport');
            const year = require('node:fs').readFileSync(await (await pending).path(),'utf8');
            assert(year.includes('The head is route.') && year.includes('Phonetics 5'));
            for (let n=3;n<=8;n++) assert(year.includes('#LING-10'+n+'/'));
            assert(year.includes(route));
          }
          await page.click('article > details summary');
          await fit();
          await page.click('article a.action');
        }
        assert.equal(forms.length,0);
        await page.click('.hero a[href="'+routes.at(-1)+'"]');
        assert.equal(await page.inputValue('#response'),routes.at(-1));
      }
      assert.deepEqual(errors, []);
      console.log('Offline study and reviews passed:', width);
    }
  } finally { await browser.close(); }
})();
