const assert = require('node:assert/strict');

module.exports = async (browser, url) => {
  const page = await browser.newPage({viewport:{width:950,height:900}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await page.addInitScript(()=>{
      const RealDate=Date;
      window.Date=class extends RealDate {
        constructor(...args){super(...(args.length?args:['2026-11-23T09:00:00']));}
        static now(){return new RealDate('2026-11-23T09:00:00').getTime();}
      };
    });
    await page.goto(url);
    await page.evaluate(async () => {
      await customElements.whenDefined('stundenplan-card');
      window.labelDetail = {text:'Sp\nHalle\nAB',subject:'Sp',subject_label:'WU Klettern',rooms:['Halle'],teachers:['AB'],notes:[]};
      window.labelRow = {time:'1.',start:'08:00',end:'08:45',Mo:labelDetail.text,cell_details:{Mo:[labelDetail]}};
      window.labelConfig = {type:'custom:stundenplan-card',source_type:'sensor',source_entity:'sensor.demo',
        source_attribute:'rows_table',days:['Mo'],view_mode:'week',highlight_today:false,highlight_current:false};
      window.showLabel = async (patch={}, rows=[labelRow]) => {
        const card=document.createElement('stundenplan-card');
        card.hass={states:{'sensor.demo':{state:'ok',attributes:{rows_table:rows,meta:{days:['20261123'],week_start:'20261123'}}}}};
        card.setConfig({...labelConfig,...patch});
        document.querySelector('#editor').replaceChildren(card);
        await card.updateComplete;await card.updateComplete;
        window.labelCard=card;
        return [...card.shadowRoot.querySelectorAll('.fach')].map(e=>e.textContent.trim());
      };
    });
    assert.deepEqual(await page.evaluate(()=>showLabel()),['Sp']);
    assert.deepEqual(await page.evaluate(()=>showLabel({show_subject_label:true})),['WU Klettern']);
    assert.deepEqual(await page.evaluate(()=>showLabel({show_subject_label:true,subject_aliases:[{subject:'Sp',name:'Sport'}]})),['Sport']);
    for (const display_mode of ['default','compact']) {
      for (const width of [320,440]) {
        const r=await page.evaluate(async ({display_mode,width})=>{
          document.querySelector('#editor').style.width=width+'px';
          await showLabel({show_subject_label:true,display_mode,subject_colors:[{subject:'Sp',background:'#123456'}]});
          const cell=labelCard.shadowRoot.querySelector('td:not(.time)');
          return {color:cell.style.background,rooms:labelCard.shadowRoot.querySelector('.raum').textContent,
            teachers:labelCard.shadowRoot.querySelector('.lehrer').textContent,overflow:cell.scrollWidth>cell.clientWidth+1};
        },{display_mode,width});
        assert.match(r.color,/18, 52, 86|123456/);assert.equal(r.rooms,'Halle');assert.equal(r.teachers,'AB');assert.equal(r.overflow,false);
      }
    }
    assert.deepEqual(await page.evaluate(()=>showLabel({show_subject_label:true,hidden_subjects:['Sp']})),[]);
    const original=await page.evaluate(async()=>{
      const current={...labelDetail,text:'E (geändert)\nHalle\nAB',subject:'E (geändert)',subject_label:'English club',original:labelDetail};
      return showLabel({show_subject_label:true},[{...labelRow,Mo:current.text,cell_details:{Mo:[current]},subject_changes:{Mo:[{current:current.text,original:labelDetail.text}]}}]);
    });
    assert.deepEqual(original,['WU Klettern','English club (geändert)']);
    assert.deepEqual(await page.evaluate(()=>showLabel({show_subject_label:true,dated_entries:[{date:'2026-11-23',subject:'Sp',action:'replace',text:'Schwimmen'}]})),['Schwimmen']);
    const safe=await page.evaluate(async()=>{
      const malicious={...labelDetail,subject_label:'<img src=x onerror=alert(1)>'};
      const subjects=await showLabel({show_subject_label:true},[{...labelRow,cell_details:{Mo:[malicious]}}]);
      return {subjects,images:labelCard.shadowRoot.querySelectorAll('.fach img').length};
    });
    assert.deepEqual(safe,{subjects:['<img src=x onerror=alert(1)>'],images:0});
    for (const same of [true,false]) {
      const span=await page.evaluate(async same=>{
        const second={...labelDetail,subject_label:same?labelDetail.subject_label:'WU Turnen'};
        await showLabel({show_subject_label:true,merge_double_lessons:true},[labelRow,{...labelRow,time:'2.',start:'08:50',end:'09:35',cell_details:{Mo:[second]}}]);
        return labelCard.shadowRoot.querySelector('td:not(.time)').rowSpan;
      },same);
      assert.equal(span,same?2:1);
    }
    await page.evaluate(async()=>{
      const editor=document.createElement('stundenplan-card-editor');
      editor.setConfig(labelConfig);editor._open={replacements:true};
      document.querySelector('#editor').replaceChildren(editor);window.labelEditor=editor;
      await editor.updateComplete;
      editor.addEventListener('config-changed',e=>window.savedLabelConfig=e.detail.config);
    });
    const toggle=page.locator('.toggleRow').filter({hasText:'Kursbezeichnung anzeigen'}).locator('input');
    assert.equal(await toggle.isChecked(),false);
    await toggle.check();
    assert.equal(await page.evaluate(()=>savedLabelConfig.show_subject_label),true);
    await page.evaluate(async()=>{labelEditor.setConfig(savedLabelConfig);await labelEditor.updateComplete});
    assert.equal(await toggle.isChecked(),true);
    await toggle.uncheck();
    assert.equal(await page.evaluate(()=>savedLabelConfig.show_subject_label),false);
    await page.evaluate(async()=>{labelEditor.setConfig({type:'custom:stundenplan-card',source_type:'manual'});await labelEditor.updateComplete});
    assert.equal(await toggle.count(),0);
    assert.deepEqual(errors,[]);
    console.log('Course labels browser: default, toggle persistence, mobile layout, aliases, filters/colors, originals, replacement, escaping and merge boundaries passed.');
  } finally {await page.close();}
};
