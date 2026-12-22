import { dateKey, validDate } from './dated-entries.js';
import { weekKey } from './timetable-view.js';

const field = value => typeof value === 'string' ? value.trim() : '';

export function jsonFields(shared, member) {
  return {
    attribute: field(member?.attribute) || field(shared?.attribute) || 'plan',
    time_key: field(member?.time_key) || field(shared?.time_key) || 'Stunde',
  };
}

function decode(value) {
  if (typeof value !== 'string') return value;
  try { return JSON.parse(value); } catch { return null; }
}

function isoDate(value) {
  const iso = String(value).trim().replace(/^(\d{4})(\d\d)(\d\d)$/, '$1-$2-$3');
  return validDate(iso) ? iso : null;
}

// Each weekly sensor represents one week only. Never copy a Friday's plan
// into the next Monday column, even when both weekdays occur in its table.
function coverage(state, attrs, payload, today) {
  const meta = payload?.meta ?? attrs.meta_ha ?? attrs.meta ?? decode(attrs.meta_json) ?? {};
  if (meta.no_plan === true || attrs.no_plan === true) return {error:'Kein Wochenplan verfügbar.'};
  const rawDays = meta.loaded_days ?? payload?.loaded_days ?? attrs.loaded_days ?? meta.days ?? payload?.days ?? attrs.days;
  const days = Array.isArray(rawDays) ? rawDays.map(isoDate) : null;
  if (rawDays != null && (!days || days.includes(null))) return {error:'Ungültige Datumsangaben im Wochenplan.'};
  // Schulmanager Online exposes the Monday in the state, e.g. "KW 52 (2026-12-21)".
  const stateDate = String(state).trim().match(/^(?:KW\s*\d{1,2}\s*\((\d{4}-\d\d-\d\d)\)|(\d{4}-\d\d-\d\d))$/i);
  const start = meta.week_start ?? payload?.week_start ?? attrs.week_start ?? stateDate?.[1] ?? stateDate?.[2];
  const anchor = start != null ? isoDate(start) : days?.[0];
  if ((start != null && !anchor) || (!anchor && /^KW\s*\d/i.test(state)))
    return {error:'Wochenbeginn nicht eindeutig.'};
  const week = anchor ? weekKey(new Date(anchor + 'T12:00:00')) : weekKey(today);
  if (days?.some(day => weekKey(new Date(day + 'T12:00:00')) !== week))
    return {error:'Die Datumsangaben gehören nicht zur selben Woche.'};
  const loaded = days ?? Array.from({length:7}, (_, i) => {
    const date = new Date(week + 'T12:00:00');
    date.setDate(date.getDate() + i);
    return dateKey(date);
  });
  return {week, loaded, warning:anchor ? '' : 'Ohne Wochenangabe nur für die aktuelle Woche angezeigt.'};
}

export function jsonFamilyView(hass, config, member, today = new Date()) {
  const state = hass?.states?.[member.entity];
  if (!member.entity.startsWith('sensor.') || !state || ['unknown','unavailable'].includes(state.state) || hass?.connected === false)
    return {error:'JSON-Sensor nicht verfügbar.'};
  const attrs = state.attributes ?? {};
  const {attribute, time_key} = jsonFields(config.family_json, member);
  const payload = decode(attrs[attribute]);
  const rows = Array.isArray(payload) ? payload : payload?.plan ?? payload?.rows ?? payload?.rows_table;
  if (!Array.isArray(rows)) return {error:`Kein gültiger Plan im Attribut „${attribute}“.`};
  const {week,loaded,error,warning} = coverage(state.state, attrs, payload, today);
  if (error) return {error};
  const table = [];
  for (const row of rows) {
    if (!row || typeof row !== 'object' || Array.isArray(row))
      return {error:'Ungültige Zeile im Wochenplan.'};
    const time = row?.[time_key] ?? (row?.break === true ? row.time : null);
    if (!['string','number'].includes(typeof time) || !String(time).trim())
      return {error:`Zeitfeld „${time_key}“ fehlt oder ist leer.`};
    table.push({...row,time:String(time).trim()});
  }
  return {data:{weeks:{[week]:table}, loaded_days:loaded}, warning};
}
