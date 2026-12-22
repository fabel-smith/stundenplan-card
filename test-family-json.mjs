import test from 'node:test';
import assert from 'node:assert/strict';
import {jsonFields, jsonFamilyView} from './src/family-json.js';
import {familyMembers, jsonFamilyViews, familyGrid} from './src/family-view.js';

const member = {name:'Anna', entity:'sensor.a'};
const today = new Date(2026, 11, 22, 12);
const row = {Stunde:'1. 07:45:00 - 08:30:00', Mo:'Ku', Di:'Mu'};
const state = 'KW 52 (2026-12-21)';
const read = (attributes, value = state, overrides = {}) => jsonFamilyView({
  states:{'sensor.a':{state:value,attributes}}
}, {}, {...member,...overrides}, today);

test('JSON family inherits each field separately, including empty overrides', () => {
  const shared = {attribute:'weekly', time_key:'slot'};
  assert.deepEqual(jsonFields(), {attribute:'plan',time_key:'Stunde'});
  assert.deepEqual(jsonFields(shared,{attribute:'  ', time_key:' lesson '}),{attribute:'weekly',time_key:'lesson'});
  assert.deepEqual(jsonFields(shared,{attribute:'other'}),{attribute:'other',time_key:'slot'});
  const members = familyMembers([{...member,time_key:'',attribute:'other'}]);
  assert.deepEqual(members,[{...member,time_key:'',attribute:'other'},{entity:'',name:''}]);
});

test('Schulmanager state, encoded envelopes, partial coverage and undated fallback', () => {
  const direct = read({plan:[row]});
  assert.equal(direct.data.weeks['2026-12-21'][0].time,row.Stunde);
  assert.equal(direct.data.loaded_days[0],'2026-12-21');
  assert.ok(!direct.data.loaded_days.includes('2026-12-28'));
  assert.deepEqual(read({plan:JSON.stringify({rows:[row]})}),direct);
  const alt = read({rows_table:[{time:'1.', Mo:'D'}],meta:{week_start:'20261221', loaded_days:['2026-12-21']}},'ok',
    {attribute:'rows_table',time_key:'time'});
  assert.deepEqual(alt.data.loaded_days,['2026-12-21']);
  const undated = read({plan:[row]},'ok');
  assert.match(undated.warning,/aktuelle Woche/);
  assert.deepEqual(undated.data,direct.data);
  assert.deepEqual(read({plan:[row]},'KW 1 (2026-12-28)').data.loaded_days.at(-1),'2027-01-03');
});

test('bad fields or week metadata never fall through to a different source', () => {
  for (const bad of [read({plan:'invalid'}),read({plan:[null]}),read({plan:[{time:1}]}),
    read({plan:[row]},state,{attribute:'missing'}),read({plan:[row]},'unavailable'),
    read({plan:[row]},'KW 52 (2026-12-32)'),read({plan:[row],loaded_days:['2026-12-28']}),
    read({plan:[row],no_plan:true}),read({plan:[row],week_start:'2026-02-31'})]) {
    assert.ok(bad.error);
    assert.equal(bad.data,undefined);
  }
});

test('duplicate settings cannot replace first plan; broken child stays isolated', () => {
  const members = [member,{...member,name:'Duplicate',time_key:'wrong'},{name:'Ben',entity:'sensor.b'}];
  const views = jsonFamilyViews({states:{'sensor.a':{state,attributes:{plan:[row]}}}}, {family_members:members});
  const grid = familyGrid(members,[today],views,rows=>rows.map(r=>({...r,cells:[r.Mo,r.Di]})));
  assert.equal(grid.rows[0].cells[0],'Mu');
  assert.deepEqual(grid.columns.map(c=>c.loaded),[true,false,false]);
  assert.match(grid.warnings.join(' '),/Duplicate: .*doppelt/);
  assert.match(grid.warnings.join(' '),/Ben: JSON-Sensor/);
});
