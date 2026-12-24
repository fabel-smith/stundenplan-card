import { collectEntries, dateKey, isPeriodNote, periodKey, validateEntry } from './dated-entries.js';

// Keep assignments stable when siblings are renamed, reordered or removed.
export function familyTargets(members) {
  const targets = new Map();
  members.forEach(({name, entity}, index) => {
    if (entity.startsWith('sensor.') && !targets.has(entity))
      targets.set(entity, name.trim() || 'Kind ' + (index + 1));
  });
  targets.set('all', 'Alle Kinder');
  return targets;
}

export function familyNoteError(entry, targets) {
  if (!targets.has(entry?.target)) return 'Bitte ein Kind oder „Alle Kinder“ auswählen.';
  if (!isPeriodNote(entry)) return 'Familientermine benötigen Datum und Stunde.';
  return validateEntry(entry);
}

export function collectFamilyNotes(config) {
  const entries = [], warnings = [];
  const targets = familyTargets(config.family_members);
  let invalid = 0;
  (config.family_notes ?? []).forEach((raw, index) => {
    if (raw?.enabled === false) return;
    if (familyNoteError(raw, targets)) { invalid++; return; }
    const [note] = collectEntries({dated_entries:[raw]}).entries;
    entries.push({...note, target:raw.target, index});
  });
  if (invalid) warnings.push('Nicht alle Familientermine sind gültig. Bitte Zuordnung, Datum und Stunde prüfen.');
  return { entries, warnings };
}

export function familyCellNotes(row, column, date, entries) {
  const entity = row?.family_entities?.[column];
  if (!entity) return [];
  const stamp = dateKey(date), period = periodKey(row.time);
  return entries.filter(entry => (entry.target === entity || entry.target === 'all') &&
    entry.dates.includes(stamp) && entry.periods.includes(period))
    .map(({text, color, background, index}) => ({text, color, background, index}));
}

// Only span a whole date group when every child has this exact time slot.
// Matching labels on individual appointments never make them shared.
export function sharedFamilyRows(rows, dates, span, entries) {
  const shared = new Map();
  if (span < 2 || !entries.some(entry => entry.target === 'all')) return shared;
  for (const [day, date] of dates.entries()) {
    const stamp = dateKey(date), first = day * span;
    const onDay = entries.filter(entry => entry.dates.includes(stamp));
    if (!onDay.some(entry => entry.target === 'all')) continue;
    rows.forEach((row, index) => {
      if (!row.family_entities) return;
      const period = periodKey(row.time);
      const atTime = onDay.filter(entry => entry.periods.includes(period));
      if (!atTime.length || atTime.some(entry => entry.target !== 'all')) return;
      for (let col = first; col < first + span; col++) {
        if (!row.family_entities[col]) return;
      }
      if (!shared.has(index)) shared.set(index, new Map());
      shared.get(index).set(first, atTime);
    });
  }
  return shared;
}
