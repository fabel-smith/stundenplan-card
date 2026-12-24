import { dateKey, periodKey } from './dated-entries.js';
import { weekKey, TimetableView } from './timetable-view.js';
import { parseTimeRange, timeLabelParts } from './time-label.js';
import { jsonFamilyView } from './family-json.js';

export const isFamilySource = type => type === 'family' || type === 'family_json';

export function familyMembers(value) {
  const items = Array.isArray(value) ? [...value] : [];
  while (items.length < 2) items.push({});
  return items.map(item => ({
    name: typeof item?.name === 'string' ? item.name : '',
    entity: typeof item?.entity === 'string' ? item.entity.trim() : '',
    ...(typeof item?.attribute === 'string' ? {attribute:item.attribute} : {}),
    ...(typeof item?.time_key === 'string' ? {time_key:item.time_key} : {}),
  }));
}

// Keep requests independent: changing one child's sensor must not replace another's data.
export class FamilyView {
  views = new Map();
  constructor(changed) {
    this.changed = changed;
  }
  reset() {
    for (const view of this.views.values()) view.reset();
    this.views.clear();
  }
  update(hass, members, dates) {
    const active = new Set(members.map(m => m.entity).filter(id =>
      /^sensor\./.test(id) && hass?.states?.[id]?.attributes?.view_service === 1));
    for (const [id, view] of this.views) {
      if (active.has(id)) continue;
      view.reset();
      this.views.delete(id);
      this.changed();
    }
    for (const id of active) {
      if (!this.views.has(id)) this.views.set(id, new TimetableView(this.changed));
      void this.views.get(id).update(hass, id, dates);
    }
  }
}

const clock = value => String(value ?? '').trim()
  .replace(/^(\d{1,2}:\d\d):\d\d$/, '$1').replace(/^(\d):/, '0$1:');

export function jsonFamilyViews(hass, config) {
  const views = new Map();
  for (const member of config.family_members) {
    if (!views.has(member.entity)) views.set(member.entity, jsonFamilyView(hass, config, member));
  }
  return views;
}

// Project dated weeks onto day-major columns. Never zip the row arrays:
// a missing lesson, extra break or shorter day must not shift another child's lesson.
export function familyGrid(members, dates, views, buildRows) {
  const rows = new Map(), periods = new Map(), warnings = new Set();
  const columns = [];
  const seen = new Set();
  const children = members.map(({entity, name}, index) => {
    const label = name.trim() || 'Kind ' + (index + 1);
    const view = views?.get(entity);
    const duplicate = seen.has(entity);
    seen.add(entity);
    const message = !entity ? 'Wochensensor auswählen.' : duplicate ? 'Wochensensor doppelt ausgewählt.'
      : !view ? 'Kein verfügbarer Suite-Wochensensor.' : view.error ||
        (!view.data ? (view.pending ? 'Plan wird geladen.' : 'Keine Daten verfügbar.') : '');
    if (message) warnings.add(label + ': ' + message);
    else if (view.warning) warnings.add(label + ': ' + view.warning);
    return { entity, label, data: message ? null : view.data, weeks: new Map() };
  });
  for (const date of dates) {
    const stamp = dateKey(date);
    const day = stamp ? date.getDay() || 7 : 0;
    const key = day ? weekKey(date) : '';
    const weekday = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][day - 1];
    for (const child of children) {
      const {label, data, weeks} = child;
      const loaded = !!(stamp && data?.loaded_days.includes(stamp) && Array.isArray(data.weeks[key]));
      const col = columns.length;
      columns.push({label, date, loaded});
      if (!loaded) {
        if (data) warnings.add(label + ': Für einzelne Tage fehlt der Plan.');
        continue;
      }
      if (!weeks.has(key)) weeks.set(key, buildRows(data.weeks[key]) ?? []);
      for (const row of weeks.get(key)) {
        const index = day - 1;
        const timing = row.cell_times?.[index];
        const time = timing?.time || row.time;
        const range = parseTimeRange(time);
        const start = clock(timing?.start || range.start || row.start);
        const end = clock(timing?.end || range.end || row.end);
        const period = row.break ? 'break' : periodKey(timeLabelParts(time).label);
        const interval = start + '-' + end;
        const rowId = JSON.stringify([period, interval]);
        const text = row.cells?.[index] ?? '';
        if (text && !row.break && /^\d+$/.test(period)) {
          if (periods.has(period) && periods.get(period) !== interval)
            warnings.add('Abweichende Stundenzeiten werden in getrennten Zeilen angezeigt.');
          periods.set(period, interval);
        }
        if (!rows.has(rowId)) rows.set(rowId, row.break
          ? {break:true, time, start, end, label:row.label}
          : {time, start, end, cells:[], cell_styles:[], cell_details:{}, subject_changes:{}, family_entities:[]});
        if (row.break) continue;
        const target = rows.get(rowId);
        // A matching period number alone does not mean this child has this time slot.
        target.family_entities[col] = child.entity;
        if (!text) continue;
        target.cells[col] = [target.cells[col], text].filter(Boolean).join('\n\n');
        target.cell_styles[col] = row.cell_styles?.[index] ?? target.cell_styles[col];
        for (const field of ['cell_details', 'subject_changes']) {
          const items = row[field]?.[weekday];
          if (items) target[field][col] = [...(target[field][col] ?? []), ...items];
        }
      }
    }
  }
  const sorted = [...rows.values()].sort((a, b) => a.start.localeCompare(b.start) ||
    a.time.localeCompare(b.time, 'de', {numeric:true}));
  return { rows:sorted, columns, warnings:[...warnings] };
}
