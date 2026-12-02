const assert = require('node:assert/strict');

module.exports = async (browser, url) => {
  const page = await browser.newPage({viewport: {width: 440, height: 900}});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    await page.goto(url);
    await page.evaluate(async () => {
      await customElements.whenDefined('stundenplan-card');
      const cancel = {bg:'#d32f2f',bg_alpha:0.20,color:'var(--error-color, #ff5252)'};
      const change = {bg:'#f9a825',bg_alpha:0.18,color:'var(--warning-color, #ffb300)'};
      const detail = (subject, notes = [], subject_label = '') => ({subject, text:[subject,...notes].join('\n'), rooms:[],teachers:[],notes,subject_label});
      const event = detail('Veranstaltung');
      const absent = detail('Entf\u00e4llt: FSJ', [], 'Forscherwerkstatt');
      const changed = detail('KLST (ge\u00e4ndert)', ['Trommelreise']);
      window.statusBase = {type:'custom:stundenplan-card',source_type:'sensor',source_entity:'sensor.demo',
        source_attribute:'rows_table',days:['Mo'],row_background:'#123456',highlight_today:false,highlight_current_text:false};
      window.statusPreview = async patch => {
        const card = document.createElement('stundenplan-card');
        card.hass = {states:{'sensor.demo':{state:'ok',attributes:{rows_table:[
          {time:'1.',Mo:`${event.text}\n\n${absent.text}`,cell_details:{Mo:[event,absent]},cell_styles:[cancel]},
          {time:'2.',Mo:changed.text,cell_details:{Mo:[changed]},cell_styles:[change]},
          {time:'3.',Mo:`${changed.text}\n\n${absent.text}`,cell_details:{Mo:[changed,absent]},cell_styles:[cancel]},
          {time:'4.',Mo:'Mathe',cell_styles:[{bg:'#123456',bg_alpha:1,color:'#00ffff'}]},
          {time:'5.',Mo:'Entf\u00e4llt: M'},
          {time:'6.',Mo:'Deutsch\nRaumwechsel (ge\u00e4ndert)'},
        ]}}}};
        card.setConfig({...statusBase,...patch});
        document.querySelector('#editor').replaceChildren(card);
        await card.updateComplete;
        await card.updateComplete;
        return [...card.shadowRoot.querySelectorAll('tbody td:not(.time)')].map(cell => ({
          fill:cell.style.background, background:getComputedStyle(cell).backgroundColor,
          inlineColor:cell.style.color,
          colors:[...cell.querySelectorAll('.fach,.cellText')].map(el=>getComputedStyle(el).color),
          strikes:[...cell.querySelectorAll('s')].map(el=>el.textContent),
        }));
      };
    });
    const defaults = await page.evaluate(()=>statusPreview({}));
    assert.equal(defaults[0].fill,'rgba(211, 47, 47, 0.2)');
    assert.equal(defaults[1].fill,'rgba(249, 168, 37, 0.18)');
    assert.deepEqual(defaults[0].strikes,[]);
    const settings = {cancelled_background:'transparent',changed_background:'transparent',cancelled_text_color:'#ff0000',
      changed_text_color:'#ffffff',strike_cancelled_subject:true,show_subject_label:true};
    const rows = await page.evaluate(patch=>statusPreview(patch),settings);
    assert.equal(rows[0].background,'rgb(18, 52, 86)');
    assert.equal(rows[1].background,'rgb(18, 52, 86)');
    assert.equal(rows[0].inlineColor,'');
    assert.notEqual(rows[0].colors[0],'rgb(255, 0, 0)');
    assert.equal(rows[0].colors[1],'rgb(255, 0, 0)');
    assert.deepEqual(rows[0].strikes,['Forscherwerkstatt']);
    assert.deepEqual(rows[1].colors,['rgb(255, 255, 255)']);
    assert.deepEqual(rows[2].colors,['rgb(255, 255, 255)','rgb(255, 0, 0)']);
    assert.deepEqual(rows[3],defaults[3]);
    assert.deepEqual(rows[4].strikes,['M']);
    assert.deepEqual(rows[5],defaults[5]);
    const changes = await page.evaluate(()=>statusPreview({changed_background:'#006699',cancelled_background:'#880011',
      changed_text_color:'red;display:none'}));
    assert.equal(changes[0].fill,'rgb(136, 0, 17)');
    assert.equal(changes[1].fill,'rgb(0, 102, 153)');
    assert.equal(changes[2].fill,changes[0].fill);
    assert.deepEqual(changes[1].colors,defaults[1].colors);

    await page.evaluate(async () => {
      const editor=document.createElement('stundenplan-card-editor');
      editor.setConfig(statusBase);editor._open={colors:true};
      document.querySelector('#editor').replaceChildren(editor);window.statusEditor=editor;
      editor.addEventListener('config-changed',e=>window.savedStatus=e.detail.config);
      await editor.updateComplete;
    });
    await page.getByText('Ausfall & Änderungen',{exact:true}).click();
    const pane = page.locator('[data-lesson-status-colors]');
    await pane.getByRole('button',{name:'Ausfall: Hintergrund: Kein Hintergrund'}).click();
    await pane.getByRole('button',{name:'Änderung: Hintergrund: Kein Hintergrund'}).click();
    await pane.getByRole('button',{name:'Ausfall: Text: Rot',exact:true}).click();
    await pane.getByRole('button',{name:'Änderung: Text: Weiß',exact:true}).click();
    await pane.locator('.toggleRow input').check();
    const saved = await page.evaluate(()=>savedStatus);
    assert.equal(saved.cancelled_background,'transparent');
    assert.equal(saved.changed_background,'transparent');
    assert.equal(saved.cancelled_text_color,'rgba(244, 67, 54, 1)');
    assert.equal(saved.changed_text_color,'rgba(255, 255, 255, 1)');
    assert.equal(saved.strike_cancelled_subject,true);
    await page.evaluate(async()=>{statusEditor.setConfig(savedStatus);await statusEditor.updateComplete});
    assert.equal(await pane.locator('.toggleRow input').isChecked(),true);
    const cancelledBackground=pane.locator('fieldset').filter({has:page.getByText('Ausfall: Hintergrund',{exact:true})});
    await cancelledBackground.getByRole('button',{name:'Ausfall: Hintergrund: Blau',exact:true}).click();
    assert.equal(await page.evaluate(()=>savedStatus.cancelled_background),'rgba(3, 169, 244, 0.2)');
    await cancelledBackground.getByRole('button',{name:'Zurücksetzen',exact:true}).click();
    assert.equal(await page.evaluate(()=>savedStatus.cancelled_background),undefined);
    assert.equal(await page.evaluate(()=>savedStatus.changed_background),'transparent');
    assert.deepEqual(errors,[]);
    console.log('Lesson status browser: defaults, transparent fills, per-entry colors, priority, selective strike, safe input and editor persistence passed.');
  } finally { await page.close(); }
};
