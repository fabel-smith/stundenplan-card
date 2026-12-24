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
