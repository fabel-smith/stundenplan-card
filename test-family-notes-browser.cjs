const assert = require('node:assert/strict');

module.exports = async (browser, url) => {
  const page = await browser.newPage({viewport:{width:1100,height:900},timezoneId:'Europe/Berlin'});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(4500);
  try {
    for (const source of ['family_json','family']) {
      await page.clock.setFixedTime(new Date('2026-11-23T07:15:00Z'));
      await page.goto(url);
      await page.evaluate(async source_type=>{
        await customElements.whenDefined('stundenplan-card');
        const dialog=document.createElement('hui-dialog-edit-card');
        dialog.style.cssText='display:flex;gap:12px;width:1080px';
        const host=dialog.attachShadow({mode:'open'});
        const rows=[{time:'1.',start:'08:00',end:'08:45',Mo:'Ma',Di:'Ku'},
          {time:'2.',start:'08:50',end:'09:35',Mo:'Ma',Di:'En'}];
        const state={state:'KW 48 (2026-11-23)',attributes:{view_service:1,plan:rows.map(r=>({...r,Stunde:r.time}))}};
        const hass={states:{'sensor.a':state,'sensor.b':state},
          async callWS({service_data:{dates}}) {
            return {response:{requested_days:dates,loaded_days:dates,weeks:{'2026-11-23':rows}}};
          }};
        window.card=document.createElement('stundenplan-card');
        window.ed=document.createElement('stundenplan-card-editor');
        ed.style.cssText='display:block;width:440px';
        card.style.cssText='display:block;width:600px';
        card.hass=hass;
        card.setConfig({type:'custom:stundenplan-card',source_type,days:['Mo','Di'],merge_double_lessons:false,
          family_members:[{name:'Ada',entity:'sensor.a'},{name:'Ben',entity:'sensor.b'}],
          dated_entries:[{match:'period',dates:['2026-11-23'],periods:[1],text:'Private Einzelkarte'}]});
        ed.hass=hass;
        ed.setConfig(card.config);
        window.changes=0;
        ed.addEventListener('config-changed',event=>{changes++;card.setConfig(event.detail.config);});
        host.append(ed,card);
        document.querySelector('#editor').replaceChildren(dialog);
        await ed.updateComplete;
        await card.updateComplete;
        window.notes=()=>[...card.shadowRoot.querySelectorAll('tbody td:not(.time)')].map(td=>
          [...td.querySelectorAll('.datedNote')].map(note=>note.textContent.trim()));
      },source);
      const cells=page.locator('stundenplan-card tbody td:not(.time)');
      const editor=page.locator('stundenplan-card-editor');
      const draft=editor.locator('[data-entry-index="-1"]');
      await cells.first().getByText('Ma',{exact:true}).waitFor();
      assert.equal(await page.locator('.datedNote').count(),0);
      await cells.nth(1).click();
      await cells.first().click();
      assert.equal(await draft.count(),1);
      assert.equal(await draft.getByLabel('Für wen?').inputValue(),'sensor.a');
      assert.equal(await page.evaluate(()=>changes),0);
      const save = async text=>{
        await draft.locator('[data-note-text]').fill(text);
        await draft.locator('[data-note-text]').blur();
        await draft.waitFor({state:'detached'});
      };
      await save('Arbeit');
      assert.deepEqual(await page.evaluate(()=>notes().slice(0,4)),[['Arbeit'],[],[],[]]);
      await cells.nth(1).click();
      await save('Arbeit');
      await cells.first().locator('.datedNote').click();
      assert.equal(await editor.locator('.datedEntry[open] [aria-label="Für wen?"]').inputValue(),'sensor.a');
      await cells.nth(1).locator('.datedNote').click();
      assert.equal(await editor.locator('.datedEntry[open] [aria-label="Für wen?"]').inputValue(),'sensor.b');
      await cells.nth(6).click();
      await draft.getByLabel('Für wen?').selectOption({label:'Alle Kinder'});
      await save('Schulfest');
      assert.deepEqual(await page.evaluate(()=>notes()),[['Arbeit'],['Arbeit'],[],[],[],[],[],[],['Schulfest']]);
      const joint = page.locator('stundenplan-card .familyNotesRow td');
      assert.equal(await joint.getAttribute('colspan'),'2');
      assert.equal(await cells.nth(4).getAttribute('rowspan'),'2');
      await joint.locator('.datedNote').click();
      assert.equal(await editor.locator('.datedEntry[open] [aria-label="Für wen?"]').inputValue(),'all');
      await cells.nth(7).click();
      assert.equal(await draft.getByLabel('Für wen?').inputValue(),'sensor.b');
      await save('Bücher');
      assert.equal(await joint.count(),0);
      assert.deepEqual(await page.evaluate(()=>notes().slice(-2)),[['Schulfest'],['Schulfest','Bücher']]);
      await editor.locator('[data-entry-index="3"] .datedRemove').click();
      await joint.locator('.datedNote').press('Enter');
      assert.equal(await editor.locator('.datedEntry[open] [aria-label="Für wen?"]').inputValue(),'all');
      await editor.locator('[data-entry-index="1"] .datedRemove').click();
      await page.evaluate(async()=>{
        const family_members=[...ed._config.family_members].reverse();
        family_members[1]={...family_members[1],name:'Neu'};
        card.setConfig({...ed._config,family_members});
        await card.updateComplete;
      });
      assert.deepEqual(await page.evaluate(()=>notes().slice(0,2)),[[],['Arbeit']]);
      assert.equal(await page.evaluate(()=>ed._config.dated_entries[0].text),'Private Einzelkarte');
      const badge=page.locator('stundenplan-card .weekBadgeInline');
      const days=page.locator('stundenplan-card .familyWeek');
      assert.equal(await badge.count(),0);
      await editor.locator('[data-section="sources"] .sectionHead').click();
      const setting=editor.getByLabel('A/B-Kennzeichnung für alle Kinder');
      assert.equal(await setting.inputValue(),'off');
      await setting.selectOption('even');
      assert.equal(await badge.textContent(),'Woche A');
      assert.deepEqual(await page.evaluate(()=>notes().slice(0,2)),[['Arbeit'],[]]);
      await setting.selectOption('odd');
      assert.equal(await badge.textContent(),'Woche B');
      await page.locator('stundenplan-card .offsetInline button').last().click();
      assert.equal(await badge.textContent(),'Woche A');
      await page.locator('stundenplan-card .offsetInline button').first().click();
      await setting.selectOption('off');
      assert.equal(await badge.count(),0);
      await setting.selectOption('even');
      // A joint note in the first Tuesday row must not shift clicks in Monday's double lesson.
      await page.evaluate(async()=>{
        window.beforeDouble = ed._config;
        const shared = ed._config.family_notes.find(n=>n.target==='all');
        card.setConfig({...ed._config,merge_double_lessons:true,family_notes:[{...shared,periods:[1]}]});
        ed.setConfig(card.config);
        await card.updateComplete;
        await ed.updateComplete;
      });
      assert.equal(await cells.first().getAttribute('rowspan'),'3');
      const box = await cells.first().boundingBox();
      await cells.first().click({position:{x:10,y:box.height-6}});
      assert.equal(await draft.getByLabel('Für wen?').inputValue(),'sensor.a');
      assert.equal(await page.evaluate(()=>ed._datedDraftEntry.periods.join(',')),'2');
      await page.evaluate(async()=>{
        ed.setConfig(window.beforeDouble);
        await ed.updateComplete;
      });
      await page.evaluate(async()=>{
        const family_members=[...ed._config.family_members].reverse();
        card.setConfig({...ed._config,family_members});
        await card.updateComplete;
      });
      await page.evaluate(async()=>{
        card.hass={...card.hass,states:{'sensor.b':card.hass.states['sensor.b']}};
        await card.updateComplete;
      });
      assert.deepEqual(await page.evaluate(()=>notes()),[[],[],[],[],[],[],['Schulfest'],[]]);
      const rolling = async (now, options={})=>{
        await page.clock.setFixedTime(new Date(now));
        await page.evaluate(async patch=>{
          card.setConfig({...ed._config,view_mode:'rolling',days:['Mo','Di','Mi','Do','Fr'],
            days_ahead:1,rolling_week_only:false,show_week_navigation:false,show_title:false,...patch});
          await card.updateComplete;
        },options);
      };
      await rolling('2026-11-27T07:15:00Z');
      assert.deepEqual(await days.allTextContents(),['Woche A','Woche B']);
      assert.equal(await badge.count(),0);
      await rolling('2026-11-27T07:15:00Z',{week_a_is_even_kw:false,show_header_date:false});
      assert.deepEqual(await days.allTextContents(),['Woche B','Woche A']);
      await rolling('2026-11-27T16:30:00Z',{rolling_switch_mode:'fixed_time',rolling_switch_time:'15:00'});
      assert.equal(await badge.textContent(),'Woche B');
      assert.equal(await days.count(),0);
      await rolling('2027-01-01T07:15:00Z');
      assert.equal(await badge.textContent(),'Woche B');
      assert.equal(await days.count(),0);
    }
    // Two dated Suite weeks let the example cross a week boundary without
    // attributing next Monday's lessons to the current week's JSON sensor.
    await page.clock.setFixedTime(new Date('2026-11-27T07:15:00Z'));
    await page.goto(url);
    await page.evaluate(async()=>{
      await customElements.whenDefined('stundenplan-card');
      const family_members=['Mia','Leo','Lina'].map(name=>({name,entity:'sensor.'+name.toLowerCase()+'_woche'}));
      const times=[['08:00','08:45'],['08:50','09:35'],['09:55','10:40'],['10:45','11:30'],['11:45','12:30']];
      const lessons=[
        ['Deutsch','Mathe','Englisch','Kunst','Sport','Mathe'],
        ['Mathe','Musik','Biologie','Deutsch','Kunst','Englisch'],
        ['Sport','Deutsch','Kunst','Musik','Mathe','Biologie'],
        ['Englisch','Sport','Deutsch','Mathe','Deutsch','Kunst'],
        ['','Kunst','Mathe','Projekt','Projekt','Projekt'],
      ];
      const rows=(key,i)=>times.map(([start,end],n)=>({time:(n+1)+'.',start,end,[key]:lessons[n][i]}));
      const host=document.querySelector('#editor');
      host.style.cssText='width:900px; padding:20px; background:#10191c; --card-background-color:#1a2529; --divider-color:#36484e; --secondary-background-color:#142024;';
      const card=document.createElement('stundenplan-card');
      card.hass={
        states:Object.fromEntries(family_members.map(({entity})=>[entity,{state:'ok',attributes:{view_service:1}}])),
        async callWS({service_data:{entity_id,dates}}) {
          const i=family_members.findIndex(m=>m.entity===entity_id);
          return {response:{requested_days:dates,loaded_days:dates,weeks:{
            '2026-11-23':rows('Fr',i),'2026-11-30':rows('Mo',i+3)}}};
        }
      };
      card.setConfig({type:'custom:stundenplan-card',title:'Familienplan',source_type:'family',family_members,
        days:['Mo','Di','Mi','Do','Fr'],week_mode:'kw_parity',week_a_is_even_kw:true,
        view_mode:'rolling',days_ahead:1,rolling_week_only:false,show_header_date:true,
        highlight_today:true,highlight_today_color:'#1488c7',highlight_current_text:true,highlight_current_text_color:'#51e2c4',
        family_notes:[
          {match:'period',dates:['2026-11-27'],periods:[2],target:'sensor.mia_woche',text:'Mathearbeit',color:'#ffe5ae',background:'#594520'},
          {match:'period',dates:['2026-11-30'],periods:[5],target:'all',text:'Schulfest',color:'#a9f6e5',background:'#174941'}
        ]});
      host.replaceChildren(card);
      await card.updateComplete;
    });
    await page.getByText('Schulfest',{exact:true}).waitFor();
    assert.deepEqual(await page.locator('.familyWeek').allTextContents(),['Woche A','Woche B']);
    assert.deepEqual(await page.locator('.datedNote').evaluateAll(nodes=>nodes.map(n=>[n.textContent,n.closest('td').cellIndex])),
      [['Mathearbeit',1],['Schulfest',0]]);
    const shared = page.locator('.familyNotesRow td');
    assert.equal(await shared.getAttribute('colspan'),'3');
    const monday = await page.locator('thead th').getByText('Mo',{exact:false}).first().evaluate(n=>n.closest('th').getBoundingClientRect().left);
    assert.ok(Math.abs((await shared.boundingBox()).x - monday) < 1);
    if (process.env.FAMILY_NOTES_SCREENSHOT) await page.locator('#editor').screenshot({path:process.env.FAMILY_NOTES_SCREENSHOT});
    await page.evaluate(async()=>{
      const card=document.querySelector('stundenplan-card');
      const entry=card.config.family_notes[1];
      card.setConfig({...card.config,show_time_column:false,display_mode:'compact',
        family_notes:[{...entry,dates:['2026-11-27','2026-11-30']},{...entry,text:'Treffpunkt Aula'}]});
      await card.updateComplete;
    });
    await shared.nth(1).waitFor();
    assert.deepEqual(await shared.evaluateAll(cells=>cells.map(c=>[c.colSpan,...Array.from(c.querySelectorAll('.datedNote'),n=>n.textContent)])),
      [[3,'Schulfest'],[3,'Schulfest','Treffpunkt Aula']]);
    assert.deepEqual(errors,[]);
    console.log('Family notes and week labels passed: Suite and JSON, shared and individual notes, reordering, navigation, parity, rolling and ISO year change.');
  } finally {await page.close();}
};
