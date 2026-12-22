const assert = require('node:assert/strict');

module.exports = async (browser, url) => {
  const page = await browser.newPage({viewport:{width:380,height:800},timezoneId:'Europe/Berlin'});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.clock.setFixedTime(new Date('2026-11-27T07:15:00Z'));
    await page.goto(url);
    await page.evaluate(async () => {
      await customElements.whenDefined('stundenplan-card');
      window.calls = [];
      const state = 'KW 48 (2026-11-23)';
      const Stunde = '1. 08:00:00 - 08:45:00';
      window.mock = {
        states:{
          'sensor.a':{state,attributes:{plan:[{Stunde,Fr:'Ma',Mo:'Alt'}]}},
          'sensor.b':{state,attributes:{plan:JSON.stringify([{Stunde,Fr:'D',Mo:'Ku'}])}},
          'sensor.c':{state:'ok',attributes:{view_service:1,meta:{week_start:'20261123'},
            rows_table:[{time:'1.',start:'08:00',end:'08:45',Fr:'Eng',Mo:'Mu'}]}}
        },
        callService() { calls.push('service'); },
        callWS() { calls.push('ws'); }
      };
      window.cfg = {type:'custom:stundenplan-card',source_type:'family_json',days:['Mo','Di','Mi','Do','Fr'],
        view_mode:'rolling',days_ahead:1,rolling_week_only:false,show_header_date:true,
        family_members:[{name:'Ada',entity:'sensor.a'},{name:'Ben',entity:'sensor.b'},
          {name:'Chi',entity:'sensor.c',attribute:'rows_table',time_key:'time'}]};
      window.card = document.createElement('stundenplan-card');
      card.hass = mock;
      card.setConfig(cfg);
      document.querySelector('#editor').replaceChildren(card);
      await card.updateComplete;
      window.root = card.shadowRoot;
      window.values = () => [...root.querySelectorAll('tbody tr:not(.break) td:not(.time)')].map(td => td.textContent.trim());
    });
    assert.deepEqual(await page.evaluate(()=>values()),['Ma','D','Eng','','','']);
    assert.deepEqual(await page.evaluate(()=>[...root.querySelectorAll('.thDate')].map(e=>e.textContent)),['27.11.2026','30.11.2026']);
    assert.equal(await page.locator('.childNames small').count(),3);
    assert.deepEqual(await page.evaluate(async()=>{
      card.hass = {...mock,states:{...mock.states,'sensor.b':{state:'KW 49 (2026-11-30)',attributes:{
        plan:[{Stunde:'1. 08:00 - 08:45',Mo:'Bio',Fr:'Neu'}]}}}};
      await card.updateComplete;
      return values();
    }),['Ma','','Eng','','Bio','']);
    await page.evaluate(async()=>{
      window.ed = document.createElement('stundenplan-card-editor');
      ed.hass = mock;
      ed.setConfig({type:cfg.type,source_type:'manual'});
      ed._open={sources:true};
      document.querySelector('#editor').replaceChildren(ed);
      ed.setSourceType('family_json');
      await ed.updateComplete;
    });
    assert.deepEqual(await page.evaluate(()=>ed._config.family_json),{attribute:'plan',time_key:'Stunde'});
    const members = page.locator('.familyMember');
    assert.equal(await members.count(),2);
    await members.last().getByRole('checkbox').check();
    await members.last().getByLabel('Attribut').fill('rows_table');
    await members.last().getByLabel('Time-Key').fill('time');
    await members.last().getByLabel('Time-Key').blur();
    assert.deepEqual(await page.evaluate(()=>ed._config.family_members[1]),{entity:'',name:'',attribute:'rows_table',time_key:'time'});
    await members.last().getByRole('checkbox').uncheck();
    assert.deepEqual(await page.evaluate(()=>ed._config.family_members[1]),{entity:'',name:''});
    await page.evaluate(async()=>{ed.setConfig(cfg);await ed.updateComplete;});
    assert.equal(await members.last().getByLabel('Attribut').inputValue(),'rows_table');
    assert.equal(await members.first().getByLabel('Attribut').count(),0);
    assert.equal(await page.evaluate(()=>ed.getFilterSubjects().includes('Eng')),true);
    await page.getByLabel('Attribut',{exact:true}).first().fill('wochenplan');
    await page.getByLabel('Attribut',{exact:true}).first().blur();
    assert.deepEqual(await page.evaluate(()=>[ed._config.family_json,ed._config.family_members[2].attribute]),
      [{attribute:'wochenplan',time_key:'Stunde'},'rows_table']);
    await page.evaluate(async()=>{
      ed.setConfig({type:cfg.type,source_type:'sensor',source_entity:'sensor.a',source_attribute:'plan',source_time_key:'Stunde'});
      ed.setSourceType('family_json');
      await ed.updateComplete;
    });
    assert.deepEqual(await page.evaluate(()=>[ed._config.family_json,ed._config.family_members[0].entity]),
      [{attribute:'plan',time_key:'Stunde'},'sensor.a']);

    // Three direct weekly sensors, with shared defaults and no Suite service.
    await page.setViewportSize({width:980,height:700});
    await page.clock.setFixedTime(new Date('2026-11-23T07:15:00Z'));
    const example = await page.evaluate(async()=>{
      const family_members = ['Mia','Leo','Lina'].map(name=>({name,entity:'sensor.'+name.toLowerCase()+'_wochenplan_json'}));
      const times = [['08:00','08:45'],['08:50','09:35'],['09:55','10:40'],['10:45','11:30'],['11:45','12:30']];
      const lessons = [
        ['Deutsch','Mathe','Englisch','Kunst','Sport','Mathe'],
        ['Mathe','Musik','Biologie','Deutsch','Kunst','Englisch'],
        ['Sport','Deutsch','Kunst','Musik','Mathe','Biologie'],
        ['Englisch','Sport','Deutsch','Mathe','Deutsch','Kunst'],
        ['','Kunst','Mathe','Englisch','','Musik'],
      ];
      const states = Object.fromEntries(family_members.map(({entity},i)=>[entity,{
        state:'KW 48 (2026-11-23)',
        attributes:{plan:times.map(([start,end],n)=>({
          Stunde:(n+1)+'. '+start+':00 - '+end+':00', Mo:lessons[n][i], Di:lessons[n][i+3]
        }))}
      }]));
      const host = document.querySelector('#editor');
      host.style.cssText='width:900px; padding:20px; background:#10191c; --card-background-color:#1a2529; --divider-color:#36484e; --secondary-background-color:#142024;';
      card.setConfig({...cfg,family_members,title:'Familienplan',highlight_today:true,highlight_today_color:'#1488c7',
        highlight_current_text:true,highlight_current_text_color:'#51e2c4',highlight_current:true,highlight_current_color:'#25ab95'});
      card.hass = {...mock,states};
      host.replaceChildren(card);
      await card.updateComplete;
      const data = [...root.querySelectorAll('tbody tr:not(.break)')].map(tr =>
        [...tr.querySelectorAll('td:not(.time)')].map(td => td.textContent.trim()));
      return {data,lessons,warnings:root.querySelectorAll('.datedWarning').length};
    });
    assert.deepEqual(example.data, example.lessons);
    assert.equal(example.warnings,0);
    if (process.env.FAMILY_JSON_SCREENSHOT) await page.locator('#editor').screenshot({path:process.env.FAMILY_JSON_SCREENSHOT});
    assert.deepEqual(await page.evaluate(()=>calls),[]);
    assert.deepEqual(errors,[]);
    console.log('JSON family browser: three children, mixed formats, live updates, week boundaries, editor, no service calls passed.');
  } finally { await page.close(); }
};
