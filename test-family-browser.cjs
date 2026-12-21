const assert = require('node:assert/strict');

module.exports = async (browser, url) => {
  const page = await browser.newPage({viewport:{width:360,height:800},timezoneId:'Europe/Berlin'});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.clock.setFixedTime(new Date('2026-11-23T09:00:00Z'));
    await page.goto(url);
    await page.evaluate(async () => {
      await customElements.whenDefined('stundenplan-card');
      const state = {state:'ok',attributes:{view_service:1}};
      window.calls = [];
      window.mode = '';
      window.mock = {
        states:{'sensor.a':state,'sensor.b':state,'sensor.other':{attributes:{}}},
        callService() { calls.push('write'); },
        async callWS({service, service_data:{entity_id, dates}}) {
          calls.push(service);
          const a = entity_id === 'sensor.a';
          const first = {time:'1.',start:'08:00',end:'08:45',Mo:'Ma',Di:'Ku',
            cell_details:{Mo:[{text:'Ma',subject:'Ma',subject_label:'Mathe A',rooms:[],teachers:[],notes:[]}]}};
          const rows = a ? [first, {break:true,time:'08:45–09:00',label:'Pause'},
            {time:'2.',start:'09:00',end:'09:45',Mo:'D',Di:'Mu'}] :
            [{time:'2.',start:mode === 'mismatch' ? '09:10' : '09:00:00',end:'09:45:00',Mo:'Sp',Di:'En'},
             {time:'3.',start:'10:00',end:'10:45',Mo:'Bio'}];
          if (!a && mode === 'cancel') {
            rows[0].Mo = 'Entfällt: Sp';
            rows[0].cell_styles = [{bg:'#d32f2f',bg_alpha:0.20,color:'var(--error-color, #ff5252)'}];
          }
          if (!a && mode === 'parallel') rows[0].Mo = '---\nA fällt aus\n\nEntfällt: B\n\nEntfällt: C';
          return {response:{requested_days:dates,loaded_days:!a && mode === 'missing' ? dates.slice(1) : dates,
            weeks:{'2026-11-23':rows,'2026-11-30':[{...first,cell_details:{},Mo:a?'X':'Y'}]}}};
        }
      };
      window.cfg = {type:'custom:stundenplan-card',source_type:'family',days:['Mo','Di'],show_subject_label:true,
        family_members:[{name:'Ada',entity:'sensor.a'},{name:'Ben',entity:'sensor.b'}],trim_empty_rows:true};
      const host = document.querySelector('#editor');
      host.style.width = '320px';
      window.draw = async (patch={}) => {
        window.card = document.createElement('stundenplan-card');
        card.hass = mock;
        card.setConfig({...cfg,...patch});
        host.replaceChildren(card);
        window.root = card.shadowRoot;
        await settle();
      };
      window.settle = async () => {
        await card.updateComplete;
        await new Promise(resolve => setTimeout(resolve, 20));
        await card.updateComplete;
      };
      window.values = () => [...root.querySelectorAll('tbody tr:not(.break)')].map(tr =>
        [...tr.querySelectorAll('td:not(.time)')].map(td => td.textContent.trim()));
      await draw();
    });
    assert.deepEqual(await page.evaluate(()=>values()),[
      ['Mathe A','','Ku',''],['D','Sp','Mu','En'],['','Bio','','']]);
    assert.deepEqual(await page.evaluate(()=>[...root.querySelectorAll('.childNames th')].map(h=>h.textContent.trim())),
      ['Ada','Ben','Ada','Ben']);
    assert.deepEqual(await page.evaluate(()=>[root.querySelector('thead .time').rowSpan,
      root.querySelector('thead th:not(.time)').colSpan,root.querySelector('.break td:not(.time)').colSpan,
      card.getLastLessonEnd(),root.querySelector('.card').clientWidth<=320]),[2,2,4,'10:45',true]);
    assert.deepEqual(await page.evaluate(async()=>{
      root.querySelectorAll('.btnMini')[1].click(); await settle(); return values()[0].slice(0,2);
    }),['X','Y']);
    assert.deepEqual(await page.evaluate(async()=>{
      await draw({view_mode:'rolling',days_ahead:2,rolling_week_only:false}); return values()[0];
    }),['Mathe A','','Ku','','X','Y']);
    assert.deepEqual(await page.evaluate(async()=>{
      mode='missing'; await draw(); return [values()[1],card.getLastLessonEnd(),root.querySelector('small').textContent];
    }),[['D','','Mu','En'],'','Kein Plan']);
    assert.match(await page.evaluate(async()=>{
      mode='mismatch'; await draw(); return root.querySelector('.datedWarning').textContent;
    }),/Abweichende Stundenzeiten/);
    assert.deepEqual(await page.evaluate(()=>values().slice(1,3)),[['D','','Mu',''],['','Sp','','En']]);
    assert.deepEqual(await page.evaluate(async()=>{
      mode='cancel'; await draw({strike_cancelled_subject:true});
      return [...root.querySelectorAll('tbody tr:nth-child(3) td:not(.time)')].map(td=>!!td.querySelector('s'));
    }),[false,true,false,false]);
    assert.deepEqual(await page.evaluate(async()=>{
      card.hass={...mock,states:{'sensor.a':mock.states['sensor.a']}};
      await settle();
      return [values()[1],root.querySelectorAll('.childNames small').length];
    }),[['D','','Mu',''],2]);
    assert.match(await page.evaluate(async()=>{
      await draw({family_members:[cfg.family_members[0],cfg.family_members[0]]});
      return root.querySelector('.datedWarning').textContent;
    }),/doppelt/);
    assert.deepEqual(await page.evaluate(()=>[...new Set(calls)]),['get_view']);
    await page.evaluate(async()=>{
      mode='parallel'; await draw({display_mode:'compact',tap_action:{action:'toggle_view'}});
    });
    const list=page.locator('.familyCourses');
    assert.equal(await list.locator('summary').innerText(),'3 Ausfälle');
    assert.equal(await list.locator('.cellMulti').isVisible(),false);
    await list.locator('summary').click();
    assert.equal(await list.locator('.cellMulti').isVisible(),true);
    assert.equal(await page.locator('.childNames th').count(),4);
    await page.evaluate(()=>draw());
    assert.equal(await list.count(),0);
    await page.evaluate(async()=>{
      window.ed=document.createElement('stundenplan-card-editor');
      ed.hass=mock;
      ed.setConfig({type:cfg.type,source_type:'entity',source_entity:'sensor.a'});
      ed._open={sources:true};
      document.querySelector('#editor').replaceChildren(ed);
      ed.setSourceType('family');
      await ed.updateComplete;
    });
    const members=page.locator('.familyMember');
    assert.equal(await members.count(),2);
    assert.equal(await members.first().locator('select').inputValue(),'sensor.a');
    await members.last().locator('select').selectOption('sensor.b');
    await members.last().locator('input').fill('Ben');
    assert.deepEqual(await page.evaluate(()=>ed._config.family_members[1]),{entity:'sensor.b',name:'Ben'});
    await page.getByText('+ Kind hinzufügen',{exact:true}).click();
    assert.equal(await members.count(),3);
    await page.getByRole('button',{name:'Kind 3 entfernen'}).click();
    assert.equal(await members.count(),2);
    // Issue #20: three independent sensors, Friday followed by next Monday.
    await page.setViewportSize({width:980,height:720});
    await page.clock.setFixedTime(new Date('2026-11-27T07:15:00Z'));
    const example = await page.evaluate(async()=>{
      const family_members = ['Mia','Leo','Lina'].map(name=>({name,entity:'sensor.'+name.toLowerCase()+'_woche'}));
      const times = [['08:00','08:45'],['08:50','09:35'],['09:55','10:40'],['10:45','11:30'],['11:45','12:30']];
      const lessons = [
        ['Deutsch','Mathe','Englisch','Kunst','Sport','Mathe'],
        ['Mathe','Musik','Biologie','Deutsch','Sport','Englisch'],
        ['Sport','Deutsch','Kunst','Musik','Mathe','Biologie'],
        ['Sport','Englisch','Deutsch','Mathe','Deutsch','Kunst'],
        ['','Kunst','Mathe','Englisch','','Musik'],
      ];
      const rows = (day,col) => {
        const result = lessons.map((values,i)=>({time:(i+1)+'.',start:times[i][0],end:times[i][1],[day]:values[col]}));
        result.splice(2,0,{break:true,time:'09:35–09:55',label:'Pause'});
        return result;
      };
      const ids=family_members.map(m=>m.entity);
      window.mock = {
        states:Object.fromEntries(ids.map(id=>[id,{state:'ok',attributes:{view_service:1}}])),
        async callWS({service_data:{entity_id,dates}}) {
          const i=ids.indexOf(entity_id);
          return {response:{requested_days:dates,loaded_days:dates,weeks:{
            '2026-11-23':rows('Fr',i),'2026-11-30':rows('Mo',i+3)}}};
        }
      };
      const host=document.querySelector('#editor');
      host.style.cssText='width:900px; padding:20px; background:#10191c; --card-background-color:#1a2529; --divider-color:#36484e; --secondary-background-color:#142024;';
      await draw({title:'Familienplan',family_members,days:['Mo','Di','Mi','Do','Fr'],view_mode:'rolling',
        days_ahead:1,rolling_week_only:false,highlight_today:true,highlight_today_color:'#1488c7',
        highlight_current_text:true,highlight_current_text_color:'#51e2c4',highlight_current:true,
        highlight_current_color:'#25ab95',show_header_date:true});
      return {data:values(),lessons,dates:[...root.querySelectorAll('.thDate')].map(e=>e.textContent),
        children:[...root.querySelectorAll('.childNames th')].map(e=>e.textContent.trim()),
        overflow:root.querySelector('.card').scrollWidth>root.querySelector('.card').clientWidth};
    });
    assert.deepEqual(example.dates,['27.11.2026','30.11.2026']);
    assert.deepEqual(example.children,['Mia','Leo','Lina','Mia','Leo','Lina']);
    assert.deepEqual(example.data,example.lessons);
    assert.equal(example.overflow,false);
    if (process.env.FAMILY_SCREENSHOT) await page.locator('#editor').screenshot({path:process.env.FAMILY_SCREENSHOT});
    assert.deepEqual(errors,[]);
    console.log('Family view passed: grouped dates, gaps, times, late endings, partial data, cancellations, rolling, week paging and editor.');
  } finally { await page.close(); }
};
