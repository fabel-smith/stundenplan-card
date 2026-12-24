// Browser regression checks for the actual bundle; HA controls are lightweight test doubles.
// Set PLAYWRIGHT_MODULE and BROWSER_EXECUTABLE when using an external runtime.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
body { margin:0; background:#111; font:14px sans-serif; color:#eee;
--primary-text-color:#eee;--primary-color:#03a9f4;--card-background-color:#1c1c1c;
--secondary-background-color:#292929;--divider-color:#444; }
#editor { width:440px; } ha-card {display:block;}
</style></head><body><div id="editor"></div><script>
class Input extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 connectedCallback(){this.shadowRoot.innerHTML='<style>:host{display:block}label{display:block;font:12px sans-serif;background:#333;padding:8px}input{box-sizing:border-box;width:100%;min-width:0;background:transparent;color:white;border:0;font:14px sans-serif;height:30px}</style><label>'+this.getAttribute('label')+'<input></label>';this.shadowRoot.querySelector('input').value=this.value||'';}
}
class Form extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 connectedCallback(){const s=this.schema[0];const label=this.computeLabel(s);this.shadowRoot.innerHTML='<style>:host{display:block}label{display:block;font:12px sans-serif;background:#333;padding:8px}select{box-sizing:border-box;width:100%;min-width:0;background:#333;color:white;border:0;height:30px}</style><label>'+label+'<select>'+s.selector.select.options.map(x=>'<option value="'+x.value+'">'+x.label+'</option>').join('')+'</select></label>';const select=this.shadowRoot.querySelector('select');select.value=String(this.data[s.name]);select.onchange=()=>this.dispatchEvent(new CustomEvent('value-changed',{detail:{value:{...this.data,[s.name]:select.value}},bubbles:true,composed:true}));}
}
class Switch extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});}
 connectedCallback(){this.shadowRoot.innerHTML='<style>input{accent-color:#03a9f4;width:32px;height:24px}</style><input type="checkbox">';const input=this.shadowRoot.querySelector('input');input.checked=this.checked;input.onchange=()=>{this.checked=input.checked;this.dispatchEvent(new Event('change',{bubbles:true,composed:true}));};}
}
customElements.define('ha-input',Input);customElements.define('ha-form',Form);customElements.define('ha-switch',Switch);
class HaCard extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'}).innerHTML='<style>:host{background:var(--ha-card-background,var(--card-background-color,white));border-color:var(--ha-card-border-color,var(--divider-color,#e0e0e0));}</style><slot></slot>';}
}
customElements.define('ha-card',HaCard);
</script><script type="module" src="/bundle.js"></script></body></html>`;
(async()=>{
 const baselineRef=process.env.BASELINE_REF || 'v3.4.1';
 const previousBundle=execFileSync('git',['show',baselineRef+':dist/stundenplan-card.js'],{cwd:__dirname,maxBuffer:1024*1024});
 const server=http.createServer((req,res)=>{
   res.setHeader('Content-Type',req.url.endsWith('.js')?'text/javascript':'text/html');
   res.end(req.url==='/calendar-test.js'?fs.readFileSync(path.join(__dirname,'dist-calendar-test/stundenplan-card-calendar-test.js')):
     req.url==='/bundle.js'?fs.readFileSync(path.join(__dirname,'dist/stundenplan-card.js')):
     req.url==='/old.js'?previousBundle:req.url==='/old.html'?html.replace('/bundle.js','/old.js'):html);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try {
  browser=await chromium.launch({headless:true,executablePath:process.env.BROWSER_EXECUTABLE});
  const page=await browser.newPage({viewport:{width:1100,height:950}});
  const errors=[];page.on('pageerror',error=>errors.push(error.message));
  await page.goto('http://127.0.0.1:'+server.address().port);
  await page.evaluate(async()=>{
   await customElements.whenDefined('stundenplan-card-editor');
   const editor=document.createElement('stundenplan-card-editor');window.editor=editor;
   editor.setConfig({type:'custom:stundenplan-card',source_type:'manual',view_mode:'rolling',rolling_week_only:true,days_ahead:4,
    rows:[{time:'1.',start:'08:00',end:'08:45',cells:['D','E','M','Sp','D']}],rows_b:[{time:'1.',cells:['M']}],
    highlight_current_text:true,highlight_current_time_text:true});
   editor._open={general:true,rolling:true,typography:true,appearance:true,colors:true,highlights:true,sources:true,manual:true};
   editor._showCellStyles=true;
   document.querySelector('#editor').append(editor);await editor.updateComplete;
  });
  const setupConfig=await page.evaluate(()=>JSON.parse(JSON.stringify(editor._config)));
  const manualSection=page.locator('[data-section="manual"]');
  const emptyOutput=process.env.EDITOR_SCREENSHOT_DIR;
  if(emptyOutput) fs.mkdirSync(emptyOutput,{recursive:true});
  for(const width of [320,440]) for(const light of [false,true]) {
    await page.evaluate(async({width,light})=>{
      document.querySelector('#editor').style.width=width+'px';
      editor.style.setProperty('--primary-text-color',light?'#202020':'#eeeeee');
      editor.style.setProperty('--card-background-color',light?'#ffffff':'#1c1c1c');
      editor.style.setProperty('--secondary-background-color',light?'#eeeeee':'#292929');
      editor.style.setProperty('--primary-color',light?'#0072a3':'#0072a3');
      editor.style.setProperty('--divider-color',light?'#cccccc':'#444444');
      editor.setConfig({type:'custom:stundenplan-card',source_type:'manual',rows:[],days:['Mo','Di','Mi','Do','Fr']});
      editor._rowOpen={};editor._open={manual:true};await editor.updateComplete;
    },{width,light});
    assert.equal(await manualSection.locator('mwc-button').count(),0);
    assert.equal(await manualSection.locator('.rowPanel').count(),0);
    const first=manualSection.getByRole('button',{name:'Erste Stunde hinzufügen',exact:true});
    assert.equal(await first.getAttribute('type'),'button');
    assert.equal(await manualSection.getByText('Zellfarben',{exact:true}).count(),0);
    assert.equal(await manualSection.evaluate(el=>{
      const bounds=el.getBoundingClientRect();
      return [...el.querySelectorAll('.manualEmpty,.manualAdd')].every(item=>{
        const box=item.getBoundingClientRect();return box.right<=bounds.right+1 && box.left>=bounds.left;
      });
    }),true,'Empty state must fit '+width+'px');
    assert((await first.boundingBox()).height>=44);
    if(emptyOutput) await manualSection.screenshot({path:path.join(emptyOutput,`manual-empty-${width}-${light?'light':'dark'}.png`)});
    await first.focus();await page.keyboard.press('Enter');
    assert.equal(await manualSection.locator('.rowPanel[open]').count(),1);
    assert.equal(await manualSection.locator('.rowPanel[open] .lessonArea').count(),5);
    assert.equal(await manualSection.locator('.rowPanel summary').first().evaluate(el=>el.getRootNode().activeElement===el),true);
    assert.equal(await manualSection.getByText('Zellfarben',{exact:true}).count(),1);
    assert.equal(await first.count(),0);
    assert.deepEqual(await page.evaluate(()=>editor._config.rows),[{time:'1.',cells:['','','','','']}]);
    const lesson=manualSection.locator('.lessonArea').first();
    await page.evaluate(()=>editor.addEventListener('config-changed',event=>{
      window.savedManualConfig=JSON.parse(JSON.stringify(event.detail.config));
    }));
    await lesson.fill('Mathe');
    for(const [label,value] of [['Zeit / Stunde','1.'],['Start (HH:MM)','08:00'],['Ende (HH:MM)','08:45']]) {
      await manualSection.locator('ha-input').evaluateAll((inputs,{label,value})=>{
        const input=inputs.find(el=>el.getAttribute('label')===label);
        input.value=value;input.dispatchEvent(new Event('input',{bubbles:true}));
      },{label,value});
    }
    assert.equal(await page.evaluate(()=>editor._config.rows[0].cells[0]),'Mathe');
    await manualSection.getByRole('button',{name:'+ Stunde',exact:true}).click();
    assert.equal(await manualSection.locator('.rowPanel').nth(1).getAttribute('open'),'');
    await manualSection.getByRole('button',{name:'+ Pause',exact:true}).focus();await page.keyboard.press('Space');
    assert.equal(await manualSection.locator('.rowPanel').nth(2).getAttribute('open'),'');
    assert.equal(await manualSection.locator('.rowPanel').nth(2).locator('ha-input[label="Pausentext"]').count(),1);
    const pausePosition=await manualSection.locator('.rowPanel').nth(2).locator('summary').evaluate(el=>{
      const bounds=el.getBoundingClientRect();
      return {focused:el.getRootNode().activeElement===el,top:bounds.top,bottom:bounds.bottom,height:innerHeight};
    });
    assert(pausePosition.focused && pausePosition.top>=-1 && pausePosition.bottom<=pausePosition.height+1,
      'The newly appended pause heading should be visible and focused: '+JSON.stringify(pausePosition));
    await manualSection.locator('.rowPanel').nth(2).locator('ha-input[label="Pausentext"]').evaluate(input=>{
      input.value='Hofpause';input.dispatchEvent(new Event('input',{bubbles:true}));
    });
    assert.equal(await page.evaluate(()=>editor._config.rows.length),3);
    assert.equal(await page.evaluate(()=>editor._config.rows[0].cells[0]),'Mathe');
    await page.evaluate(async()=>{
      const oldEditor=editor;
      window.editor=document.createElement('stundenplan-card-editor');
      editor.setConfig(window.savedManualConfig);editor._open={manual:true};editor._rowOpen={0:true,1:true,2:true};
      oldEditor.replaceWith(editor);await editor.updateComplete;
    });
    assert.equal(await page.evaluate(()=>editor._config.rows[0].cells[0]),'Mathe');
    assert.deepEqual(await page.evaluate(()=>[editor._config.rows[0].start,editor._config.rows[0].end,editor._config.rows[2].label]),['08:00','08:45','Hofpause']);
    for(let i=0;i<3;i++) await manualSection.getByRole('button',{name:'Löschen',exact:true}).last().click();
    assert.equal(await first.count(),1,'Removing all rows must restore the empty state');
    await manualSection.getByRole('button',{name:'+ Pause',exact:true}).click();
    assert.equal(await manualSection.locator('.rowPanel[open] ha-input[label="Pausentext"]').count(),1,'Pause can also be the first entry');
  }
  await page.evaluate(async()=>{
    editor.setConfig({type:'custom:stundenplan-card',source_type:'manual',week_mode:'kw_parity',
      rows:[{time:'1.',cells:['D']}],rows_b:[]});editor._manualWeek='B';editor._rowOpen={};await editor.updateComplete;
  });
  await manualSection.getByRole('button',{name:'Erste Stunde hinzufügen',exact:true}).click();
  assert.equal(await page.evaluate(()=>editor._config.rows[0].cells[0]),'D');
  assert.equal(await page.evaluate(()=>editor._config.rows_b.length),1);
  assert.equal(await manualSection.locator('.rowPanel[open]').count(),1);
  await page.evaluate(async(config)=>{
    editor.removeAttribute('style');document.querySelector('#editor').style.width='440px';
    editor.setConfig(config);editor._manualWeek='A';editor._rowOpen={};editor._showCellStyles=true;
    editor._open={general:true,rolling:true,typography:true,appearance:true,colors:true,highlights:true,sources:true,manual:true};
    await editor.updateComplete;
  },setupConfig);
  assert.equal(await page.locator('option[value="manual"]').textContent(),'Manuell');
  console.log('Manual onboarding passed: native visible buttons, empty/first-pause states, immediate row opening, keyboard, A/B isolation, data persistence and light/dark 320/440px layouts.');
  assert.equal(await page.getByText('Auf Kalenderwoche begrenzen',{exact:true}).count(),1);
  const typographyOrder=['Titelgröße normal (px)','Titelgröße kompakt (px)','Titel-Schriftfamilie (optional)',
    'Abstand Kopfzeile / Tabelle (px)','Wochentage / Tabellenkopf (px)','Stunden & Uhrzeiten (px)',
    'Fächer (px)','Raum, Lehrer & Hinweise (px)','Mindesthöhe der Stundenzeilen (px)'];
  assert.deepEqual(await page.locator('[data-section="typography"] ha-input').evaluateAll(inputs=>inputs.map(input=>input.getAttribute('label'))),typographyOrder);
  await page.evaluate(async()=>{editor.setConfig({...editor._config,show_title:false});await editor.updateComplete;});
  assert.deepEqual(await page.locator('[data-section="typography"] ha-input').evaluateAll(inputs=>inputs.map(input=>input.getAttribute('label'))),typographyOrder.slice(3));
  await page.evaluate(async()=>{editor.setConfig({...editor._config,show_title:true});await editor.updateComplete;});
  const rollingSection=page.locator('[data-section="rolling"]');
  const generalSection=page.locator('.section').filter({has:page.locator('.sectionTitle').getByText('Allgemein',{exact:true})});
  assert.equal(await generalSection.getByText('Auf Kalenderwoche begrenzen',{exact:true}).count(),0);
  assert.equal(await generalSection.locator('option[value="rolling"]').count(),0);
  assert.equal(await generalSection.locator('ha-input[label="Zusätzliche Tage im Voraus"]').count(),0);
  await page.evaluate(()=>{window.originalRollingConfig=JSON.parse(JSON.stringify(editor._config));window.accordionChanges=0;
    editor.addEventListener('config-changed',()=>window.accordionChanges++);});
  await rollingSection.locator('.sectionHead').click();
  assert.equal(await rollingSection.locator('.sectionBody').count(),0);
  assert.equal(await generalSection.locator('.sectionBody').count(),1);
  await rollingSection.locator('.sectionHead').click();
  assert.equal(await page.evaluate(()=>window.accordionChanges),0,'Accordion toggles must not change card configuration');
  await rollingSection.locator('ha-input[label="Zusätzliche Tage im Voraus"]').evaluate(el=>{
    el.value='6';el.dispatchEvent(new Event('input',{bubbles:true}));
  });
  await rollingSection.locator('ha-form').filter({has:page.locator('option[value="fixed_time"]')}).locator('select').selectOption('fixed_time');
  await rollingSection.locator('ha-input[label="Umschaltzeit (HH:MM)"]').evaluate(el=>{
    el.value='16:00';el.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.deepEqual(await page.evaluate(()=>[editor._config.days_ahead,editor._config.rolling_switch_mode,editor._config.rolling_switch_time]),[6,'fixed_time','16:00']);
  await rollingSection.locator('ha-form').filter({has:page.locator('option[value="rolling"]')}).locator('select').selectOption('week');
  assert.equal(await page.locator('.sectionTitle').getByText('Ansicht & Rolling',{exact:true}).count(),1);
  assert.equal(await rollingSection.locator('ha-input').count(),0,'Only rolling-specific inputs are hidden in week mode');
  await rollingSection.locator('ha-form').filter({has:page.locator('option[value="rolling"]')}).locator('select').selectOption('rolling');
  assert.equal(await rollingSection.locator('ha-input[label="Umschaltzeit (HH:MM)"]').getAttribute('label'),'Umschaltzeit (HH:MM)');
  assert.deepEqual(await page.evaluate(()=>[editor._config.days_ahead,editor._config.rolling_switch_mode,editor._config.rolling_switch_time,editor._config.rolling_week_only]),[6,'fixed_time','16:00',true]);
  assert.equal(await page.evaluate(()=>document.createElement('stundenplan-card-editor')._open.rolling),false);
  await page.evaluate(async()=>{editor.setConfig(window.originalRollingConfig);await editor.updateComplete;});
  assert.deepEqual(await page.locator('.sectionTitle').allTextContents(),
    ['Allgemein','Datenquellen','Ansicht & Rolling','Manueller Stundenplan','Inhalte filtern','Fachnamen & Abweichungen','Termine und Hinweise eintragen','Ferien','Schrift & Abstände','Highlights','Farben','Hintergründe & Linien']);
  const sectionCount = await page.locator('.sectionTitle').count();
  assert.equal(await page.locator('.sectionDescription').count(),sectionCount);
  assert.equal(await page.locator('.sectionIcon path').count(),sectionCount);
  const filterHeader=page.locator('[data-section="filters"] .sectionHead');
  assert.equal(await filterHeader.getAttribute('aria-expanded'),'false');
  await filterHeader.focus();await page.keyboard.press('Enter');
  assert.equal(await filterHeader.getAttribute('aria-expanded'),'true');
  await page.getByRole('checkbox',{name:'Sp',exact:true}).check();
  assert.deepEqual(await page.evaluate(()=>editor._config.hidden_subjects),['Sp']);
  await page.getByLabel('Fächer/Angebote ergänzen',{exact:true}).fill('Ess/Spi GT');
  await page.getByRole('button',{name:'Hinzufügen',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>editor._config.hidden_subjects),['Sp','Ess/Spi GT']);
  await page.evaluate(async()=>{editor.setConfig(JSON.parse(JSON.stringify(editor._config)));await editor.updateComplete;});
  assert.equal(await page.getByRole('checkbox',{name:'Ess/Spi GT',exact:true}).isChecked(),true);
  await page.evaluate(async()=>{editor.setSourceType('entity');await editor.updateComplete;});
  assert.equal(await page.locator('[data-section="manual"]').count(),0);
  assert.equal(await page.getByRole('checkbox',{name:'Ess/Spi GT',exact:true}).isChecked(),true,'Unavailable selected subjects remain editable');
  await page.getByRole('button',{name:'Alle Einträge wieder anzeigen',exact:true}).click();
  assert.deepEqual(await page.evaluate(()=>editor._config.hidden_subjects),[]);
  await page.evaluate(async()=>{editor.setConfig(window.originalRollingConfig);await editor.updateComplete;});
  console.log('Editor sections passed: logical order, icons/descriptions, keyboard accordion, filter selection/add/reset and source-switch persistence.');
  console.log('Rolling accordion passed: independent section, no settings in General, collapsed by default, edits and values preserved across view switches.');
  await page.getByRole('button',{name:'Heute-Spalte: Rot',exact:true}).click();
  assert.equal(await page.evaluate(()=>editor._config.highlight_today_color),'rgba(244, 67, 54, 0.12)');
  await page.getByRole('slider',{name:'Heute-Spalte: Transparenz',exact:true}).fill('50');
  assert.equal(await page.evaluate(()=>editor._config.highlight_today_color),'rgba(244, 67, 54, 0.5)');
  await page.evaluate(async()=>{editor.setSourceType('entity');await editor.updateComplete;});
  assert.equal(await page.getByText('Manueller Stundenplan',{exact:true}).count(),0);
  assert.equal(await page.evaluate(()=>editor._config.rows[0].cells[0]),'D');
  assert.equal(await page.evaluate(()=>editor._config.rows_b[0].cells[0]),'M');
  const output=process.env.EDITOR_SCREENSHOT_DIR;
  if(output)fs.mkdirSync(output,{recursive:true});
  for(const width of [440,320]){
   await page.evaluate(width=>document.querySelector('#editor').style.width=width+'px',width);
   const overflow=await page.evaluate(()=>{
    const root=editor.shadowRoot;const bounds=editor.getBoundingClientRect();
    return [...root.querySelectorAll('.section,.grid2,ha-input,ha-form,.optRow,.colorPicker')]
      .filter(el=>el.getBoundingClientRect().width && el.getBoundingClientRect().right>bounds.right+1)
      .map(el=>el.className||el.tagName);
   });
   assert.deepEqual(overflow,[], 'Editor overflow at '+width+'px');
   if(output){
    await page.locator('#editor').screenshot({path:path.join(output,'editor-'+width+'.png')});
    await page.locator('.section').filter({has:page.getByText('Schrift & Abstände',{exact:true})})
      .screenshot({path:path.join(output,'typography-'+width+'.png')});
    await page.locator('.section').filter({has:page.getByText('Hintergründe & Linien',{exact:true})})
      .screenshot({path:path.join(output,'backgrounds-'+width+'.png')});
   }
  }
  await page.evaluate(async()=>{editor.setSourceType('manual');editor._rowOpen={0:true};await editor.updateComplete;});
  assert.equal(await page.getByText('Manueller Stundenplan',{exact:true}).count(),1);
  await page.locator('details.rowPanel').evaluate(el=>el.open=true);
  await page.getByRole('button',{name:'Hintergrund: Blau',exact:true}).first().click();
  assert.equal(await page.evaluate(()=>editor._config.rows[0].cell_styles[0].bg),'rgba(3, 169, 244, 0.18)');
  assert.equal(await page.evaluate(()=>editor._config.rows_b[0].cells[0]),'M');
  await page.evaluate(async()=>{editor.setSourceType('sensor');editor.setSourceEntity('sensor.example');await editor.updateComplete;});
  assert.equal(await page.evaluate(()=>editor._config.source_type),'sensor');
  assert.equal(await page.getByText('Manueller Stundenplan',{exact:true}).count(),0);
  await require('./test-dated-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-calendar-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-holiday-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-subject-colors-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-time-label-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-subject-change-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-subject-label-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-family-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-family-json-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-family-notes-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  await require('./test-lesson-status-browser.cjs')(browser,'http://127.0.0.1:'+server.address().port);
  assert.deepEqual(errors,[]);
  const oldPage=await browser.newPage();
  const newPage=await browser.newPage();
  newPage.on('pageerror',error=>errors.push(error.message));
  for(const testPage of [oldPage,newPage]) await testPage.addInitScript(()=>{
    const RealDate=Date; window.Date=class extends RealDate {
      constructor(...args){super(...(args.length?args:['2026-09-24T09:00:00']));}
      static now(){return new RealDate('2026-09-24T09:00:00').getTime();}
    };
  });
  await oldPage.goto('http://127.0.0.1:'+server.address().port+'/old.html');
  await newPage.goto('http://127.0.0.1:'+server.address().port);
  const renderSnapshot=async(testPage,config)=>testPage.evaluate(async config=>{
    await customElements.whenDefined('stundenplan-card');
    document.querySelector('#editor').replaceChildren();
    const card=document.createElement('stundenplan-card');
    card.setConfig(config);document.querySelector('#editor').append(card);await card.updateComplete;
    return [...card.shadowRoot.querySelectorAll('th,td')].map(cell=>{
      const rect=cell.getBoundingClientRect();const style=getComputedStyle(cell);
      return {text:cell.textContent.trim(),rowspan:cell.rowSpan,width:rect.width,height:rect.height,color:style.color,background:style.backgroundColor};
    });
  },config);
  const base={type:'custom:stundenplan-card',source_type:'manual',days:['Mo','Di','Mi','Do','Fr'],
    rows:[{time:'1.',start:'08:30',end:'09:15',cells:['D','E','M','Sp','D'],cell_styles:[null,null,null,{bg:'#f44336',bg_alpha:0.2}]},
      {break:true,time:'09:15-09:30',label:'Pause'},{time:'2.',start:'09:30',end:'10:15',cells:['E','D','Sp','M','E']}],
    highlight_current_text:true,highlight_current_text_color:'#ffaa00'};
  for(const view_mode of ['week','rolling']) for(const equal_column_widths of [false,true]) for(const display_mode of ['default','compact']) {
    const config={...base,view_mode,days_ahead:0,equal_column_widths,display_mode,title_font_size:24};
    assert.deepEqual(await renderSnapshot(newPage,config),await renderSnapshot(oldPage,config),'Existing card changed: '+JSON.stringify({view_mode,equal_column_widths,display_mode}));
  }
  const setupPreview=async config=>newPage.evaluate(async config=>{
    document.querySelector('#editor').replaceChildren();
    document.querySelector('hui-dialog-edit-card')?.remove();
    const dialog=document.createElement('hui-dialog-edit-card');
    const root=dialog.attachShadow({mode:'open'});document.body.append(dialog);
    const formHost=document.createElement('div');root.append(formHost);
    const formRoot=formHost.attachShadow({mode:'open'});
    const previewHost=document.createElement('div');root.append(previewHost);
    const previewRoot=previewHost.attachShadow({mode:'open'});
    const editor=document.createElement('stundenplan-card-editor');
    editor.setConfig(config);formRoot.append(editor);
    const card=document.createElement('stundenplan-card');
    card.setConfig(config);previewRoot.append(card);
    window.previewFixture={editor,card,dialog,changes:0};
    editor.addEventListener('config-changed',()=>previewFixture.changes++);
    await editor.updateComplete;await card.updateComplete;
  },config);
  const previewConfig={...base,trim_empty_rows:true,merge_double_lessons:true,
    rows:[{time:'1.',cells:['D','E','M','Sp','D']},
      {time:'2.',cells:['D','E','M','Sp','D']},
      {break:true,time:'09:15-09:30',label:'Pause'},
      {time:'3.',cells:['E','D','Sp','M','']},
      {time:'4.',cells:['','','','','']}]};
  for(const action of ['toggle_view','popup_week','none']) {
    await setupPreview({...previewConfig,tap_action:{action}});
    const preview=newPage.locator('hui-dialog-edit-card stundenplan-card');
    // Click the lower half of a merged Thursday lesson: edit row 2, not row 1.
    await preview.locator('tbody tr').nth(0).locator('td').nth(4).click({position:{x:10,y:40}});
    assert.deepEqual(await newPage.evaluate(()=>({
      open:previewFixture.editor._rowOpen,
      value:previewFixture.editor.shadowRoot.activeElement?.value,
      day:[...previewFixture.editor.shadowRoot.querySelectorAll('.rowPanel')[1].querySelectorAll('.lessonArea')]
        .indexOf(previewFixture.editor.shadowRoot.activeElement),
      mode:previewFixture.card._uiViewMode,popup:previewFixture.card._uiPopupOpen,
      changes:previewFixture.changes
    })),{open:{1:true},value:'Sp',day:3,mode:null,popup:false,changes:0});
    // Also select an empty Friday cell after a pause with the time column hidden.
    await setupPreview({...previewConfig,show_time_column:false,tap_action:{action}});
    await preview.locator('tbody tr').nth(3).locator('td').nth(4).click();
    assert.deepEqual(await newPage.evaluate(()=>({open:previewFixture.editor._rowOpen,
      value:previewFixture.editor.shadowRoot.activeElement?.value,
      mode:previewFixture.card._uiViewMode,popup:previewFixture.card._uiPopupOpen})),
      {open:{3:true},value:'',mode:null,popup:false});
    await preview.locator('tbody tr').nth(2).locator('td').click();
    assert.equal(await newPage.evaluate(()=>previewFixture.editor._rowOpen[2]),true);
  }
  await setupPreview({...base,view_mode:'rolling',days_ahead:2,week_mode:'kw_parity',week_a_is_even_kw:true,
    tap_action:{action:'toggle_view'},
    rows:[{break:true,time:'07:00-07:05',label:'Nur A'},
      {time:'1.',cells:['A-Mo','A-Di','A-Mi','A-Do','A-Fr']}],
    rows_b:[{time:'1.',cells:['B-Mo','B-Di','B-Mi','B-Do','B-Fr']}]});
  const rollingPreview=newPage.locator('hui-dialog-edit-card stundenplan-card');
  await rollingPreview.locator('tbody tr').first().locator('td').nth(1).click();
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._manualWeek),'B');
  assert.equal(await newPage.evaluate(()=>previewFixture.editor.shadowRoot.activeElement?.value),'B-Do');
  // Next Monday belongs to A, whose source index differs from the displayed row index.
  await rollingPreview.locator('tbody tr').first().locator('td').nth(3).click();
  assert.deepEqual(await newPage.evaluate(()=>({week:previewFixture.editor._manualWeek,
    open:Object.keys(previewFixture.editor._rowOpen).filter(key=>previewFixture.editor._rowOpen[key]),
    value:previewFixture.editor.shadowRoot.activeElement?.value})),
    {week:'A',open:['1'],value:'A-Mo'});
  await newPage.evaluate(()=>{
    const input=previewFixture.editor.shadowRoot.activeElement;
    input.value='Edited A-Mo';input.dispatchEvent(new Event('input',{bubbles:true}));
  });
  assert.deepEqual(await newPage.evaluate(()=>({a:previewFixture.editor._config.rows[1].cells[0],
    b:previewFixture.editor._config.rows_b[0].cells[0]})),{a:'Edited A-Mo',b:'B-Mo'});
  // A dashboard card must not control an open editor; its tap actions still work.
  for(const action of ['toggle_view','popup_week']) {
    await newPage.evaluate(async ({base,action})=>{
      const card=document.createElement('stundenplan-card');
      card.setConfig({...base,tap_action:{action}});
      document.querySelector('#editor').replaceChildren(card);window.dashboardCard=card;
      await card.updateComplete;
    },{base,action});
    await newPage.locator('#editor stundenplan-card tbody td').nth(1).click();
    assert.equal(await newPage.evaluate(action=>action==='toggle_view'
      ? dashboardCard._uiViewMode==='rolling' : dashboardCard._uiPopupOpen,action),true);
    assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.rows[1].cells[0]),'Edited A-Mo');
  }
  await newPage.locator('#editor stundenplan-card .popupCard tbody td').nth(1).click();
  assert.equal(await newPage.evaluate(()=>dashboardCard._uiPopupOpen),false);
  // Removing the editor must detach its dialog listener.
  await newPage.evaluate(()=>previewFixture.editor.remove());
  await rollingPreview.locator('tbody tr').first().locator('td').nth(1).click();
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._manualWeek),'A');
  await setupPreview({...base,tap_action:{action:'popup_week'}});
  // Ignore another config in the same dialog, rather than opening a wrong cell.
  await newPage.evaluate(async()=>{
    previewFixture.editor.setConfig({...previewFixture.editor._config,title:'Other card'});
    await previewFixture.editor.updateComplete;
  });
  await rollingPreview.locator('tbody tr').first().locator('td').nth(1).click();
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._open.manual),false);
  assert.equal(await newPage.evaluate(()=>previewFixture.card._uiPopupOpen),false);
  await setupPreview({...base,source_type:'sensor',source_entity:'sensor.test',source_entity_legacy:'sensor.test',source_attribute:'plan',tap_action:{action:'toggle_view'}});
  await newPage.evaluate(async()=>{
    previewFixture.card.hass={states:{'sensor.test':{state:'ok',attributes:{plan:[{time:'1.',cells:['Sensor lesson']}]}}}};
    await previewFixture.card.updateComplete;await previewFixture.card.updateComplete;
  });
  await rollingPreview.locator('tbody tr').first().locator('td').nth(1).click();
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._open.manual),false);
  assert.equal(await newPage.evaluate(()=>previewFixture.card._uiViewMode),null);
  // Typography: actual rendered sizes in both layouts, including merged and tall rows.
  const typographyBase={...base,equal_column_widths:true,merge_double_lessons:true,
    rows:[{time:'1.',start:'08:00',end:'08:45',cells:['Mathe\nMUL\n126','Deutsch']},
      {time:'2.',start:'08:45',end:'09:30',cells:['Mathe\nMUL\n126','Deutsch']},
      {break:true,time:'09:30-09:45',label:'Pause'},
      {time:'3.',start:'09:45',end:'10:30',cells:['Mathe\nMUL\n126\n'+Array.from({length:12},(_,i)=>'Aufgaben '+i).join('\n')]}]};
  const typographySnapshot=()=>newPage.evaluate(()=>{
    const card=document.querySelector('#editor stundenplan-card');
    const root=card.shadowRoot;
    const size=selector=>{
      const element=root.querySelector(selector);
      if(!element)throw new Error('Missing typography element '+selector+': '+root.querySelector('tbody')?.innerText);
      return getComputedStyle(element).fontSize;
    };
    return {subject:size('.fach'),plain:size('.cellText'),time:size('.timeSt'),clock:size('.timeHm'),
      header:size('th'),details:size('.lehrer'),note:size('.note'),title:size('.title'),
      rows:[...root.querySelectorAll('tbody tr')].map(row=>row.getBoundingClientRect().height),
      span:root.querySelector('td[rowspan="2"]')?.rowSpan};
  });
  for(const display_mode of ['default','compact']) {
    await renderSnapshot(newPage,{...typographyBase,display_mode,title_font_size:22,
      font_size_subject:24,font_size_time:18,font_size_header:20,font_size_details:16,row_height:72,font_size_title_compact:26});
    let sizes=await typographySnapshot();
    assert.deepEqual({subject:sizes.subject,plain:sizes.plain,time:sizes.time,clock:sizes.clock,
      header:sizes.header,details:sizes.details,note:sizes.note,title:sizes.title,span:sizes.span},
      {subject:'24px',plain:'24px',time:'18px',clock:'18px',header:'20px',details:'16px',note:'16px',
        title:display_mode==='compact'?'26px':'22px',span:2});
    assert(sizes.rows[0]>=72 && sizes.rows[1]>=72,'Minimum row height with merged cells');
    assert(sizes.rows[2]<72,'Pause should not receive lesson minimum height');
    assert(sizes.rows[3]>72,'Long content should grow beyond the minimum');
    await renderSnapshot(newPage,{...typographyBase,display_mode,tap_action:{action:'popup_week'}});
    await newPage.evaluate(()=>{
      const card=document.querySelector('#editor stundenplan-card');
      for(const [name,value] of Object.entries({'subject':23,'time':17,'header':19,'details':15,'title-compact':25}))
        card.style.setProperty('--stundenplan-font-size-'+name,value+'px');
      card.style.setProperty('--stundenplan-row-height','80px');
    });
    sizes=await typographySnapshot();
    assert.equal(sizes.subject,'23px');assert.equal(sizes.plain,'23px');assert.equal(sizes.time,'17px');
    assert.equal(sizes.header,'19px');assert.equal(sizes.details,'15px');assert(sizes.rows[0]>=80);
    if(display_mode==='compact')assert.equal(sizes.title,'25px');
    // Explicit card settings override inherited CSS; clearing restores inheritance.
    await newPage.evaluate(async()=>{
      const card=document.querySelector('#editor stundenplan-card');
      card.setConfig({...card.config,font_size_subject:30});await card.updateComplete;
    });
    assert.equal((await typographySnapshot()).subject,'30px');
    await newPage.evaluate(async()=>{
      const card=document.querySelector('#editor stundenplan-card');
      card.setConfig({...card.config,font_size_subject:''});await card.updateComplete;
    });
    assert.equal((await typographySnapshot()).subject,'23px');
    await newPage.locator('#editor stundenplan-card tbody .fach').first().click();
    assert.equal(await newPage.locator('#editor stundenplan-card .popupCard .fach').first()
      .evaluate(el=>getComputedStyle(el).fontSize),'23px');
  }
  await newPage.evaluate(()=>document.querySelector('hui-dialog-edit-card')?.remove());
  await setupPreview({...base,view_mode:'week'});
  await newPage.evaluate(async()=>{
    previewFixture.editor._open={typography:true};previewFixture.editor.requestUpdate();
    await previewFixture.editor.updateComplete;
    previewFixture.editor.addEventListener('config-changed',event=>previewFixture.card.setConfig(event.detail.config));
  });
  const subjectInput=newPage.locator('hui-dialog-edit-card stundenplan-card-editor ha-input[label="Fächer (px)"]');
  const changeSize=async value=>subjectInput.evaluate((input,value)=>{
    input.value=value;input.dispatchEvent(new Event('change',{bubbles:true,composed:true}));
  },value);
  await changeSize('28');
  assert.equal(await newPage.locator('hui-dialog-edit-card stundenplan-card .cellText').first()
    .evaluate(el=>getComputedStyle(el).fontSize),'28px');
  // Persist through editor reload and source changes.
  await newPage.evaluate(async()=>{
    const editor=previewFixture.editor;editor.setConfig(JSON.parse(JSON.stringify(editor._config)));
    editor.setSourceType('sensor');editor.setSourceType('manual');await editor.updateComplete;
  });
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.font_size_subject),28);
  await changeSize('');
  assert.equal(await newPage.evaluate(()=>Object.hasOwn(previewFixture.editor._config,'font_size_subject')),false);
  await changeSize('32');
  await newPage.getByRole('button',{name:'Größen zurücksetzen',exact:true}).click();
  assert.equal(await newPage.evaluate(()=>Object.hasOwn(previewFixture.editor._config,'font_size_subject')),false);
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.title_font_size),20);
  await newPage.evaluate(async()=>{
    const card=previewFixture.card;
    card.setConfig({...card.config,font_size_subject:'bad',font_size_time:null,font_size_header:false,
      font_size_details:-5,row_height:9999,font_size_title_compact:'24'});await card.updateComplete;
  });
  assert.deepEqual(await newPage.evaluate(()=>({
    invalid:['font_size_subject','font_size_time','font_size_header','font_size_details'].filter(key=>Object.hasOwn(previewFixture.card.config,key)),
    height:previewFixture.card.config.row_height,title:previewFixture.card.config.font_size_title_compact
  })),{invalid:[],height:240,title:24});
  assert.deepEqual(errors,[]);
  // Background layers: no stacking on rows/table, inherited CSS, explicit config and cell overrides.
  const backgroundSnapshot=()=>newPage.evaluate(()=>{
    const root=document.querySelector('#editor stundenplan-card').shadowRoot;
    const css=selector=>getComputedStyle(root.querySelector(selector));
    return {card:css('ha-card').backgroundColor,header:css('th').backgroundColor,
      row:css('tbody td').backgroundColor,pause:css('.break td').backgroundColor,
      line:css('tbody td').borderTopColor,cellLine:css('td[rowspan]').borderTopColor,
      highlight:css('td.today').boxShadow,custom:css('td.today').backgroundColor,
      tr:css('tbody tr').backgroundColor,table:css('table').backgroundColor};
  });
  for(const display_mode of ['default','compact']) {
    const cfg={...base,display_mode,view_mode:'week',tap_action:{action:'popup_week'}};
    await renderSnapshot(oldPage,cfg);await renderSnapshot(newPage,cfg);
    for(const selector of ['ha-card','th','.break td','tbody td']) {
      const background=p=>p.locator('#editor stundenplan-card').evaluate((card,selector)=>getComputedStyle(card.shadowRoot.querySelector(selector)).backgroundColor,selector);
      assert.equal(await background(newPage),await background(oldPage),'Default background changed: '+selector);
    }
    const defaults=await backgroundSnapshot();
    await newPage.evaluate(()=>{
      const host=document.querySelector('#editor stundenplan-card');
      for(const name of ['card-background','header-background','row-background','divider-color'])
        host.style.setProperty('--stundenplan-'+name,'transparent');
    });
    let bg=await backgroundSnapshot();
    for(const key of ['card','header','row','pause','line','cellLine']) assert.equal(bg[key],'rgba(0, 0, 0, 0)',key);
    assert.equal(bg.custom,defaults.custom);assert.equal(bg.highlight,defaults.highlight);
    await newPage.evaluate(async()=>{
      const card=document.querySelector('#editor stundenplan-card');
      card.setConfig({...card.config,card_background:'rgba(10, 20, 30, 0.3)',header_background:'#11223380',
        row_background:'rgba(40, 50, 60, 0.2)',divider_color:'rgba(70, 80, 90, 0.4)'});await card.updateComplete;
    });
    bg=await backgroundSnapshot();
    assert.equal(bg.card,'rgba(10, 20, 30, 0.3)');assert.equal(bg.header,'rgba(17, 34, 51, 0.5)');
    assert.equal(bg.row,'rgba(40, 50, 60, 0.2)');assert.equal(bg.pause,bg.row);
    assert.equal(bg.line,'rgba(70, 80, 90, 0.4)');assert.equal(bg.cellLine,bg.line);
    assert.equal(bg.tr,'rgba(0, 0, 0, 0)');assert.equal(bg.table,bg.tr);
    assert.equal(bg.custom,defaults.custom);assert.equal(bg.highlight,defaults.highlight);
    await newPage.locator('#editor stundenplan-card tbody td').first().click();
    assert.equal(await newPage.locator('#editor stundenplan-card .popupCard').evaluate(el=>getComputedStyle(el).backgroundColor),bg.card);
    await newPage.evaluate(async()=>{
      const card=document.querySelector('#editor stundenplan-card');
      card.setConfig({...card.config,card_background:'',header_background:null,row_background:'bad color',divider_color:'red;opacity:0'});
      await card.updateComplete;
    });
    bg=await backgroundSnapshot();assert.equal(bg.card,'rgba(0, 0, 0, 0)');assert.equal(bg.line,bg.card);
    assert.deepEqual(await newPage.evaluate(()=>['card_background','header_background','row_background','divider_color']
      .filter(key=>Object.hasOwn(document.querySelector('#editor stundenplan-card').config,key))),[]);
  }
  // Standard HA variables and light themes keep working when no explicit override is set.
  await renderSnapshot(newPage,base);
  await newPage.evaluate(()=>{
    const host=document.querySelector('#editor stundenplan-card');
    for(const key of ['--ha-card-background','--card-background-color','--secondary-background-color']) host.style.setProperty(key,'transparent');
  });
  let legacyBackground=await backgroundSnapshot();
  assert.equal(legacyBackground.card,'rgba(0, 0, 0, 0)');assert.equal(legacyBackground.header,legacyBackground.card);
  for(const testPage of [oldPage,newPage]) {
    await renderSnapshot(testPage,base);
    await testPage.evaluate(()=>{
      const host=document.querySelector('#editor stundenplan-card');
      host.style.setProperty('--card-background-color','#ffffff');
      host.style.setProperty('--secondary-background-color','#eeeeee');
    });
  }
  legacyBackground=await backgroundSnapshot();
  assert.equal(legacyBackground.card,'rgb(255, 255, 255)');assert.equal(legacyBackground.header,'rgb(238, 238, 238)');
  await renderSnapshot(newPage,{...typographyBase,merge_double_lessons:true,row_background:'rgba(1, 2, 3, 0.25)'});
  assert.equal(await newPage.locator('#editor stundenplan-card td[rowspan="2"]').first()
    .evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(1, 2, 3, 0.25)');
  // JSON/Suite sources use the same styling and retain their own cell colors/borders.
  for(const source_type of ['sensor','entity']) {
    await renderSnapshot(newPage,{...base,source_type,source_entity:'sensor.child_woche',source_entity_legacy:'sensor.child_woche',source_entity_integration:'sensor.child_woche',source_attribute:'rows_table',
      card_background:'transparent',header_background:'transparent',row_background:'rgba(1, 2, 3, 0.25)',divider_color:'transparent'});
    await newPage.evaluate(async()=>{
      const card=document.querySelector('#editor stundenplan-card');
      card.hass={states:{'sensor.child_woche':{state:'ok',attributes:{rows_table:[
        {time:'1.',cells:['Mathe'],cell_styles:[{bg:'rgba(255, 0, 0, 0.5)',border:'2px solid rgb(0, 255, 0)'}]},
        {break:true,time:'09:15-09:30',label:'Pause'}]}}}};
      await card.updateComplete;await card.updateComplete;
    });
    assert.equal(await newPage.locator('#editor stundenplan-card td[rowspan]').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(255, 0, 0, 0.5)');
    assert.equal(await newPage.locator('#editor stundenplan-card td[rowspan]').first().evaluate(el=>getComputedStyle(el).borderTopColor),'rgb(0, 255, 0)');
  }
  await setupPreview({...base,card_background:'transparent'});
  await newPage.evaluate(async()=>{
    const editor=previewFixture.editor;editor._open={appearance:true};editor.requestUpdate();await editor.updateComplete;
    editor.addEventListener('config-changed',event=>previewFixture.card.setConfig(event.detail.config));
  });
  assert.equal(await newPage.getByRole('slider',{name:'Kartenhintergrund: Transparenz',exact:true}).inputValue(),'100');
  await newPage.getByRole('button',{name:'Kartenhintergrund: Blau',exact:true}).click();
  await newPage.getByRole('slider',{name:'Kartenhintergrund: Transparenz',exact:true}).fill('65');
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.card_background),'rgba(3, 169, 244, 0.35)');
  await newPage.evaluate(async()=>{
    const editor=previewFixture.editor;editor.setConfig(JSON.parse(JSON.stringify(editor._config)));
    editor.setSourceType('entity');editor.setSourceType('sensor');editor.setSourceType('manual');await editor.updateComplete;
  });
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.card_background),'rgba(3, 169, 244, 0.35)');
  await newPage.locator('fieldset').filter({has:newPage.locator('legend').getByText('Kartenhintergrund',{exact:true})})
    .getByRole('button',{name:'Zurücksetzen',exact:true}).click();
  assert.equal(await newPage.evaluate(()=>Object.hasOwn(previewFixture.editor._config,'card_background')),false);
  const headerConfig={...base,source_type:'entity',source_entity:'sensor.demo',
    source_entity_integration:'sensor.demo',week_offset_entity:'number.demo_offset',
    week_mode:'off',title:'Demo',title_font_size:22,font_size_title_compact:18};
  const headerSnapshot=async(config,offset=0,popup=false)=>newPage.evaluate(async({config,offset,popup})=>{
    document.querySelector('hui-dialog-edit-card')?.remove();
    document.querySelector('#editor').replaceChildren();
    const card=document.createElement('stundenplan-card');card.setConfig(config);
    card.hass={states:{'sensor.demo':{state:'ok',attributes:{plan:config.rows}},
      'number.demo_offset':{state:String(offset),attributes:{}}}};
    document.querySelector('#editor').append(card);
    await card.updateComplete;await card.updateComplete;
    if(popup){card._uiPopupOpen=true;card.requestUpdate();await card.updateComplete;}
    const root=popup?card.shadowRoot.querySelector('.popupCard'):card.shadowRoot.querySelector('ha-card');
    const header=root.querySelector('.headerRow'),tableWrapper=root.querySelector('.card');
    return {buttons:root.querySelectorAll('.offsetInline .btnMini').length,header:!!header,
      gap:header?parseFloat(getComputedStyle(header).paddingBottom)+parseFloat(getComputedStyle(tableWrapper).paddingTop):null,
      top:root.querySelector('table').getBoundingClientRect().top-root.getBoundingClientRect().top,
      titleSize:root.querySelector('.title')?getComputedStyle(root.querySelector('.title')).fontSize:null,
      days:[...root.querySelectorAll('thead th:not(.time)')].map(el=>el.textContent.trim()),
      offsetEntity:card.config.week_offset_entity,
      configuredGap:card.config.header_table_gap??null};
  },{config,offset,popup});
  for(const display_mode of ['default','compact']) {
    const config={...headerConfig,display_mode};
    const normal=await headerSnapshot(config);
    assert.equal(normal.buttons,2);
    assert.equal(normal.gap,display_mode==='compact'?12:20);
    assert.equal(normal.titleSize,display_mode==='compact'?'18px':'22px');
    for(const header_table_gap of [0,4,24]) {
      const custom=await headerSnapshot({...config,header_table_gap});
      assert.equal(custom.gap,header_table_gap);
      assert.equal(custom.top-normal.top,header_table_gap-normal.gap);
    }
    const hidden=await headerSnapshot({...config,show_week_navigation:false});
    assert.equal(hidden.buttons,0);
    assert.equal(hidden.offsetEntity,'number.demo_offset');
    for(const offset of [0,1]) {
      const shown=await headerSnapshot({...config,view_mode:'rolling',days_ahead:0},offset);
      const hidden=await headerSnapshot({...config,view_mode:'rolling',days_ahead:0,show_week_navigation:false},offset);
      assert.deepEqual(hidden.days,shown.days,'Hiding navigation must not change the selected rolling week');
    }
    const noHeader={...config,show_title:false,show_week_navigation:false};
    assert.equal((await headerSnapshot(noHeader)).header,false);
    assert.equal((await headerSnapshot({...noHeader,header_table_gap:24})).top,(await headerSnapshot(noHeader)).top);
    const popup=await headerSnapshot({...config,header_table_gap:4,show_week_navigation:false},0,true);
    assert.equal(popup.buttons,0);
    assert.equal(popup.gap,4);
    assert.equal(popup.titleSize,'22px');
  }
  for(const invalid of ['',null,-1,'not-a-number',true]) {
    assert.equal((await headerSnapshot({...headerConfig,header_table_gap:invalid})).configuredGap,null);
  }
  assert.equal((await headerSnapshot({...headerConfig,header_table_gap:100})).configuredGap,64);
  await setupPreview({...headerConfig,header_table_gap:4});
  await newPage.evaluate(async()=>{
    const editor=previewFixture.editor;editor._open={general:true,typography:true};editor.requestUpdate();await editor.updateComplete;
  });
  const navigation=newPage.locator('.toggleRow').filter({has:newPage.getByText('Wochennavigation anzeigen',{exact:true})}).locator('ha-switch');
  await navigation.locator('input').uncheck();
  const gapInput=newPage.locator('ha-input[label="Abstand Kopfzeile / Tabelle (px)"]');
  await gapInput.evaluate(el=>{el.value='0';el.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.header_table_gap),0);
  await newPage.evaluate(async()=>{const editor=previewFixture.editor;editor.setConfig(JSON.parse(JSON.stringify(editor._config)));await editor.updateComplete;});
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.show_week_navigation),false);
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.header_table_gap),0);
  await gapInput.evaluate(el=>{el.value='';el.dispatchEvent(new Event('change',{bubbles:true}));});
  assert.equal(await newPage.evaluate(()=>Object.hasOwn(previewFixture.editor._config,'header_table_gap')),false);
  await gapInput.evaluate(el=>{el.value='8';el.dispatchEvent(new Event('change',{bubbles:true}));});
  await newPage.getByRole('button',{name:'Größen zurücksetzen',exact:true}).click();
  assert.equal(await newPage.evaluate(()=>Object.hasOwn(previewFixture.editor._config,'header_table_gap')),false);
  assert.equal(await newPage.evaluate(()=>previewFixture.editor._config.show_week_navigation),false);
  console.log('Header controls passed: navigation visibility preserves offsets/rolling; optional gap supports zero, reset, hidden headers and popup; title sizes remain independent.');
  const repeatedDayPage=await browser.newPage();
  repeatedDayPage.on('pageerror',error=>errors.push(error.message));
  await repeatedDayPage.addInitScript(()=>{
    const RealDate=Date;
    window.testNow='2026-09-25T09:10:00';
    window.Date=class extends RealDate {
      constructor(...args){super(...(args.length?args:[window.testNow]));}
      static now(){return new RealDate(window.testNow).getTime();}
    };
  });
  await repeatedDayPage.goto('http://127.0.0.1:'+server.address().port);
  for(const source_type of ['manual','sensor','entity']) for(const merge_double_lessons of [false,true]) {
    for(const now of ['2026-09-25T09:10:00','2026-09-25T10:05:00']) {
      const result=await repeatedDayPage.evaluate(async({source_type,merge_double_lessons,now})=>{
        await customElements.whenDefined('stundenplan-card');
        window.testNow=now;
        const rows=[
          {time:'1.',start:'09:00',end:'09:45',cells:['D','E','M','Sp','Kunst']},
          {time:'2.',start:'09:45',end:'10:30',cells:['D','E','M','Sp','Kunst']}
        ];
        const config={type:'custom:stundenplan-card',source_type,rows,
          source_entity:'sensor.demo',source_entity_integration:'sensor.demo',source_entity_legacy:'sensor.demo',
          view_mode:'rolling',days_ahead:6,rolling_week_only:false,
          days:['Mo','Di','Mi','Do','Fr'],merge_double_lessons,show_header_date:false,
          highlight_today:true,highlight_current:true,highlight_current_text:true,
          highlight_current_text_color:'#03a9f4',highlight_current_time_text:true,
          highlight_current_time_text_color:'#03a9f4'};
        document.querySelector('#editor').replaceChildren();
        const card=document.createElement('stundenplan-card');
        card.setConfig(config);
        card.hass={states:{'sensor.demo':{state:'ok',attributes:{plan:rows}}}};
        document.querySelector('#editor').append(card);
        await card.updateComplete;await card.updateComplete;
        const root=card.shadowRoot;
        const activeIndex=merge_double_lessons||now.includes('09:10')?0:1;
        const cells=[...root.querySelectorAll('tbody tr')[activeIndex].querySelectorAll('td')];
        if(cells.length!==8) throw new Error(JSON.stringify({source_type,merge_double_lessons,now,
          rows:[...root.querySelectorAll('tbody tr')].map(row=>row.textContent.trim()),cellCount:cells.length}));
        return {headers:[...root.querySelectorAll('thead th:not(.time)')].map(el=>el.textContent.trim()),
          highlightedHeaders:[...root.querySelectorAll('thead th.today')].map(el=>el.textContent.trim()),
          today:cells[1].classList.contains('today'),future:cells[6].classList.contains('today'),
          todayColor:getComputedStyle(cells[1]).color,futureColor:getComputedStyle(cells[6]).color,
          todaySpan:cells[1].rowSpan,futureSpan:cells[6].rowSpan};
      },{source_type,merge_double_lessons,now});
      assert.deepEqual(result.headers,['Fr','Mo','Di','Mi','Do','Fr','Mo']);
      assert.deepEqual(result.highlightedHeaders,['Fr']);
      assert.equal(result.today,true);
      assert.equal(result.future,false,'Future Friday must not receive the today class');
      assert.equal(result.todayColor,'rgb(3, 169, 244)');
      assert.notEqual(result.futureColor,'rgb(3, 169, 244)','Current lesson must only be highlighted on the actual date');
      assert.equal(result.todaySpan,merge_double_lessons?2:1);
      assert.equal(result.futureSpan,merge_double_lessons?2:1);
    }
  }
  for(const source_type of ['manual','sensor','entity','json']) for(const merge_double_lessons of [false,true]) {
    const result=await repeatedDayPage.evaluate(async({source_type,merge_double_lessons})=>{
      window.testNow='2026-09-25T11:50:00';
      const lesson=(time,start,end,cells)=>({time,start,end,cells});
      const rows=[
        lesson('1.','07:45','08:30',['D','D','D','D','D']),
        lesson('2.','08:35','09:20',['SU','SU','SU','SU','SU']),
        {break:true,time:'09:20-09:40',label:'Pause'},
        lesson('3.','09:40','10:25',['M','M','M','M','M']),
        lesson('4.','10:30','11:15',['M','M','M','M','M']),
        {break:true,time:'11:15-11:40',label:'Pause'},
        lesson('5.','11:40','12:25',['E','E','E','E','E']),
        lesson('6.','12:30','13:15',['Ess/Spi GT\nMensa','Ess/Spi GT','Ess/Spi GT','Ess/Spi GT','evR\nRaum 1']),
        lesson('MP','13:20','14:05',Array(5).fill('Ess/Spi GT\nMensa')),
        lesson('8.','14:10','14:55',Array(5).fill('LZ_GS\nRaum 2')),
        lesson('9.','15:00','15:45',['AG GS 1','','','',''])
      ];
      const original=JSON.stringify(rows);
      const config={type:'custom:stundenplan-card',source_type,rows,days:['Mo','Di','Mi','Do','Fr'],
        source_entity:'sensor.demo',source_entity_integration:'sensor.demo',source_entity_legacy:'sensor.demo',
        source_attribute:'plan',json_url:'/fixture',view_mode:'week',display_mode:'compact',
        merge_double_lessons,hidden_subjects:['Ess/Spi GT','LZ_GS','AG GS 1'],
        trim_empty_rows:false,rolling_switch_mode:'after_last_lesson',days_ahead:0};
      document.querySelector('#editor').replaceChildren();
      const card=document.createElement('stundenplan-card');
      if(source_type==='json') {card._jsonRows=rows;card._jsonStatus='loaded';card._jsonUrlLast=config.json_url;}
      card.setConfig(config);
      card.hass={states:{'sensor.demo':{state:'ok',attributes:{plan:rows}}}};
      document.querySelector('#editor').append(card);await card.updateComplete;await card.updateComplete;
      const weeklyText=card.shadowRoot.querySelector('tbody').textContent;
      const weeklyCount=card.shadowRoot.querySelectorAll('tbody tr').length;
      const lastCells=[...card.shadowRoot.querySelector('tbody tr:last-child').querySelectorAll('td')].map(el=>el.textContent.trim());
      const beforeThu=card.shouldAdvanceRollingDay(card.config,new Date(2026,8,24,12,24));
      const afterThu=card.shouldAdvanceRollingDay(card.config,new Date(2026,8,24,12,25));
      const beforeFri=card.shouldAdvanceRollingDay(card.config,new Date(2026,8,25,13,14));
      const afterFri=card.shouldAdvanceRollingDay(card.config,new Date(2026,8,25,13,15));
      window.testNow='2026-09-24T11:50:00';card.setConfig({...card.config,view_mode:'rolling'});await card.updateComplete;
      const thursdayCount=card.shadowRoot.querySelectorAll('tbody tr').length;
      card._uiPopupOpen=true;card.requestUpdate();await card.updateComplete;
      const popup=card.shadowRoot.querySelector('.popupCard');
      const popupCount=popup?.querySelectorAll('tbody tr').length;
      const popupText=popup?.querySelector('tbody').textContent;
      card._uiPopupOpen=false;card.setConfig({...card.config,hidden_subjects:[],view_mode:'week'});await card.updateComplete;
      const restored=card.shadowRoot.querySelectorAll('tbody tr').length;
      return {weeklyText,weeklyCount,lastCells,beforeThu,afterThu,beforeFri,afterFri,thursdayCount,popupCount,popupText,restored,
        sourceUnchanged:JSON.stringify(rows)===original};
    },{source_type,merge_double_lessons});
    assert.equal(result.weeklyCount,8);
    assert(result.weeklyText.includes('evR'));
    for(const value of ['Ess/Spi','LZ_GS','AG GS 1']) assert(!result.weeklyText.includes(value));
    assert.deepEqual(result.lastCells.slice(1,5),['','','','']);
    assert(result.lastCells[5].includes('evR'));
    assert.deepEqual([result.beforeThu,result.afterThu,result.beforeFri,result.afterFri],[false,true,false,true]);
    assert.equal(result.thursdayCount,7);
    assert.equal(result.popupCount,8);
    assert(result.popupText.includes('evR'));assert(!result.popupText.includes('Ess/Spi'));
    assert.equal(result.restored,11);
    assert.equal(result.sourceUnchanged,true);
  }
  // A/B rows must be filtered and timed for the displayed date, not the current week.
  const abFilter=await repeatedDayPage.evaluate(async()=>{
    const card=document.querySelector('stundenplan-card');window.testNow='2026-09-25T11:50:00';
    const rows=[{time:'1.',start:'08:00',end:'08:45',cells:['D','D','D','D','D']},
      {time:'2.',start:'08:50',end:'09:35',cells:Array(5).fill('Ess/Spi GT')}];
    card.setConfig({type:'custom:stundenplan-card',source_type:'manual',week_mode:'kw_parity',week_a_is_even_kw:true,
      rows,rows_b:[rows[0],{...rows[1],cells:Array(5).fill('evR')}],view_mode:'rolling',days_ahead:1,
      hidden_subjects:['Ess/Spi GT'],rolling_switch_mode:'midnight'});await card.updateComplete;
    return {text:card.shadowRoot.querySelector('tbody tr:last-child').textContent,
      fri:card.getLastLessonEnd(card.config,new Date(2026,8,25)),mon:card.getLastLessonEnd(card.config,new Date(2026,8,28))};
  });
  assert(abFilter.text.includes('evR'));
  assert.equal(abFilter.fri,'09:35');assert.equal(abFilter.mon,'08:45');
  const filterEdges=await repeatedDayPage.evaluate(async()=>{
    const card=document.querySelector('stundenplan-card');
    const rows=[{time:'1.',start:'08:00',end:'08:45',cells:Array(5).fill('D')},
      {break:true,time:'08:45-09:00',label:'Pause'},
      {time:'2.',start:'09:00',end:'09:45',cells:Array(5).fill('LZ_GS')},
      {time:'3.',start:'09:50',end:'10:35',cells:Array(5).fill('evR\nRaum\n\nEss/Spi GT\nMensa')}];
    card.setConfig({type:'custom:stundenplan-card',source_type:'manual',rows,hidden_subjects:['LZ_GS','Ess/Spi GT'],
      view_mode:'week',show_time_column:false,merge_double_lessons:true});await card.updateComplete;
    const gapCount=card.shadowRoot.querySelectorAll('tbody tr').length;
    const gapText=card.shadowRoot.querySelectorAll('tbody tr')[2].textContent.trim();
    const mixedText=card.shadowRoot.querySelector('tbody tr:last-child').textContent;
    card.setConfig({...card.config,hidden_subjects:['LZ_GS','Ess/Spi GT','D','evR']});await card.updateComplete;
    const emptyMessage=card.shadowRoot.querySelector('tbody').textContent.trim();
    const span=card.shadowRoot.querySelector('.nodataCell').colSpan;
    // Refreshing the source must apply the saved filters, but not hide unknown new names.
    const next=[{time:'1.',start:'08:00',end:'08:45',cells:['LZ_GS','Neues Fach','D','','']}];
    card.setConfig({...card.config,source_type:'sensor',source_entity:'sensor.updated',source_entity_legacy:'sensor.updated',source_attribute:'plan'});
    card.hass={states:{'sensor.updated':{state:'ok',last_updated:'new',attributes:{plan:next}}}};
    await card.updateComplete;await card.updateComplete;
    const refreshed=card.shadowRoot.querySelector('tbody').textContent;
    const editor=document.createElement('stundenplan-card-editor');editor.hass=card.hass;
    editor.setConfig(card.config);editor._open={filters:true};document.querySelector('#editor').append(editor);
    await editor.updateComplete;
    const suggestions=editor.getFilterSubjects();
    const safeText='<img src=x onerror=alert(1)>';
    editor.setValue('hidden_subjects',[...editor._config.hidden_subjects,safeText]);await editor.updateComplete;
    const noInjection=!editor.shadowRoot.querySelector('[data-section="filters"] img, [onerror]');
    return {gapCount,gapText,mixedText,emptyMessage,span,refreshed,suggestions,noInjection};
  });
  assert.equal(filterEdges.gapCount,4,'Internal gaps and pauses must remain, not collapse the timetable');
  assert.equal(filterEdges.gapText,'');
  assert(filterEdges.mixedText.includes('evR'));assert(!filterEdges.mixedText.includes('Ess/Spi'));
  assert.equal(filterEdges.emptyMessage,'Keine Einträge nach Filterung.');assert.equal(filterEdges.span,5);
  assert(filterEdges.refreshed.includes('Neues Fach'));assert(!filterEdges.refreshed.includes('LZ_GS'));
  assert(filterEdges.suggestions.includes('Neues Fach'));assert(filterEdges.suggestions.includes('Ess/Spi GT'));
  assert.equal(filterEdges.noInjection,true);
  for(const width of [320,440]) {
    await repeatedDayPage.evaluate(width=>document.querySelector('#editor').style.width=width+'px',width);
    assert.equal(await repeatedDayPage.locator('stundenplan-card-editor').evaluate(editor=>{
      const bounds=editor.getBoundingClientRect();
      return [...editor.shadowRoot.querySelectorAll('.sectionHead,.subjectChoice,.subjectAdd,input')]
        .every(el=>el.getBoundingClientRect().right<=bounds.right+1);
    }),true,'Filter controls must fit narrow editors');
  }
  console.log('Afternoon filters passed: manual, JSON sensor/URL, Suite, merged lessons, pauses, week/popup/rolling, Friday sixth lesson, A/B and safe reset.');
  await repeatedDayPage.evaluate(async()=>{
    const editor=document.createElement('stundenplan-card-editor');
    window.suiteFilterEditor=editor;
    editor.hass={states:{'sensor.suite':{state:'ok',attributes:{provider:'schulmanager',
      meta:{source_interface:'get_schedule',excluded_courses:[
        {id:'10',label:'FSJ / 3c / FSJ1 (Kurs 10)'},
        {id:'11',label:'<img src=x onerror=alert(1)> (Kurs 11)'}]},
      rows_table:[{time:'1.',Mo:'M',Di:'BSC'}]}}}};
    editor.setConfig({type:'custom:stundenplan-card',source_type:'entity',source_entity:'sensor.suite',hidden_subjects:['M']});
    editor._open={filters:true};document.querySelector('#editor').replaceChildren(editor);await editor.updateComplete;
  });
  const suiteFilterBox=repeatedDayPage.locator('[data-suite-filters]');
  assert((await suiteFilterBox.innerText()).includes('FSJ / 3c'));
  assert.equal(await suiteFilterBox.locator('input,img').count(),0,'Upstream filters must be escaped read-only text');
  const additionalFilters=repeatedDayPage.locator('.additionalCardFilters');
  assert.equal(await additionalFilters.evaluate(el=>el.open),false,'Additional filters start collapsed even with saved filters');
  assert((await additionalFilters.locator('summary').innerText()).includes('1 Fächer/Angebote zusätzlich ausgeblendet'));
  assert.deepEqual(await repeatedDayPage.evaluate(()=>suiteFilterEditor._config.hidden_subjects),['M']);
  if (process.env.SUITE_FILTER_SCREENSHOT) {
    await repeatedDayPage.locator('stundenplan-card-editor').screenshot({path:process.env.SUITE_FILTER_SCREENSHOT});
  }
  await additionalFilters.locator('summary').press('Enter');
  assert.equal(await additionalFilters.evaluate(el=>el.open),true,'Keyboard opens extra filters');
  await repeatedDayPage.getByRole('button',{name:'Kartenfilter zurücksetzen',exact:true}).click();
  assert.deepEqual(await repeatedDayPage.evaluate(()=>suiteFilterEditor._config.hidden_subjects),[]);
  assert.equal(await suiteFilterBox.locator('li').count(),2,'Reset must not clear upstream exclusions');
  assert.equal(await additionalFilters.evaluate(el=>el.open),true,'Editing does not collapse extra filters');
  for(const width of [320,440]) {
    await repeatedDayPage.evaluate(width=>document.querySelector('#editor').style.width=width+'px',width);
    assert.equal(await suiteFilterBox.evaluate(el=>el.scrollWidth<=el.clientWidth+1),true);
    assert.equal(await suiteFilterBox.evaluate(el=>{
      const children=[...el.children].map(child=>child.getBoundingClientRect());
      return children.every((bounds,index)=>index===0 || bounds.top>=children[index-1].bottom-1);
    }),true,'Suite heading, course list and explanation must stack vertically');
  }
  await repeatedDayPage.evaluate(async()=>{
    const state=suiteFilterEditor.hass.states['sensor.suite'];
    suiteFilterEditor.hass={states:{'sensor.suite':{...state,attributes:{...state.attributes,
      meta:{source_interface:'get_schedule',excluded_courses:[]}}}}};
    await suiteFilterEditor.updateComplete;
  });
  assert((await suiteFilterBox.innerText()).includes('keine Kurse ausgeblendet'));
  assert.equal(await additionalFilters.count(),1,'Suite without exclusions still has advanced card filters');
  await repeatedDayPage.evaluate(async()=>{
    const state=suiteFilterEditor.hass.states['sensor.suite'];
    suiteFilterEditor.hass={states:{'sensor.suite':{...state,attributes:{...state.attributes,
      meta:{source_interface:'get_schedule'}}}}};
    await suiteFilterEditor.updateComplete;
  });
  assert((await suiteFilterBox.innerText()).includes('noch keine Liste'));
  await repeatedDayPage.evaluate(async()=>{
    suiteFilterEditor.hass={states:{}};await suiteFilterEditor.updateComplete;
  });
  assert.equal(await suiteFilterBox.count(),0,'Removed source must not leave stale filter information');
  assert.equal(await additionalFilters.count(),0,'Other sources keep their direct card filters');
  console.log('Suite filter editor: independent reset, safe labels, live updates and narrow layout passed.');
  const weekResults=await repeatedDayPage.evaluate(async()=>{
    window.testNow='2026-10-08T09:00:00';
    const card=document.createElement('stundenplan-card');
    const cfg={type:'custom:stundenplan-card',source_type:'sensor',source_entity:'sensor.test',
      source_attribute:'rows_table',source_time_key:'time',week_offset_entity:'number.offset',
      week_mode:'kw_parity',week_a_is_even_kw:true,view_mode:'week',show_header_date:true};
    card.setConfig(cfg);document.querySelector('#editor').replaceChildren(card);
    const values=[];
    for(const offset of [0,1,-1,2]) {
      const text='Plan '+offset;
      card.hass={states:{'number.offset':{state:String(offset),attributes:{}},
        'sensor.test':{state:'ok',attributes:{rows_table:[{time:'1.',Mo:text,Di:text,Mi:text,Do:text,Fr:text}]}}}};
      await card.updateComplete;
      await card.updateComplete;
      values.push({badge:card.shadowRoot.querySelector('.weekBadgeInline').textContent.trim(),
        text:card.shadowRoot.querySelector('tbody').textContent.includes(text)});
    }
    card.setConfig({...cfg,week_offset_attribute:'offset',show_week_navigation:false});
    card.hass={states:{...card.hass.states,'number.offset':{state:'ignored',attributes:{offset:1}}}};
    await card.updateComplete;
    values.push({badge:card.shadowRoot.querySelector('.weekBadgeInline').textContent.trim()});
    card.setConfig({...cfg,week_mode:'week_map',week_map_entity:'sensor.map'});
    card.hass={states:{...card.hass.states,'number.offset':{state:'1',attributes:{}},
      'sensor.map':{state:JSON.stringify({'2026':{'42':'B'}}),attributes:{}}}};
    await card.updateComplete;
    values.push({badge:card.shadowRoot.querySelector('.weekBadgeInline').textContent.trim()});
    // Missing offset falls back to the current week, without changing the source data.
    card.setConfig(cfg);card.hass={states:{'sensor.test':card.hass.states['sensor.test']}};
    await card.updateComplete;
    values.push({badge:card.shadowRoot.querySelector('.weekBadgeInline').textContent.trim()});
    return values;
  });
  assert.deepEqual(weekResults,[{badge:'Woche B',text:true},{badge:'Woche A',text:true},
    {badge:'Woche A',text:true},{badge:'Woche B',text:true},{badge:'Woche A'},
    {badge:'Woche B'},{badge:'Woche B'}]);
  const roomResults=await repeatedDayPage.evaluate(async()=>{
    const card=document.createElement('stundenplan-card');
    document.querySelector('#editor').replaceChildren(card);
    const values=[];
    for(const cell of ['Mathe\nU04\nMue','Mathe\nIT 4\nMue\nDeutsch\nKuWe 25\nSchmidt',
      'Mathe\n134\nMUE\nDeutsch\n131\nABC','Mathe\nU04\nMue\n\nDeutsch\nSH2/B\nMueller',
      'Mathe\nU04\nMue\nVertretung']) {
      card.setConfig({type:'custom:stundenplan-card',source_type:'manual',days:['Mo'],
        rows:[{time:'1.',cells:[cell]}]});
      await card.updateComplete;
      const root=card.shadowRoot;
      values.push({subjects:[...root.querySelectorAll('.fach')].map(el=>el.textContent.trim()),
        rooms:[...root.querySelectorAll('.raum')].map(el=>el.textContent.trim()),
        teachers:[...root.querySelectorAll('.lehrer')].map(el=>el.textContent.trim()),
        notes:[...root.querySelectorAll('.note .txt')].map(el=>el.textContent.trim())});
    }
    return values;
  });
  assert.deepEqual(roomResults,[
    {subjects:['Mathe'],rooms:['U04'],teachers:['Mue'],notes:[]},
    {subjects:['Mathe','Deutsch'],rooms:['IT 4','KuWe 25'],teachers:['Mue','Schmidt'],notes:[]},
    {subjects:['Mathe','Deutsch'],rooms:['134','131'],teachers:['MUE','ABC'],notes:[]},
    {subjects:['Mathe','Deutsch'],rooms:['U04','SH2/B'],teachers:['Mue','Mueller'],notes:[]},
    {subjects:['Mathe'],rooms:['U04'],teachers:['Mue'],notes:['Vertretung']},
  ]);
  console.log('Issue #13 and PR #14 passed: live offset updates, attribute offsets, hidden pager, map and missing offset; room/teacher parsing and parallel lesson blocks.');
  await repeatedDayPage.close();
  assert.deepEqual(errors,[]);
  console.log('Repeated rolling weekdays passed: only the actual Friday is highlighted, for manual/JSON/Suite and both halves of merged lessons.');
  console.log('Backgrounds passed: defaults, transparency, CSS inheritance, config precedence, cell styles, popup, JSON/Suite and editor reset/persistence.');
  console.log('Preview clicks passed: tap actions, merged rows, empty cells, pauses, A/B rolling, source edits and dashboard isolation.');
  console.log('Browser checks passed: color/opacity persistence, source switching, retained A/B data, editor widths 320/440px.');
  console.log('Typography passed: normal/compact sizes, CSS inheritance, row growth, merged cells, popup and editor persistence/reset.');
  console.log('Existing card rendering matches '+baselineRef+' in eight weekly/rolling/column-layout/density combinations.');
 } finally { if(browser)await browser.close();await new Promise(resolve=>server.close(resolve)); }
})().catch(error=>{console.error(error);process.exitCode=1;});
