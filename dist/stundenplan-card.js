var zi = Object.defineProperty;
var Fi = (t, e, n) => e in t ? zi(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var $n = (t, e, n) => Fi(t, typeof e != "symbol" ? e + "" : e, n);
/*!
MIT License

Copyright (c) 2026 Fabian Schmidt (fabel-smith)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Lit (reactive-element, lit-html and lit-element)

BSD 3-Clause License

Copyright (c) 2017 Google LLC. All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this
   list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice,
   this list of conditions and the following disclaimer in the documentation
   and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its
   contributors may be used to endorse or promote products derived from
   this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
*/
function A(t) {
  return !(t instanceof Date) || !Number.isFinite(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function se(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [e, n, i] = t.split("-").map(Number);
  return e >= 1900 && A(new Date(e, n - 1, i, 12)) === t;
}
function kn(t) {
  if (typeof t == "string")
    try {
      t = JSON.parse(t);
    } catch {
      return null;
    }
  return Array.isArray(t) ? t : null;
}
const qt = (t) => String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de"), Rt = (t) => typeof t == "string" && t.trim() && !/[\r\n]/.test(t), xn = (t) => typeof t == "string" && !/[;{}]/.test(t) ? t.trim() : "", fe = (t) => Array.isArray(t) ? t : typeof t == "string" ? t.split(/[,;\n]/).map((e) => e.trim()).filter(Boolean) : [], X = (t) => {
  const e = qt(t), n = e.match(/^(\d+)\.\s*\d{1,2}:\d{2}(?::\d{2})?\s*[-\u2013\u2014]\s*\d{1,2}:\d{2}(?::\d{2})?$/);
  return n ? n[1] : e.replace(/\.$/, "");
}, _e = (t) => (t?.action ?? "note") === "note" && t?.match === "period";
function Zn(t, e = A(/* @__PURE__ */ new Date())) {
  const n = [...new Set(fe(t?.dates ?? t?.date).filter(se))].sort(), i = (o) => o.split("-").reverse().join("."), s = n.find((o) => o >= e), r = fe(t?.periods).map(X), a = n.length ? n.length === 1 ? i(n[0]) : `${n.length} Termine · ${s ? `nächster: ${i(s)} · ` : ""}letzter: ${i(n.at(-1))}` : "Datum noch auswählen";
  return {
    title: typeof t?.text == "string" && t.text.trim() || "Neuer Termin",
    detail: `${a}${r.length ? ` · ${r.join(", ")}${r.length === 1 ? ". Stunde" : ". Stunden"}` : ""}${t?.enabled === !1 ? " · inaktiv" : ""}`
  };
}
function Ri(t, e, n = A(/* @__PURE__ */ new Date())) {
  const i = /* @__PURE__ */ new Map();
  for (const s of t.filter(_e)) for (const r of s.dates) {
    if (r < n) continue;
    const a = s.periods.filter((l) => !e.has(`${r}/${l}`));
    if (!a.length) continue;
    const o = { date: r, periods: a, text: s.text, color: s.color, background: s.background };
    i.set(JSON.stringify(o), o);
  }
  return [...i.values()].sort((s, r) => s.date.localeCompare(r.date) || s.periods[0].localeCompare(r.periods[0], "de", { numeric: !0 }));
}
function qe(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return "Eintrag muss ein Objekt sein.";
  if (t.enabled === !1) return "";
  const e = fe(t.dates ?? t.date);
  return !e.length || !e.every(se) ? "Bitte gültige Termine als JJJJ-MM-TT angeben." : t.match != null && !["period", "subject"].includes(t.match) ? "Unbekannte Terminzuordnung." : !_e(t) && !Rt(t.subject) ? "Bitte das Fach für die Zuordnung angeben (eine Zeile)." : ["note", "replace"].includes(t.action ?? "note") ? Rt(t.text) ? t.periods != null && !Array.isArray(t.periods) && typeof t.periods != "string" ? "Stunden bitte als Liste angeben." : fe(t.periods).every((n) => (typeof n == "string" || typeof n == "number") && Rt(String(n))) ? _e(t) && !fe(t.periods).length ? "Bitte mindestens eine Unterrichtsstunde angeben, z. B. 1 oder 2." : "" : "Ungültige Stundenbezeichnung." : "Bitte einen Hinweis oder neuen Fachnamen angeben (eine Zeile)." : "Unbekannte Aktion.";
}
function vt(t, e) {
  const n = kn(t.dated_entries) ?? [], i = [];
  let s = [];
  if (t.dated_entries_entity) {
    const o = e?.states?.[t.dated_entries_entity];
    if (!o || ["unavailable", "unknown"].includes(o.state))
      i.push("Terminquelle nicht verfügbar; externe Termine werden nicht angewendet.");
    else {
      const l = kn(o.attributes?.[t.dated_entries_attribute || "entries"]);
      l ? s = l : i.push("Terminquelle enthält keine gültige Liste im gewählten Attribut.");
    }
  }
  let r = 0;
  const a = [...n, ...s].flatMap((o) => qe(o) ? (r++, []) : o.enabled === !1 ? [] : [{
    dates: fe(o.dates ?? o.date),
    subject: qt(o.subject),
    periods: [...new Set(fe(o.periods).map(X))],
    match: _e(o) ? "period" : "subject",
    action: o.action ?? "note",
    text: o.text.trim(),
    color: xn(o.color),
    background: xn(o.background)
  }]);
  return r && i.push(`${r} unvollständige oder ungültige Termine werden nicht angewendet.`), { entries: a, warnings: i };
}
function Sn(t, e = A(/* @__PURE__ */ new Date())) {
  if (!se(e) || qe({ ...t, enabled: !0 })) return !1;
  const n = fe(t?.dates ?? t?.date);
  return n.length > 0 && n.every((i) => i < e);
}
function lt(t, e, n, i, s) {
  const r = { text: String(t ?? ""), notes: [] }, a = A(i);
  if (!a || e?.break || !s.length) return r;
  const o = X(e?.cell_times?.[n]?.time || e?.time), l = /* @__PURE__ */ new Map(), d = (u) => l.set(JSON.stringify(u), u), h = (u) => ({
    text: u.text,
    ...u.color ? { color: u.color } : {},
    ...u.background ? { background: u.background } : {}
  });
  for (const u of s) _e(u) && u.dates.includes(a) && u.periods.includes(o) && d(h(u));
  return r.text = r.text.split(/\r?\n\s*\r?\n/).map((u) => {
    const p = u.split(/\r?\n/), g = qt(p[0]);
    if (!g || /^[-\u2013\u2014]+$/.test(g)) return u;
    const m = s.filter((b) => !_e(b) && b.dates.includes(a) && b.subject === g && (!b.periods.length || b.periods.includes(o)));
    if (!m.length) return u;
    const f = /entfällt|fällt\s+aus|ausfall|abgesagt|cancel(?:led|ed)|vertretung|ersatz|verlegt|\bstatt\b|geändert/i.test(u), v = [...new Set(m.filter((b) => b.action === "replace").map((b) => b.text))];
    !f && v.length === 1 && (p[0] = v[0]), !f && v.length > 1 && d({ text: "Widersprüchliche Fachwechsel: Original bleibt." });
    for (const b of m) b.action === "note" && d({
      text: b.text,
      ...b.color ? { color: b.color } : {},
      ...b.background ? { background: b.background } : {}
    });
    return p.join(`
`);
  }).join(`

`), r.notes = [...l.values()], r;
}
function Bi(t) {
  const e = t.split(",").map((n) => n.trim());
  return e.every((n) => /^[1-9][0-9]?$/.test(n) || /^[\p{L}][\p{L}\p{M}\p{N} _./&()+-]{0,63}$/u.test(n)) ? [...new Set(e.map(X))].sort((n, i) => n.localeCompare(i, "de", { numeric: !0 })) : null;
}
function Ni(t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate()), n = new Date(e);
  return n.setDate(n.getDate() + 60), { start: e.toISOString(), end: n.toISOString(), first: A(e), last: A(n) };
}
function Oi(t, e) {
  if (!Array.isArray(t)) throw new Error("Invalid calendar response");
  const n = /* @__PURE__ */ new Map();
  let i = 0;
  for (const s of t) {
    const r = s?.start?.date, a = s?.end?.date, o = typeof s?.summary == "string" ? s.summary.trim() : "", l = /^([^\r\n]+?)[ \t]*\[([^\[\]\r\n]+)\]$/.exec(o), d = l ? Bi(l[2]) : null;
    if (!se(r) || !se(a) || s.start.dateTime || s.end.dateTime || Date.parse(a) - Date.parse(r) !== 864e5 || !l || !d || !l[1].trim()) {
      i++;
      continue;
    }
    if (r < e.first || r >= e.last) continue;
    const h = {
      date: r,
      match: "period",
      action: "note",
      text: l[1].trim(),
      periods: d
    };
    n.set(JSON.stringify(h), h);
  }
  return { entries: [...n.values()].sort((s, r) => s.date.localeCompare(r.date)), ignored: i };
}
class Ln {
  constructor(e, n = {}) {
    this.changed = e, this.parse = n.parse ?? Oi, this.messages = n.messages ?? {
      unavailable: "Kalender nicht verfügbar; Kalendertermine werden nicht angezeigt.",
      failed: "Kalender konnte nicht geladen werden. Erneuter Versuch in einer Minute; manuelle Termine bleiben erhalten.",
      ignored: (i) => `${i} ${i === 1 ? "Kalendertermin" : "Kalendertermine"} ohne unterstützte Tages-/Stundenangabe übersprungen.`
    }, this.entries = [], this.ignored = 0, this.warnings = [], this.generation = 0, this.key = "", this.next = 0;
  }
  reset() {
    this.generation++, this.key = "", this.pending = !1, this.unavailable = !1, this.next = 0, this.entries = [], this.ignored = 0, this.warnings = [];
  }
  displayWarnings(e) {
    return e && this.ignored ? [...this.warnings, this.messages.ignored(this.ignored)] : this.warnings;
  }
  async update(e, n, i = /* @__PURE__ */ new Date(), s = Ni(i)) {
    const r = n ? `${n}|${s.first}|${s.last}` : "";
    if (r !== this.key && (this.reset(), this.key = r, this.changed()), !n || !e) return;
    const a = e.states?.[n];
    if (!(/^calendar\.[a-z0-9_]+$/.test(n) && a && !["unknown", "unavailable"].includes(a.state) && e.connected !== !1)) {
      this.unavailable || (this.reset(), this.key = r, this.unavailable = !0, this.warnings = [this.messages.unavailable], this.changed());
      return;
    }
    if (this.unavailable && (this.unavailable = !1, this.next = 0), typeof e.callApi != "function" || this.pending || i.getTime() < this.next) return;
    const l = this.generation;
    this.pending = !0;
    let d;
    try {
      const h = new URLSearchParams({ start: s.start, end: s.end }), u = await Promise.race([
        e.callApi("GET", `calendars/${encodeURIComponent(n)}?${h}`),
        new Promise((g, m) => {
          d = setTimeout(() => m(new Error("Calendar timeout")), 2e4);
        })
      ]);
      if (l !== this.generation) return;
      const p = this.parse(u, s);
      this.entries = p.entries, this.ignored = p.ignored, this.warnings = [], this.next = i.getTime() + 5 * 6e4;
    } catch {
      if (l !== this.generation) return;
      this.entries = [], this.ignored = 0, this.warnings = [this.messages.failed], this.next = i.getTime() + 6e4;
    } finally {
      clearTimeout(d), l === this.generation && (this.pending = !1, this.changed());
    }
  }
}
const qn = [
  "Ferien",
  "Schulferien",
  "Herbstferien",
  "Winterferien",
  "Weihnachtsferien",
  "Osterferien",
  "Pfingstferien",
  "Sommerferien",
  "Faschingsferien",
  "Fastnachtsferien",
  "Frühjahrsferien",
  "Beweglicher Ferientag",
  "Bewegliche Ferientage"
], ct = (t) => t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
function Qe(t) {
  const e = Array.isArray(t) ? t : typeof t == "string" ? t.split(`
`) : [];
  return [...new Set(e.filter((n) => typeof n == "string" && n.trim() && n.length <= 200 && !/[\r\n]/.test(n.trim())).map(ct))].sort();
}
function Wi(t, e = /* @__PURE__ */ new Date()) {
  const n = t.map(A).filter(Boolean).sort(), i = n[0] || A(e), s = n.at(-1) || i, r = /* @__PURE__ */ new Date(`${i}T00:00:00`), a = /* @__PURE__ */ new Date(`${s}T00:00:00`);
  return a.setDate(a.getDate() + 1), { start: r.toISOString(), end: a.toISOString(), first: i, last: A(a) };
}
function Pi(t, e, n = []) {
  if (!Array.isArray(t)) throw new Error("Invalid holiday calendar response");
  const i = /* @__PURE__ */ new Set([...qn.map(ct), ...Qe(n)]), s = /* @__PURE__ */ new Map();
  let r = 0;
  for (const a of t) {
    const o = typeof a?.summary == "string" ? a.summary.trim() : "";
    if (!i.has(ct(o))) continue;
    const l = a?.start?.date, d = a?.end?.date;
    if (!se(l) || !se(d) || l >= d || a.start.dateTime || a.end.dateTime) {
      r++;
      continue;
    }
    if (l >= e.last || d <= e.first) continue;
    const h = { title: o, start: l, end: d };
    s.set(`${ct(o)}|${l}|${d}`, h);
  }
  return { entries: [...s.values()].sort((a, o) => a.start.localeCompare(o.start) || a.title.localeCompare(o.title)), ignored: r };
}
function Hi(t, e) {
  const n = A(e);
  return n ? t.filter((i) => i.start <= n && n < i.end) : [];
}
function Ki(t) {
  const e = /* @__PURE__ */ new Date(`${t.end}T12:00:00`);
  e.setDate(e.getDate() - 1);
  const n = (s) => s.split("-").reverse().join("."), i = A(e);
  return t.start === i ? n(i) : `${n(t.start)} – ${n(i)}`;
}
class Ui extends Ln {
  constructor(e) {
    super(e, {
      messages: {
        unavailable: "Ferienkalender nicht verfügbar; Ferien können nicht geprüft werden.",
        failed: "Ferienkalender konnte nicht geladen werden. Erneuter Versuch in einer Minute.",
        ignored: (n) => `${n} Ferieneinträge ohne gültigen ganztägigen Zeitraum übersprungen.`
      }
    }), this.titlesKey = "";
  }
  async update(e, n, i, s = [], r = /* @__PURE__ */ new Date()) {
    const a = Qe(s), o = JSON.stringify(a);
    return o !== this.titlesKey && (this.reset(), this.titlesKey = o), this.parse = (l, d) => Pi(l, d, a), super.update(e, n, r, Wi(i, r));
  }
}
function $e(t) {
  return String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function An(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}<>]/.test(e) && !/url\s*\(/i.test(e) && globalThis.CSS?.supports("color", e) ? e : "";
}
function Qn(t) {
  return Array.isArray(t) ? t.filter((e) => e && typeof e == "object").map((e) => ({
    subject: typeof e.subject == "string" ? e.subject.trim() : "",
    background: An(e.background),
    color: An(e.color)
  })) : [];
}
function Ii(t, e) {
  const n = String(t ?? "").trim().split(/\r?\n/, 1)[0], i = n.replace(/(?:\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)+$/u, "").trim();
  return e?.find((r) => r.subject && $e(r.subject) === $e(n)) ?? e?.find((r) => r.subject && $e(r.subject) === $e(i)) ?? null;
}
function Dn(t, e) {
  const n = Ii(t, e);
  return (n?.background ? `background:${n.background};` : "") + (n?.color ? `color:${n.color};` : "");
}
const Gn = /(?<![\d:])((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?\s*[-\u2013\u2014]\s*((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?(?![\d:])/, Cn = (t) => String(t ?? "").trim().replace(/^((?:[01]?\d|2[0-3]):[0-5]\d):[0-5]\d$/, "$1");
function Yn(t) {
  const e = String(t ?? "").match(Gn);
  return e ? { start: e[1], end: e[2] } : {};
}
function Ht(t, e, n) {
  const i = String(t ?? "").trim(), s = i.match(Gn);
  if (s) {
    const r = (i.slice(0, s.index) + i.slice(s.index + s[0].length)).trim(), a = `${s[1]}–${s[2]}`;
    return r ? { label: r, range: a } : { label: /\d:\d{2}:\d{2}/.test(s[0]) ? a : i, range: "" };
  }
  return { label: i, range: e && n ? `${Cn(e)}–${Cn(n)}` : "" };
}
function Xn(t, e, n) {
  const i = e?.source_type;
  if (i !== "entity" && i !== "sensor") return null;
  let s = i === "entity" ? e.source_entity_integration || e.source_entity : e.source_entity_legacy || e.source_entity;
  e.week_mode && e.week_mode !== "off" && (s = (n === "A" ? e.source_entity_a : n === "B" ? e.source_entity_b : null) || s);
  const r = t?.states?.[String(s ?? "").trim()];
  return !r || ["unavailable", "unknown"].includes(r.state) ? null : r.attributes ?? null;
}
function Vi(t, e, n) {
  const i = Xn(t, e, n), s = i?.meta;
  if (i?.provider !== "schulmanager" || s?.source_interface !== "get_schedule") return null;
  if (!Array.isArray(s.excluded_courses)) return { courses: null };
  const r = /* @__PURE__ */ new Set();
  return { courses: s.excluded_courses.flatMap((a) => !a || typeof a.id != "string" || !a.id.trim() || r.has(a.id) ? [] : (r.add(a.id), [{ id: a.id, label: typeof a.label == "string" && a.label.trim() ? a.label.trim() : `Kurs ${a.id}` }])) };
}
function Ae(t) {
  const e = new Date(t);
  return e.setDate(e.getDate() - ((e.getDay() || 7) - 1)), A(e);
}
function Ji(t, e = /* @__PURE__ */ new Date()) {
  const n = e.getDay() || 7;
  return t === "saturday" && n >= 6 || t === "sunday" && n === 7 ? 1 : 0;
}
function Bt(t) {
  return JSON.stringify([!!t.break, t.time ?? "", t.start ?? "", t.end ?? ""]);
}
class ei {
  constructor(e) {
    this.changed = e, this.reset();
  }
  reset() {
    this.generation = (this.generation ?? 0) + 1, this.key = "", this.pending = !1, this.next = 0, this.data = null, this.error = "";
  }
  async update(e, n, i, s = /* @__PURE__ */ new Date()) {
    const r = e?.states?.[n], a = [...new Set(i.filter(Boolean).map(A))].sort(), o = `${n}|${a.join(",")}|${r?.last_updated ?? ""}`;
    if (o !== this.key && (this.reset(), this.key = o, this.changed()), !r || ["unknown", "unavailable"].includes(r.state) || e.connected === !1) {
      (this.data || this.pending) && (this.reset(), this.key = o, this.changed());
      return;
    }
    if (!a.length || this.pending || s.getTime() < this.next) return;
    const l = this.generation;
    this.pending = !0;
    let d;
    try {
      const h = await Promise.race([
        e.callWS({
          type: "call_service",
          domain: "stundenplan24_week",
          service: "get_view",
          service_data: { entity_id: n, dates: a },
          return_response: !0
        }),
        new Promise((p, g) => {
          d = setTimeout(() => g(new Error("Timeout")), 15e3);
        })
      ]);
      if (l !== this.generation) return;
      const u = h?.response;
      if (!u || !u.weeks || typeof u.weeks != "object" || Array.isArray(u.weeks) || !Array.isArray(u.loaded_days) || JSON.stringify(u.requested_days) !== JSON.stringify(a) || Object.values(u.weeks).some((p) => !Array.isArray(p))) throw new Error("Invalid view");
      this.data = u, this.error = "", this.next = s.getTime() + 6e4;
    } catch {
      if (l !== this.generation) return;
      this.data = null, this.error = "Stundenplan für diese Ansicht konnte nicht geladen werden.", this.next = s.getTime() + 6e4;
    } finally {
      clearTimeout(d), l === this.generation && (this.pending = !1, this.changed());
    }
  }
}
const ot = (t) => typeof t == "string" ? t.trim() : "";
function ze(t, e) {
  return {
    attribute: ot(e?.attribute) || ot(t?.attribute) || "plan",
    time_key: ot(e?.time_key) || ot(t?.time_key) || "Stunde"
  };
}
function ti(t) {
  if (typeof t != "string") return t;
  try {
    return JSON.parse(t);
  } catch {
    return null;
  }
}
function jn(t) {
  const e = String(t).trim().replace(/^(\d{4})(\d\d)(\d\d)$/, "$1-$2-$3");
  return se(e) ? e : null;
}
function Zi(t, e, n, i) {
  const s = n?.meta ?? e.meta_ha ?? e.meta ?? ti(e.meta_json) ?? {};
  if (s.no_plan === !0 || e.no_plan === !0) return { error: "Kein Wochenplan verfügbar." };
  const r = s.loaded_days ?? n?.loaded_days ?? e.loaded_days ?? s.days ?? n?.days ?? e.days, a = Array.isArray(r) ? r.map(jn) : null;
  if (r != null && (!a || a.includes(null))) return { error: "Ungültige Datumsangaben im Wochenplan." };
  const o = String(t).trim().match(/^(?:KW\s*\d{1,2}\s*\((\d{4}-\d\d-\d\d)\)|(\d{4}-\d\d-\d\d))$/i), l = s.week_start ?? n?.week_start ?? e.week_start ?? o?.[1] ?? o?.[2], d = l != null ? jn(l) : a?.[0];
  if (l != null && !d || !d && /^KW\s*\d/i.test(t))
    return { error: "Wochenbeginn nicht eindeutig." };
  const h = Ae(d ? /* @__PURE__ */ new Date(d + "T12:00:00") : i);
  if (a?.some((p) => Ae(/* @__PURE__ */ new Date(p + "T12:00:00")) !== h))
    return { error: "Die Datumsangaben gehören nicht zur selben Woche." };
  const u = a ?? Array.from({ length: 7 }, (p, g) => {
    const m = /* @__PURE__ */ new Date(h + "T12:00:00");
    return m.setDate(m.getDate() + g), A(m);
  });
  return { week: h, loaded: u, warning: d ? "" : "Ohne Wochenangabe nur für die aktuelle Woche angezeigt." };
}
function Li(t, e, n, i = /* @__PURE__ */ new Date()) {
  const s = t?.states?.[n.entity];
  if (!n.entity.startsWith("sensor.") || !s || ["unknown", "unavailable"].includes(s.state) || t?.connected === !1)
    return { error: "JSON-Sensor nicht verfügbar." };
  const r = s.attributes ?? {}, { attribute: a, time_key: o } = ze(e.family_json, n), l = ti(r[a]), d = Array.isArray(l) ? l : l?.plan ?? l?.rows ?? l?.rows_table;
  if (!Array.isArray(d)) return { error: `Kein gültiger Plan im Attribut „${a}“.` };
  const { week: h, loaded: u, error: p, warning: g } = Zi(s.state, r, l, i);
  if (p) return { error: p };
  const m = [];
  for (const f of d) {
    if (!f || typeof f != "object" || Array.isArray(f))
      return { error: "Ungültige Zeile im Wochenplan." };
    const v = f?.[o] ?? (f?.break === !0 ? f.time : null);
    if (!["string", "number"].includes(typeof v) || !String(v).trim())
      return { error: `Zeitfeld „${o}“ fehlt oder ist leer.` };
    m.push({ ...f, time: String(v).trim() });
  }
  return { data: { weeks: { [h]: m }, loaded_days: u }, warning: g };
}
const T = (t) => t === "family" || t === "family_json";
function Kt(t) {
  const e = Array.isArray(t) ? [...t] : [];
  for (; e.length < 2; ) e.push({});
  return e.map((n) => ({
    name: typeof n?.name == "string" ? n.name : "",
    entity: typeof n?.entity == "string" ? n.entity.trim() : "",
    ...typeof n?.attribute == "string" ? { attribute: n.attribute } : {},
    ...typeof n?.time_key == "string" ? { time_key: n.time_key } : {}
  }));
}
class qi {
  constructor(e) {
    $n(this, "views", /* @__PURE__ */ new Map());
    this.changed = e;
  }
  reset() {
    for (const e of this.views.values()) e.reset();
    this.views.clear();
  }
  update(e, n, i) {
    const s = new Set(n.map((r) => r.entity).filter((r) => /^sensor\./.test(r) && e?.states?.[r]?.attributes?.view_service === 1));
    for (const [r, a] of this.views)
      s.has(r) || (a.reset(), this.views.delete(r), this.changed());
    for (const r of s)
      this.views.has(r) || this.views.set(r, new ei(this.changed)), this.views.get(r).update(e, r, i);
  }
}
const En = (t) => String(t ?? "").trim().replace(/^(\d{1,2}:\d\d):\d\d$/, "$1").replace(/^(\d):/, "0$1:");
function ni(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.family_members)
    n.has(i.entity) || n.set(i.entity, Li(t, e, i));
  return n;
}
function Qi(t, e, n, i) {
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = [], l = /* @__PURE__ */ new Set(), d = t.map(({ entity: u, name: p }, g) => {
    const m = p.trim() || "Kind " + (g + 1), f = n?.get(u), v = l.has(u);
    l.add(u);
    const b = u ? v ? "Wochensensor doppelt ausgewählt." : f ? f.error || (f.data ? "" : f.pending ? "Plan wird geladen." : "Keine Daten verfügbar.") : "Kein verfügbarer Suite-Wochensensor." : "Wochensensor auswählen.";
    return b ? a.add(m + ": " + b) : f.warning && a.add(m + ": " + f.warning), { entity: u, label: m, data: b ? null : f.data, weeks: /* @__PURE__ */ new Map() };
  });
  for (const u of e) {
    const p = A(u), g = p ? u.getDay() || 7 : 0, m = g ? Ae(u) : "", f = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][g - 1];
    for (const v of d) {
      const { label: b, data: j, weeks: z } = v, N = !!(p && j?.loaded_days.includes(p) && Array.isArray(j.weeks[m])), k = o.length;
      if (o.push({ label: b, date: u, loaded: N }), !N) {
        j && a.add(b + ": Für einzelne Tage fehlt der Plan.");
        continue;
      }
      z.has(m) || z.set(m, i(j.weeks[m]) ?? []);
      for (const _ of z.get(m)) {
        const $ = g - 1, x = _.cell_times?.[$], D = x?.time || _.time, F = Yn(D), ee = En(x?.start || F.start || _.start), oe = En(x?.end || F.end || _.end), q = _.break ? "break" : X(Ht(D).label), C = ee + "-" + oe, P = JSON.stringify([q, C]), te = _.cells?.[$] ?? "";
        if (te && !_.break && /^\d+$/.test(q) && (r.has(q) && r.get(q) !== C && a.add("Abweichende Stundenzeiten werden in getrennten Zeilen angezeigt."), r.set(q, C)), s.has(P) || s.set(P, _.break ? { break: !0, time: D, start: ee, end: oe, label: _.label } : { time: D, start: ee, end: oe, cells: [], cell_styles: [], cell_details: {}, subject_changes: {}, family_entities: [] }), _.break) continue;
        const V = s.get(P);
        if (V.family_entities[k] = v.entity, !!te) {
          V.cells[k] = [V.cells[k], te].filter(Boolean).join(`

`), V.cell_styles[k] = _.cell_styles?.[$] ?? V.cell_styles[k];
          for (const H of ["cell_details", "subject_changes"]) {
            const W = _[H]?.[f];
            W && (V[H][k] = [...V[H][k] ?? [], ...W]);
          }
        }
      }
    }
  }
  return { rows: [...s.values()].sort((u, p) => u.start.localeCompare(p.start) || u.time.localeCompare(p.time, "de", { numeric: !0 })), columns: o, warnings: [...a] };
}
function Ut(t) {
  const e = /* @__PURE__ */ new Map();
  return t.forEach(({ name: n, entity: i }, s) => {
    i.startsWith("sensor.") && !e.has(i) && e.set(i, n.trim() || "Kind " + (s + 1));
  }), e.set("all", "Alle Kinder"), e;
}
function It(t, e) {
  return e.has(t?.target) ? _e(t) ? qe(t) : "Familientermine benötigen Datum und Stunde." : "Bitte ein Kind oder „Alle Kinder“ auswählen.";
}
function ii(t) {
  const e = [], n = [], i = Ut(t.family_members);
  let s = 0;
  return (t.family_notes ?? []).forEach((r, a) => {
    if (r?.enabled === !1) return;
    if (It(r, i)) {
      s++;
      return;
    }
    const [o] = vt({ dated_entries: [r] }).entries;
    e.push({ ...o, target: r.target, index: a });
  }), s && n.push("Nicht alle Familientermine sind gültig. Bitte Zuordnung, Datum und Stunde prüfen."), { entries: e, warnings: n };
}
function Gi(t, e, n, i) {
  const s = t?.family_entities?.[e];
  if (!s) return [];
  const r = A(n), a = X(t.time);
  return i.filter((o) => (o.target === s || o.target === "all") && o.dates.includes(r) && o.periods.includes(a)).map(({ text: o, color: l, background: d, index: h }) => ({ text: o, color: l, background: d, index: h }));
}
function Yi(t, e, n, i) {
  const s = /* @__PURE__ */ new Map();
  if (n < 2 || !i.some((r) => r.target === "all")) return s;
  for (const [r, a] of e.entries()) {
    const o = A(a), l = r * n, d = i.filter((h) => h.dates.includes(o));
    d.some((h) => h.target === "all") && t.forEach((h, u) => {
      if (!h.family_entities) return;
      const p = X(h.time), g = d.filter((m) => m.periods.includes(p));
      if (!(!g.length || g.some((m) => m.target !== "all"))) {
        for (let m = l; m < l + n; m++)
          if (!h.family_entities[m]) return;
        s.has(u) || s.set(u, /* @__PURE__ */ new Map()), s.get(u).set(l, g);
      }
    });
  }
  return s;
}
function Xi(t) {
  const e = {}, n = (i) => !i || typeof i.text != "string" || !i.text.trim() || typeof i.subject != "string" || !i.subject.trim() || !["rooms", "teachers", "notes"].every((s) => Array.isArray(i[s]) && i[s].every((r) => typeof r == "string")) ? null : {
    text: i.text,
    subject: i.subject,
    ...typeof i.subject_label == "string" && i.subject_label.trim() && !/[\r\n]/.test(i.subject_label) ? { subject_label: i.subject_label.trim() } : {},
    rooms: [...i.rooms],
    teachers: [...i.teachers],
    notes: [...i.notes]
  };
  for (const i of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"])
    Array.isArray(t?.[i]) && (e[i] = t[i].flatMap((s) => {
      const r = n(s);
      if (!r) return [];
      const a = n(s.original);
      return [{ ...r, ...a ? { original: a } : {} }];
    }));
  return e;
}
function Nt(t, e) {
  const n = (s) => s.replace(/\r/g, "").split(`
`).map((r) => r.trim()).filter(Boolean).join(`
`), i = e.filter((s) => n(s.text) === n(t));
  return i.length !== 1 ? null : i[0];
}
const es = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABIcSURBVHhe7VtJcFzHeR5QMikRlIRZZFdycMpmypITH1yu8ikX2/Ill7gqp+SQQyLFcWkxRWKbGQwI7pscuXKwKZWocsUEKZKirEqUikkCmDdYZjADEAAlEtwXR9wJkgI5G4AZ/C/1/728v/u9AZXIpzhT9dXr9e/+v/d399/db0Kh///5f9Huse8+uz6XCCcze8IJpzecyPRGEMnBfZEuxJB4Jgf3R1KD+ymeHBL5mEbxwf0tGE8N9YryEpiP6d0qDetI2YnM/kin47Xlx34sT/1JDffqtvGZNNqgMi1xlDn0TjiVa4/15L5j6+n7PdN29Nvh7tzRaM+oG9t6wo1unnSjmybc6OYJN4bhLZNuTCK6ddKNKaj0rVMC28QTy0e3yDSCqmPFNytgO9ie2ZYBao/LnHKfle1pmaqPUlZsywk32p1zI+tHPwq3Hv2WrTf9wh39fxNZn69gw5HUoBvpykAUkRLPSGoQKA3jMqziXnjQQ/egqCPhybHK8fzUIMS6B712WZ5uQ7WD5Sw5Hrzyqk4kNSRe6oZ8qaWz70eG8tFE+oVoT8GN9Iy6kaTjVdIdUZ32Os8bUMqLsKyvOmLVM+UxoELdkgA7T8EmOQhdVt8kGSo9ujHvRnvy9XAi/Rek/FdajzZHEpnfRTeO+5T3CEDhJiE63yKKExKoqKHMEvmIIDIkUY3iZp+8NIVw0oHYlgm08HOhHueJUEs883Js2ycuvjnM9BNgCtad5orbZXmHWbqAV8dMN4eVnccR6x7yKf55wIkQOg/9fSicyDg48VBG0ivACTDGsRZoh+U8waHk+DqjlPTmBFWGt9sIOExoqNgEBKUxGASgzonMkVA47tyJ9mQDCdAVbUF23CKNxp1vOChIxYOIDmg7yFIIQcoGpUlErLkhuj7nhhODV0PhhFOOdA8bBIhZ06+oB9UpvyKBShj1GhFgppPiqi8N5TGFeT4OEZ9VcYvMQLR7xA3HndlQOJGuaAJ0gYCGlDBmtrxzQTDrSgWXIIHqMKXtMnZfNDhRbGjyYahk6XlsaQI4m54werIyIowTp5g8zXSLyABFeFx31keOJ9+nuFaUl/e370tHWd0jbgQJaEk6fgJkR4wJLaARXDUUsJPqDVO+XFF0g9QZqxMBb9mGku2X5Vkjf9NB/QwCEZDIzIbCkgBs6Eut/RB6/RiEXu+D0No+8aT4MRk/BqE1Mo7PNUc9GGWsdCVP5XO5FOZxVZ+307dollNhCbuvul3WX8xfcwweX9cP4SROgpKASDJTCaeG3eWt/fCjPSdge/9l2DlwGXb0BwPzvfglBpbed0lA1xHhnQNXSDaHSL8MO+36rB/b+xCeDKOt/wFQzl+/OwUrWvsAdW6JOw/QDyg/1ua48Y/Owx/KL/7v5+Gx9oywgKc60uU/3ph17zyco8zFeh0A6jBfq8Pcgo3akmnzC6IuyqjValIWQHW+BqXqApTn/ChJ8DCWxTrUn8U61Gt17BjGoDxf16jocA0qC166iRpUdb+EzJuzVfhKT9Z9qtOZDTW3p8vf3Flwi9UFaqBWr8N/XK7CrokSvHmiDG9OleDNqbIIU1w8fy7j/zwl8LOpMuyaLMG/XarCQr0uOr64CBuPXITntufgz3eNwrc+J/5sRw6+sS0HW45eIhkoq7xQX9x3rrq4Y0K09YbCpIjrtEkP1KeJEmAd7BfqhjreK83B6m2jbnNbeja0smOg8vzOgjtbnid2zt2fh9aRh9A1WoTufImQks/uAoNM50iOFmHtcBFO30UyASY+nYWmtX2won0AVsYdgc40PNmZpieiWabZWN42AMvW9cPUtQckq3BzHl4ffggp3geG9YixsngyYF5XvgTrRopw/r7QcebhHHx9W95d1Z6eDTV3pivP7xrTBJy4PQ/x0SJsGCvBRoVxFlZxO22sRHXas0UYvymGU//ZGfhS2wCEA5YhvZwpPyMgH4lzzt8lWUPX5qAjJ/sl296EUOHxMoU1WB7W6cgW4ZM7jICto5KAeLry/Bvj7mxFZH58Zx4So0Wfcj4oAlgjqqGJW0JW+vxdUsImgDwxToD2370yWOeJ9gEYvCAIGL4+B505r1+koIROU4oH5MVzRTg5I/qF893Xto66zYYFMAKwsGEBNpQFWMprAm4LWc6Fe/BEh0eA7TqbHp1pEbhWIwFDF+8FEtAIn4+AKnx9e95d1Zl+EGruSJef31UwCRgNECzZ1eEA5TcUTAKUBWillamrTRdTWO0PFBGY/0RbPwxeEAQMBRDAFQzsJysTz5UMAr6GcwCtAp1O+TkkgOaARTkEGgi2xpZBQIERoIbAOY8AscNUfn+QBZggApYYApwE2/SNMrKv+FJPsSGAk2BzOxGQrngEAJwgCxBDIGgY8LevCUDlx0rQUygSAcclATiBeXOAUMpWVJs+34ApAjoGYFAOgZHr80QA71Mjcw8CHwJiFSgwAtgyiCy1jhShR75R4w2zMCqLWK+QF1g79BCm1BxgDQFbSZOEBgTIITCIq0DWPwQepThig3wxaN2CgKqwADEEuAUsosMBe06VIZlDPwCVk+tpvgjdBYQM54uQyhfJX1CIZx/C7k/KUJReXN/ZGXhsXZ+1v7csga0KuIPUq0NXhjZnahnEzqN/gr4GtWe13TWKfkhJP7GceJagM1uEtpEiXJkV/on2AxQBnh+wSC5nrVaHW6U63FQos3DJypO4Qc8a1VVu6+W7ZYh1ORB69Qg5RE3rvF1h07p+AQyrNIbQa0fhj9Zn4Or9ivZQ+z+twtsnS7Bnumzg3ekKi2O4Au9Ml+EdelZg98kyjFyfI48SZZkWgH6ARQD+0DcvVuahhKjKZ1CchStzwsRgcRHqch8wcukevHL4zOIrh0/DqwofnIHXPjhDTxE/TfHX6HkaXnn/NGD50SufkQyUJfYVi18I9RpaJhKgJsH0bGhVZ7ryzTeUH7BIG4eXD5+Br27Kwp9u9bAan9tyJmQa5iG+unEIfnxoGkpzYiOkSPgiv3q9RsDNzJ1yjSZpHA70nFkQUHGWZ+OzSk1bJhFAfoCDBDhlIkBOgr89PQOhNf3ko69KOLAq7sBTCURGYxUC8xVkueZ4msz9w49viN4v1uHsvQU4cL4CB85X4eAFgUZhnoZ1zt6bF51eXITrxRpsHi/RSoCrFAKX62S+RJ6rAIZFHGd9BZzUd02W4X5VzE0zRSSgoAmoPMf2Au9N3oSm1gH/wShdRojT1kbAyS209hj869g1knW3XKPVpD1XlB21oTpuApVry4pVZaYszBb3ArjPoFmf+/wSm8fLBL4n0KvAWIlIUHsB8gOQgHhmNrQqnqnyvcChqZu0C/MRwGBcShjurQPL1vVB7/h1koW7r8Sj3GrWSR7GJRbf3oX7Yps+fF246NrxMeApjlai05k8tJyTM2oVQFcYLQAJSGTYHCAIeKx1wKe0D/w8Xi9xGZrB90oCLt6fp+UoiACugJ1HnS4UibyLnykChCfoV14RIMJIgCaB+QmCAM8RWr1jTFmAI3aDcggQAW2fgwADnIBj2gI0AQW/go8kYKwkCFAWcM0igLnBxlsPIAHlib2A5wcQAWQBOAn+zBoCrWwIBO7cGAwnR1hA73FFwEJjAgJM2SYAnZpL0gJwHce5wajDXWGLAJ6/cUwMp1PWEGjuSD+gZZDvBg8+kgAZNu7yvfN4TgB2Hr3FwCEQQISPgLxHAA4BmgPUW21AgJgITfn49O0FkABaBcgR8vYCxiRobFUD3r4Ev80hAtQQkAQohRoRwTvMsRQBthUos9cEGBZgEyA8QbEM4hzADkTQAtBFRZ/dVjTGrMDb4HhXWkQArgJqCDACbNhvLpiAokmAGgKyHleaP4PkGZNgcQ5WK0fIPhHSQ0AeYNgkEOxhwZZCJGCfJmC+IQGahAYdRuCGTE+CuAwiAayeUFas/48iwB4CNAl24IkQ7QY9R0hPgksRIK3AT4BjDIEL0g8gZQM6ZZPB42IL+5Bk4E9bgE2chHKEjAlQhlEe9kNNgtoR6nQeeEPAJiBo3Bt7em/c6yGRdOgebq/0BGerNTqXb88+1O4pubIMGOdpuHXFOB5jbz9eggfkvspVoKEf4H/7tnWh56mXQXSFcTNEFmBNgjQE2rgr7BHhXw1MJyicTJMrrCwA/fjbpRpkrs5B+uocONfUc56AYYF5SFOeSBuQuFXyNjBoAUiiZ+p+56cRATQEGAH6VLiTjsVxL2CtAnIvsPQQYCRoa8AhcEx7gr+f3aBHAA4BTsDm4xI2AVa84RyAl6OrEtITNBwhkwC93ltrvw2xDDILAIBfFa7D934xCT/YPQE/fGtSYDdigvDCLyfgBXyq+O4J+MEvJ+D7vzgOvWNKTjABWyzludI6LOeURM47FFV+gD4Vtl1hcwh4X2WZHzE2IsDbC5y6WYTlHWloWjcAy9vTsEICwx4G6BqMniyOJ0RPdgzAmVtFkqX8AFvZIPC5QU2qxhyAFkC7QSSA7gWsZVASoCY4wwq48na+RUDf2bvwOLsaU/XVkklpWoZHogKSoc4EDT+ggcJ2nK8sRIC8syQ/gPYCjZbBtrSwAD7rEwFKCevty+0xdhq/xFBDwHc1xu4ExKrBrsgUOZKglqRDddWpsN4L+JwgNvFZb99HAHOEaAjQKqD2Ag1XAf/9nUkC6zwdiHgWIAgQn6Twb3nMMwRmGZyAhAP41Qq/GMEhQD5Dozduk8EIEKuA0NG7GlOHotZ5gJoEuXKig1x5660xApQrLG6G+oUFsA2TOkOwCeCgu8GOdMO7wUe9dRX3CLAPRKQfgN8H0DJoE4Dn976OmeNema8ybVTUbwFiCBgyZP1AZ4vkBlyOyvMAToAKUzwgTe0YbQLID1DbYXsOODh1Q+wG7TfkGwJsE8QtgHmCeDu8Qt4Oa+WMydQPdXHiI0CdCFlv3SDAJoSlCT/AdIWb0RVeqQhQq8DkDZrJlybAfPP60lPtBqUFOOfxejwtiQpS1kzXRKohQLfDYg7ASdA7ETIPPrmiQUMCIS5HGQHaFcZJEO8G+TIYZAEadroiQKRxT9C7Hmf1JZHKYpQcERfAOBKwghGAQ2CpvYBWNijeYBUQBHSI7fADScD+iRu0lPlnak9hNYkpa9Bl8BpszTH4Vf4qyaK7Qbmz5Mrrt6/+n6AtQMkReY+v6wPn3AzJok9kssIRUkppc2dvWoMRgWXw8xr9iYw8D2huFwQUv8EsYOrqLJlt6Kf4taX4AlPc6+FdHoa9+zwRZ/d5Pz1KnR7/r1mSdWmmTJ+64j0fHpejZS1TZbVcmS6hZb16BGLJNPzubplknbk7T/cCOAz0/YHcQRoXIdalCALvGPBc4mZRXozQZoi+EPks1BJPX4lsGHXP3xYuJ/5+e/oO/PjgNOEnh6bhJ++f9nCIhd8/Df+E8UP4nIaXDpyCj07eIhlqI4Se3IsHpuHFA6fgHw+KMi8dmIaXKCzjKnxwmsr8w3un4MX3TkFGmj/JWqzD5O15OHyhAh9eRFThw0tV+I188vBvMH5RxD+4WIXDF6twjg5WRJ9O3ngIT68fdZ9JDJ4NxZKDv16WHHfxM1JqjC4Qv9hP3Ofh3eDvQVYNP5QU8oQC/3uol7LhyEVo6qJ/jOxGAr7zdCrnfrkn6yIz9MOPHOXlJgE7ERR+FKjzGBYXnF6Yl7HiNmp45d6ojJSry/J0s5y69cZvF6Pdw+7TyWE3nMiK/xDGEpldT27+xF29LefiBub/6u8/p+/An2wagZWbPnajifQm/tfBpmdTmd7mjSfclams+1d7pmDXwBV4O3cVdmc/hbeyV2H3yKeEt+STIPOwHD6pHKV55Shd5msZsiyVY2EtU5Vn8OR74SAIGWbZHf1X4C/fnoAnEyNuc8+UG00MvsuV179YamhtOJW9uTw55jYlEAW3KZF3Q/hMFsQT43FMy7uhZJ7Sl3VhXp7yCJjOwqGkqE9IFNxlWIfkybKUh+VHqQ7mYTmv3phXBp9dTJ4EyezCcgLLSIeC2xTPu03xgru8a8wNp0auRZNDL9t6G7+n4n3RaFf276Kp4X+JJJzeSDy9l5B0eluSzj78M3Uk0b8/khjojSSdfRqJ9P6WeHof1UFQelphLyLWRWUxr5fS6I/SKo7hAQlsV9anfNG+QkzU99rS7Tm9sa7MXi8tvTeSyPw63DXy83BX9m+fWeO02Pr+wf/+G2wTareFRB0eAAAAAElFTkSuQmCC";
function si(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of Array.isArray(t) ? t : []) {
    const i = typeof n?.subject == "string" ? n.subject.trim() : "", s = typeof n?.name == "string" ? n.name.trim() : "";
    i && s && !/[\r\n]/.test(i + s) && e.set($e(i), { subject: i, name: s });
  }
  return [...e.values()];
}
function ts(t, e, n = "") {
  if (!t) return t;
  const i = typeof n == "string" && !/[\r\n]/.test(n) ? n.trim() : "";
  if (!e?.length && !i) return t;
  const [, s, r, a] = /^(Entfällt:\s*)?(.+?)((?:\s*\(geändert\)|\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)*)$/iu.exec(t) ?? [];
  if (!r) return t;
  const o = e?.find((d) => $e(d.subject) === $e(r)), l = o ? o.name : i;
  return l ? (s || "") + l + a : t;
}
const dt = globalThis, Qt = dt.ShadowRoot && (dt.ShadyCSS === void 0 || dt.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Gt = /* @__PURE__ */ Symbol(), Tn = /* @__PURE__ */ new WeakMap();
let ri = class {
  constructor(t, e, n) {
    if (this._$cssResult$ = !0, n !== Gt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Qt && t === void 0) {
      const n = e !== void 0 && e.length === 1;
      n && (t = Tn.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && Tn.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ns = (t) => new ri(typeof t == "string" ? t : t + "", void 0, Gt), ai = (t, ...e) => {
  const n = t.length === 1 ? t[0] : e.reduce((i, s, r) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[r + 1], t[0]);
  return new ri(n, t, Gt);
}, is = (t, e) => {
  if (Qt) t.adoptedStyleSheets = e.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of e) {
    const i = document.createElement("style"), s = dt.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = n.cssText, t.appendChild(i);
  }
}, Mn = Qt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let n = "";
  for (const i of e.cssRules) n += i.cssText;
  return ns(n);
})(t) : t, { is: ss, defineProperty: rs, getOwnPropertyDescriptor: as, getOwnPropertyNames: os, getOwnPropertySymbols: ls, getPrototypeOf: cs } = Object, me = globalThis, zn = me.trustedTypes, ds = zn ? zn.emptyScript : "", us = me.reactiveElementPolyfillSupport, Ve = (t, e) => t, $t = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? ds : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let n = t;
  switch (e) {
    case Boolean:
      n = t !== null;
      break;
    case Number:
      n = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        n = JSON.parse(t);
      } catch {
        n = null;
      }
  }
  return n;
} }, Yt = (t, e) => !ss(t, e), Fn = { attribute: !0, type: String, converter: $t, reflect: !1, useDefault: !1, hasChanged: Yt };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), me.litPropertyMetadata ?? (me.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Te = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Fn) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(t, n, e);
      i !== void 0 && rs(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, n) {
    const { get: i, set: s } = as(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: i, set(r) {
      const a = i?.call(this);
      s?.call(this, r), this.requestUpdate(t, a, n);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Fn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ve("elementProperties"))) return;
    const t = cs(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ve("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ve("properties"))) {
      const e = this.properties, n = [...os(e), ...ls(e)];
      for (const i of n) this.createProperty(i, e[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [n, i] of e) this.elementProperties.set(n, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, n] of this.elementProperties) {
      const i = this._$Eu(e, n);
      i !== void 0 && this._$Eh.set(i, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const n = new Set(t.flat(1 / 0).reverse());
      for (const i of n) e.unshift(Mn(i));
    } else t !== void 0 && e.push(Mn(t));
    return e;
  }
  static _$Eu(t, e) {
    const n = e.attribute;
    return n === !1 ? void 0 : typeof n == "string" ? n : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ?? (this._$EO = /* @__PURE__ */ new Set())).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const n of e.keys()) this.hasOwnProperty(n) && (t.set(n, this[n]), delete this[n]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return is(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, n) {
    this._$AK(t, n);
  }
  _$ET(t, e) {
    const n = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, n);
    if (i !== void 0 && n.reflect === !0) {
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : $t).toAttribute(e, n.type);
      this._$Em = t, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const n = this.constructor, i = n._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const s = n.getPropertyOptions(i), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : $t;
      this._$Em = i;
      const a = r.fromAttribute(e, s.type);
      this[i] = a ?? this._$Ej?.get(i) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, n, i = !1, s) {
    if (t !== void 0) {
      const r = this.constructor;
      if (i === !1 && (s = this[t]), n ?? (n = r.getPropertyOptions(t)), !((n.hasChanged ?? Yt)(s, e) || n.useDefault && n.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, n)))) return;
      this.C(t, e, n);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: n, reflect: i, wrapped: s }, r) {
    n && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), s !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || n || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
  }
  async _$EP() {
    this.isUpdatePending = !0;
    try {
      await this._$ES;
    } catch (e) {
      Promise.reject(e);
    }
    const t = this.scheduleUpdate();
    return t != null && await t, !this.isUpdatePending;
  }
  scheduleUpdate() {
    return this.performUpdate();
  }
  performUpdate() {
    if (!this.isUpdatePending) return;
    if (!this.hasUpdated) {
      if (this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this._$Ep) {
        for (const [i, s] of this._$Ep) this[i] = s;
        this._$Ep = void 0;
      }
      const n = this.constructor.elementProperties;
      if (n.size > 0) for (const [i, s] of n) {
        const { wrapped: r } = s, a = this[i];
        r !== !0 || this._$AL.has(i) || a === void 0 || this.C(i, void 0, s, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((n) => n.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (n) {
      throw t = !1, this._$EM(), n;
    }
    t && this._$AE(e);
  }
  willUpdate(t) {
  }
  _$AE(t) {
    this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(t)), this.updated(t);
  }
  _$EM() {
    this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
  }
  get updateComplete() {
    return this.getUpdateComplete();
  }
  getUpdateComplete() {
    return this._$ES;
  }
  shouldUpdate(t) {
    return !0;
  }
  update(t) {
    this._$Eq && (this._$Eq = this._$Eq.forEach((e) => this._$ET(e, this[e]))), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
Te.elementStyles = [], Te.shadowRootOptions = { mode: "open" }, Te[Ve("elementProperties")] = /* @__PURE__ */ new Map(), Te[Ve("finalized")] = /* @__PURE__ */ new Map(), us?.({ ReactiveElement: Te }), (me.reactiveElementVersions ?? (me.reactiveElementVersions = [])).push("2.1.2");
const Je = globalThis, Rn = (t) => t, kt = Je.trustedTypes, Bn = kt ? kt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, oi = "$lit$", ge = `lit$${Math.random().toFixed(9).slice(2)}$`, li = "?" + ge, hs = `<${li}>`, De = document, Ge = () => De.createComment(""), Ye = (t) => t === null || typeof t != "object" && typeof t != "function", Xt = Array.isArray, ps = (t) => Xt(t) || typeof t?.[Symbol.iterator] == "function", Ot = `[ 	
\f\r]`, Ue = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Nn = /-->/g, On = />/g, ve = RegExp(`>|${Ot}(?:([^\\s"'>=/]+)(${Ot}*=${Ot}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Wn = /'/g, Pn = /"/g, ci = /^(?:script|style|textarea|title)$/i, gs = (t) => (e, ...n) => ({ _$litType$: t, strings: e, values: n }), c = gs(1), Ne = /* @__PURE__ */ Symbol.for("lit-noChange"), y = /* @__PURE__ */ Symbol.for("lit-nothing"), Hn = /* @__PURE__ */ new WeakMap(), ke = De.createTreeWalker(De, 129);
function di(t, e) {
  if (!Xt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Bn !== void 0 ? Bn.createHTML(e) : e;
}
const fs = (t, e) => {
  const n = t.length - 1, i = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ue;
  for (let o = 0; o < n; o++) {
    const l = t[o];
    let d, h, u = -1, p = 0;
    for (; p < l.length && (a.lastIndex = p, h = a.exec(l), h !== null); ) p = a.lastIndex, a === Ue ? h[1] === "!--" ? a = Nn : h[1] !== void 0 ? a = On : h[2] !== void 0 ? (ci.test(h[2]) && (s = RegExp("</" + h[2], "g")), a = ve) : h[3] !== void 0 && (a = ve) : a === ve ? h[0] === ">" ? (a = s ?? Ue, u = -1) : h[1] === void 0 ? u = -2 : (u = a.lastIndex - h[2].length, d = h[1], a = h[3] === void 0 ? ve : h[3] === '"' ? Pn : Wn) : a === Pn || a === Wn ? a = ve : a === Nn || a === On ? a = Ue : (a = ve, s = void 0);
    const g = a === ve && t[o + 1].startsWith("/>") ? " " : "";
    r += a === Ue ? l + hs : u >= 0 ? (i.push(d), l.slice(0, u) + oi + l.slice(u) + ge + g) : l + ge + (u === -2 ? o : g);
  }
  return [di(t, r + (t[n] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Xe {
  constructor({ strings: e, _$litType$: n }, i) {
    let s;
    this.parts = [];
    let r = 0, a = 0;
    const o = e.length - 1, l = this.parts, [d, h] = fs(e, n);
    if (this.el = Xe.createElement(d, i), ke.currentNode = this.el.content, n === 2 || n === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = ke.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(oi)) {
          const p = h[a++], g = s.getAttribute(u).split(ge), m = /([.?@])?(.*)/.exec(p);
          l.push({ type: 1, index: r, name: m[2], strings: g, ctor: m[1] === "." ? _s : m[1] === "?" ? ys : m[1] === "@" ? bs : xt }), s.removeAttribute(u);
        } else u.startsWith(ge) && (l.push({ type: 6, index: r }), s.removeAttribute(u));
        if (ci.test(s.tagName)) {
          const u = s.textContent.split(ge), p = u.length - 1;
          if (p > 0) {
            s.textContent = kt ? kt.emptyScript : "";
            for (let g = 0; g < p; g++) s.append(u[g], Ge()), ke.nextNode(), l.push({ type: 2, index: ++r });
            s.append(u[p], Ge());
          }
        }
      } else if (s.nodeType === 8) if (s.data === li) l.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(ge, u + 1)) !== -1; ) l.push({ type: 7, index: r }), u += ge.length - 1;
      }
      r++;
    }
  }
  static createElement(e, n) {
    const i = De.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Oe(t, e, n = t, i) {
  if (e === Ne) return e;
  let s = i !== void 0 ? n._$Co?.[i] : n._$Cl;
  const r = Ye(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(t), s._$AT(t, n, i)), i !== void 0 ? (n._$Co ?? (n._$Co = []))[i] = s : n._$Cl = s), s !== void 0 && (e = Oe(t, s._$AS(t, e.values), s, i)), e;
}
class ms {
  constructor(e, n) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = n;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: n }, parts: i } = this._$AD, s = (e?.creationScope ?? De).importNode(n, !0);
    ke.currentNode = s;
    let r = ke.nextNode(), a = 0, o = 0, l = i[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let d;
        l.type === 2 ? d = new et(r, r.nextSibling, this, e) : l.type === 1 ? d = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (d = new ws(r, this, e)), this._$AV.push(d), l = i[++o];
      }
      a !== l?.index && (r = ke.nextNode(), a++);
    }
    return ke.currentNode = De, s;
  }
  p(e) {
    let n = 0;
    for (const i of this._$AV) i !== void 0 && (i.strings !== void 0 ? (i._$AI(e, i, n), n += i.strings.length - 2) : i._$AI(e[n])), n++;
  }
}
class et {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, n, i, s) {
    this.type = 2, this._$AH = y, this._$AN = void 0, this._$AA = e, this._$AB = n, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const n = this._$AM;
    return n !== void 0 && e?.nodeType === 11 && (e = n.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, n = this) {
    e = Oe(this, e, n), Ye(e) ? e === y || e == null || e === "" ? (this._$AH !== y && this._$AR(), this._$AH = y) : e !== this._$AH && e !== Ne && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ps(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== y && Ye(this._$AH) ? this._$AA.nextSibling.data = e : this.T(De.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: n, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Xe.createElement(di(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(n);
    else {
      const r = new ms(s, this), a = r.u(this.options);
      r.p(n), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let n = Hn.get(e.strings);
    return n === void 0 && Hn.set(e.strings, n = new Xe(e)), n;
  }
  k(e) {
    Xt(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let i, s = 0;
    for (const r of e) s === n.length ? n.push(i = new et(this.O(Ge()), this.O(Ge()), this, this.options)) : i = n[s], i._$AI(r), s++;
    s < n.length && (this._$AR(i && i._$AB.nextSibling, s), n.length = s);
  }
  _$AR(e = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); e !== this._$AB; ) {
      const i = Rn(e).nextSibling;
      Rn(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class xt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, n, i, s, r) {
    this.type = 1, this._$AH = y, this._$AN = void 0, this.element = e, this.name = n, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = y;
  }
  _$AI(e, n = this, i, s) {
    const r = this.strings;
    let a = !1;
    if (r === void 0) e = Oe(this, e, n, 0), a = !Ye(e) || e !== this._$AH && e !== Ne, a && (this._$AH = e);
    else {
      const o = e;
      let l, d;
      for (e = r[0], l = 0; l < r.length - 1; l++) d = Oe(this, o[i + l], n, l), d === Ne && (d = this._$AH[l]), a || (a = !Ye(d) || d !== this._$AH[l]), d === y ? e = y : e !== y && (e += (d ?? "") + r[l + 1]), this._$AH[l] = d;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === y ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class _s extends xt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === y ? void 0 : e;
  }
}
class ys extends xt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== y);
  }
}
class bs extends xt {
  constructor(e, n, i, s, r) {
    super(e, n, i, s, r), this.type = 5;
  }
  _$AI(e, n = this) {
    if ((e = Oe(this, e, n, 0) ?? y) === Ne) return;
    const i = this._$AH, s = e === y && i !== y || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== y && (i === y || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ws {
  constructor(e, n, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Oe(this, e);
  }
}
const vs = Je.litHtmlPolyfillSupport;
vs?.(Xe, et), (Je.litHtmlVersions ?? (Je.litHtmlVersions = [])).push("3.3.2");
const $s = (t, e, n) => {
  const i = n?.renderBefore ?? e;
  let s = i._$litPart$;
  if (s === void 0) {
    const r = n?.renderBefore ?? null;
    i._$litPart$ = s = new et(e.insertBefore(Ge(), r), r, void 0, n ?? {});
  }
  return s._$AI(t), s;
}, Ze = globalThis;
class Re extends Te {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var n;
    const e = super.createRenderRoot();
    return (n = this.renderOptions).renderBefore ?? (n.renderBefore = e.firstChild), e;
  }
  update(e) {
    const n = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = $s(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Ne;
  }
}
Re._$litElement$ = !0, Re.finalized = !0, Ze.litElementHydrateSupport?.({ LitElement: Re });
const ks = Ze.litElementPolyfillSupport;
ks?.({ LitElement: Re });
(Ze.litElementVersions ?? (Ze.litElementVersions = [])).push("4.2.2");
const xs = { attribute: !0, type: String, converter: $t, reflect: !1, hasChanged: Yt }, Ss = (t = xs, e, n) => {
  const { kind: i, metadata: s } = n;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), i === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(n.name, t), i === "accessor") {
    const { name: a } = n;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(a, l, t, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(a, void 0, t, o), o;
    } };
  }
  if (i === "setter") {
    const { name: a } = n;
    return function(o) {
      const l = this[a];
      e.call(this, o), this.requestUpdate(a, l, t, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + i);
};
function ui(t) {
  return (e, n) => typeof n == "object" ? Ss(t, e, n) : ((i, s, r) => {
    const a = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, i), a ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(t, e, n);
}
function ye(t) {
  return ui({ ...t, state: !0, attribute: !1 });
}
var As = Object.defineProperty, Ds = Object.getOwnPropertyDescriptor, hi = (t) => {
  throw TypeError(t);
}, re = (t, e, n, i) => {
  for (var s = i > 1 ? void 0 : i ? Ds(e, n) : e, r = t.length - 1, a; r >= 0; r--)
    (a = t[r]) && (s = (i ? a(e, n, s) : a(s)) || s);
  return i && s && As(e, n, s), s;
}, pi = (t, e, n) => e.has(t) || hi("Cannot " + n), ue = (t, e, n) => (pi(t, e, "read from private field"), n ? n.call(t) : e.get(t)), he = (t, e, n) => e.has(t) ? hi("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n), pe = (t, e, n, i) => (pi(t, e, "write to private field"), e.set(t, n), n), ut, ht, pt, gt, ft, mt, _t, yt;
function R(t) {
  return !!t && t.break === !0;
}
function St(t) {
  return Math.min(1, Math.max(0, t));
}
function en(t) {
  if (!t) return null;
  const e = t.replace("#", "").trim();
  if (e.length !== 6) return null;
  const n = parseInt(e.slice(0, 2), 16), i = parseInt(e.slice(2, 4), 16), s = parseInt(e.slice(4, 6), 16);
  return [n, i, s].some((r) => Number.isNaN(r)) ? null : { r: n, g: i, b: s };
}
function tn(t) {
  if (!t || typeof t != "object") return null;
  const e = {};
  return typeof t.bg == "string" && t.bg.trim() && (e.bg = t.bg.trim()), typeof t.color == "string" && t.color.trim() && (e.color = t.color.trim()), typeof t.border == "string" && t.border.trim() && (e.border = t.border.trim()), typeof t.bg_alpha == "number" && !Number.isNaN(t.bg_alpha) && (e.bg_alpha = St(t.bg_alpha)), Object.keys(e).length ? e : null;
}
function Kn(t, e) {
  return (Array.isArray(t) ? t : []).map((n) => {
    if (R(n))
      return { break: !0, time: (n.time ?? "").toString(), label: (n.label ?? "Pause").toString() };
    const i = Array.isArray(n?.cells) ? n.cells : [], s = Array.from({ length: e.length }, (g, m) => (i[m] ?? "").toString()), r = Array.isArray(n?.cell_styles) ? n.cell_styles : [], a = Array.from({ length: e.length }, (g, m) => tn(r[m])), o = Array.isArray(n?.cell_times) ? Array.from({ length: e.length }, (g, m) => fi(n.cell_times[m])) : [], l = (n?.time ?? "").toString(), d = Be(l), h = (n?.start ?? "").toString().trim(), u = (n?.end ?? "").toString().trim(), p = {
      time: l,
      start: h || d.start || void 0,
      end: u || d.end || void 0,
      cells: s
    };
    return p.subject_changes = _i(n?.subject_changes), a.some((g) => !!g) && (p.cell_styles = a), o.some((g) => !!g) && (p.cell_times = o), p;
  });
}
function gi(t) {
  if (!t?.bg) return null;
  const e = t.bg.trim();
  if (e.startsWith("rgba(") || e.startsWith("rgb(") || e.startsWith("var(")) return e;
  const n = en(e);
  if (!n) return e;
  const i = typeof t.bg_alpha == "number" ? St(t.bg_alpha) : 0.18;
  return `rgba(${n.r}, ${n.g}, ${n.b}, ${i})`;
}
function Wt(t, e = "#2196f3", n = 1) {
  const i = String(t ?? "").trim();
  if (i.toLowerCase() === "transparent") return { hex: e, alpha: 0 };
  const s = i.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (s) {
    const a = s[1].length === 3 ? [...s[1]].map((o) => o + o).join("") : s[1];
    return { hex: "#" + a.slice(0, 6), alpha: a.length === 8 ? parseInt(a.slice(6), 16) / 255 : n };
  }
  const r = i.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  return r ? {
    hex: "#" + r.slice(1, 4).map((a) => Math.min(255, Number(a)).toString(16).padStart(2, "0")).join(""),
    alpha: r[4] == null ? 1 : St(Number(r[4]))
  } : { hex: e, alpha: n };
}
function Cs(t, e) {
  const n = [], i = gi(t);
  return i && n.push(`background:${i}`), t?.color && n.push(`color:${t.color}`), n.push(`border:${t?.border ?? e}`), n.join(";") + ";";
}
function Un(t, e) {
  const n = (t ?? "").toString().trim();
  if (!n) return `rgba(0,0,0,${e})`;
  if (n.startsWith("rgba(") || n.startsWith("rgb(") || n.startsWith("var(")) return n;
  if (n.startsWith("#")) {
    const i = en(n);
    return i ? `rgba(${i.r}, ${i.g}, ${i.b}, ${St(e)})` : n;
  }
  return n;
}
function Be(t) {
  return Yn(t);
}
function fi(t) {
  if (t == null) return null;
  if (typeof t == "string") {
    const r = t.trim(), a = Be(r);
    return r ? { time: r, start: a.start, end: a.end } : null;
  }
  if (typeof t != "object") return null;
  const e = (t.time ?? "").toString().trim(), n = Be(e), i = (t.start ?? "").toString().trim() || n.start, s = (t.end ?? "").toString().trim() || n.end;
  return e || i || s ? { time: e || (i && s ? `${i}-${s}` : ""), start: i || void 0, end: s || void 0 } : null;
}
function Vt(t) {
  return (t ?? "").toString().trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, "");
}
function js(t) {
  switch (t) {
    case 1:
      return ["mo", "mon", "monday", "montag"];
    case 2:
      return ["di", "die", "tue", "tues", "tuesday", "dienstag"];
    case 3:
      return ["mi", "wed", "wednesday", "mittwoch"];
    case 4:
      return ["do", "thu", "thur", "thurs", "thursday", "donnerstag"];
    case 5:
      return ["fr", "fri", "friday", "freitag"];
    case 6:
      return ["sa", "sat", "saturday", "samstag"];
    case 0:
      return ["so", "sun", "sunday", "sonntag"];
    default:
      return [];
  }
}
function In(t) {
  const e = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())), n = e.getUTCDay() === 0 ? 7 : e.getUTCDay();
  e.setUTCDate(e.getUTCDate() + 4 - n);
  const i = e.getUTCFullYear(), s = new Date(Date.UTC(i, 0, 4)), r = s.getUTCDay() === 0 ? 7 : s.getUTCDay(), a = new Date(s);
  a.setUTCDate(s.getUTCDate() + (4 - r));
  const o = e.getTime() - a.getTime();
  return { isoWeek: 1 + Math.round(o / (10080 * 60 * 1e3)), isoYear: i };
}
function Vn(t) {
  const e = (t ?? "").toString().trim().toUpperCase();
  return e === "A" || e === "B" ? e : null;
}
function G(t) {
  const e = (t ?? "").toString().trim();
  return !e || e === "-" || e === "–" || e === "—";
}
function xe(t) {
  return t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function bt(t) {
  const e = Array.isArray(t) ? t : [], n = /* @__PURE__ */ new Map();
  for (const i of e) {
    if (typeof i != "string") continue;
    const s = i.trim().replace(/\s+/g, " ");
    s && n.set(xe(s), s);
  }
  return [...n.values()];
}
function mi(t) {
  return t.trim().split(/\r?\n/, 1)[0].trim();
}
function _i(t) {
  const e = {};
  for (const n of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]) {
    if (!Array.isArray(t?.[n])) continue;
    const i = t[n].filter((s) => typeof s?.current == "string" && typeof s?.original == "string" && s.current.trim() && s.original.trim()).map((s) => ({ current: s.current, original: s.original }));
    i.length && (e[n] = i);
  }
  return e;
}
function Es(t, e) {
  if (!e?.length) return t;
  const n = new Set(e.map(xe));
  return t.split(/\r?\n\s*\r?\n/).filter((i) => !n.has(xe(mi(i)))).join(`

`).trim();
}
function Ts(t, e, n = (i, s, r) => i?.cells?.[r] ?? "") {
  const i = Array.isArray(t) ? t : [], s = Array.isArray(e) ? e : [];
  let r = -1;
  return i.forEach((a, o) => {
    R(a) || s.some((l, d) => !G(n(a, o, l, d))) && (r = o);
  }), r >= 0 ? i.slice(0, r + 1) : [];
}
function Se(t) {
  const e = (t ?? "").toString().replace(/\r/g, "").split(`
`).map((i) => i.trim()), n = [];
  for (const i of e)
    if (!/^(—|–|-)$/.test(i)) {
      if (!i) {
        n.length && n[n.length - 1] !== "" && n.push("");
        continue;
      }
      n.push(i.replace(/\s+/g, " "));
    }
  for (; n[n.length - 1] === ""; ) n.pop();
  return n.join(`
`);
}
function Ms(t) {
  const e = tn(t);
  if (!e) return "";
  const n = {};
  return e.bg && (n.bg = e.bg, n.bg_alpha = typeof e.bg_alpha == "number" ? e.bg_alpha : 0.18), e.color && (n.color = e.color), e.border && (n.border = e.border), Object.keys(n).length ? JSON.stringify(n) : "";
}
function zs(t, e, n) {
  const i = Array.isArray(t) ? t : [];
  if (e < 0 || e >= i.length || R(i[e])) return { covered: !1, span: 1 };
  const s = (o) => {
    if (o < 0 || o >= i.length || R(i[o])) return null;
    const l = n(i[o], o) ?? {}, d = Se(l.text);
    return G(d) ? null : JSON.stringify([d, Ms(l.style), l.notes ?? [], l.subjectChanges ?? [], l.cellDetails ?? []]);
  }, r = s(e);
  if (!r) return { covered: !1, span: 1 };
  if (s(e - 1) === r) return { covered: !0, span: 0 };
  let a = 1;
  for (; s(e + a) === r; ) a += 1;
  return { covered: !1, span: a };
}
function yi(t) {
  const e = (t ?? "").toString().trim();
  if (!e.startsWith("sensor.")) return "";
  const n = e.slice(7), i = n.match(/^(.+)_woche$/i);
  if (i?.[1]) return `number.${i[1]}_woche_offset`;
  const s = n.match(/^stundenplan_woche_(.+)$/i);
  return s?.[1] ? `number.${s[1]}_woche_offset` : "";
}
function Pt(t) {
  const e = Vt(t);
  return ["mo", "montag", "mon", "monday"].includes(e) ? 1 : ["di", "dienstag", "tue", "tues", "tuesday"].includes(e) ? 2 : ["mi", "mittwoch", "wed", "wednesday"].includes(e) ? 3 : ["do", "donnerstag", "thu", "thurs", "thursday"].includes(e) ? 4 : ["fr", "freitag", "fri", "friday"].includes(e) ? 5 : ["sa", "samstag", "sat", "saturday"].includes(e) ? 6 : ["so", "sonntag", "sun", "sunday"].includes(e) ? 7 : null;
}
const nn = [
  { key: "card_background", variable: "--stundenplan-card-background", label: "Kartenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "header_background", variable: "--stundenplan-header-background", label: "Tabellenkopf & Navigation", theme: "--secondary-background-color", fallback: "#eeeeee" },
  { key: "row_background", variable: "--stundenplan-row-background", label: "Zeilenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "divider_color", variable: "--stundenplan-divider-color", label: "Trennlinien", theme: "--divider-color", fallback: "#e0e0e0" }
], Le = {
  cancelled: { label: "Ausfall", background: "cancelled_background", color: "cancelled_text_color", bg: "#d32f2f", fg: "#ff5252", alpha: 0.2 },
  changed: { label: "Änderung", background: "changed_background", color: "changed_text_color", bg: "#f9a825", fg: "#ffb300", alpha: 0.18 }
};
function ie(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}]/.test(e) && CSS.supports("color", e) ? e : "";
}
function bi(t) {
  const e = {};
  for (const { background: n, color: i } of Object.values(Le))
    for (const s of [n, i]) {
      const r = ie(t[s]);
      r && (e[s] = r.toLowerCase() === "transparent" ? "transparent" : r);
    }
  return e;
}
function wi(t) {
  return /^(Entfällt:\s*)(\S.*)$/iu.exec(t);
}
function vi(t, e) {
  const n = t.trim().split(/\r?\n/, 1)[0];
  return wi(n) ? "cancelled" : /\s*\(geändert\)$/iu.test(n) || e.some((i) => Se(i.current) === Se(t)) ? "changed" : null;
}
function Fs(t, e, n, i) {
  if (!Object.values(Le).some(({ background: d, color: h }) => i[d] || i[h])) return { style: n, colors: {} };
  const s = new Set(t.split(/\n\s*\n/).map((d) => vi(d, e)).filter(Boolean)), r = s.has("cancelled") ? "cancelled" : s.has("changed") ? "changed" : null;
  if (!r) return { style: n, colors: {} };
  const a = {};
  for (const d of s) {
    const h = i[Le[d].color];
    h && (a[d] = h);
  }
  const o = i[Le[r].background], l = { ...n };
  return o === "transparent" ? delete l.bg : o && Object.assign(l, { bg: o, bg_alpha: 1 }), Object.keys(a).length && n?.color && (a[r] ?? (a[r] = ie(n.color)), delete l.color), { style: l, colors: a };
}
function Jn(t) {
  const e = ie(t.color), n = ie(t.background);
  return `${e ? `color:${e};` : ""}${n ? `background-color:${n};` : ""}`;
}
function Jt(t) {
  const e = {};
  for (const { key: n } of nn) {
    const i = ie(t[n]);
    i && (e[n] = i);
  }
  return e;
}
const Fe = [
  { key: "font_size_subject", variable: "--stundenplan-font-size-subject", label: "Fächer (px)", min: 8, max: 64 },
  { key: "font_size_time", variable: "--stundenplan-font-size-time", label: "Stunden & Uhrzeiten (px)", min: 8, max: 64 },
  { key: "font_size_header", variable: "--stundenplan-font-size-header", label: "Wochentage / Tabellenkopf (px)", min: 8, max: 64 },
  { key: "font_size_details", variable: "--stundenplan-font-size-details", label: "Raum, Lehrer & Hinweise (px)", min: 8, max: 64 },
  { key: "row_height", variable: "--stundenplan-row-height", label: "Mindesthöhe der Stundenzeilen (px)", min: 24, max: 240 },
  { key: "header_table_gap", variable: "--stundenplan-header-table-gap", label: "Abstand Kopfzeile / Tabelle (px)", min: 0, max: 64 },
  { key: "font_size_title_compact", variable: "--stundenplan-font-size-title-compact", label: "Titelgröße kompakt (px)", min: 8, max: 64 }
];
function Zt(t) {
  const e = {};
  for (const { key: n, min: i, max: s } of Fe) {
    const r = t[n];
    if (typeof r != "number" && typeof r != "string" || String(r).trim() === "") continue;
    const a = Number(r);
    Number.isFinite(a) && (a > 0 || i === 0 && a === 0) && (e[n] = Math.max(i, Math.min(s, a)));
  }
  return e;
}
var Ie;
const ae = (Ie = class extends Re {
  constructor() {
    super(...arguments), he(this, ut), he(this, ht), he(this, pt, []), he(this, gt, !1), he(this, ft, ""), he(this, mt, null), he(this, _t, "idle"), he(this, yt, ""), this._jsonUrlLast = "", this._lastWatchSig = null, this._lastWeekOffset = null, this._uiViewMode = null, this._uiPopupOpen = !1;
  }
  getGridOptions() {
    return { columns: "full" };
  }
  syncCalendar() {
    this.syncTimetable(), this._calendar ?? (this._calendar = new Ln(() => this.requestUpdate())), this.isConnected && this._calendar.update(this.hass, T(this.config?.source_type) ? "" : this.config?.calendar_entity ?? ""), this._holidays ?? (this._holidays = new Ui(() => this.requestUpdate())), this.isConnected && this.config && this._holidays.update(
      this.hass,
      this.config.holiday_calendar_entity ?? "",
      this.getHolidayDates(this.config),
      this.config.holiday_extra_titles
    );
  }
  getColumnDates(t, e = null) {
    if (e?.length) return e;
    const n = this.hasTimetableView(t) || this.autoWeekend(t) ? null : this.getHeaderDaysFromEntity(t), i = n && n.length >= (t.days?.length ?? 0) ? n : null, s = this.mondayOfWeek(this.getBaseDate(t));
    return (t.days ?? []).map((r) => {
      const a = Pt(r);
      if (!a) return null;
      if (i) return i.find((l) => (l.getDay() || 7) === a) ?? null;
      const o = new Date(s);
      return o.setDate(o.getDate() + a - 1), o;
    });
  }
  getHolidayDates(t) {
    const e = t.source_type ?? "manual", n = T(e) || !!t.week_offset_entity && (e === "entity" || e === "sensor" && t.week_mode !== "off"), i = (this._uiViewMode ?? t.view_mode) === "rolling" && (!n || (this.getWeekOffsetValue(t) ?? 0) === 0), s = this.getColumnDates(t, i ? this.getRollingVisibleSlots(t, t.days_ahead ?? 0).map((r) => r.date) : null);
    return this._uiPopupOpen ? [...s, ...this.getColumnDates(t)] : s;
  }
  collectDatedEntries(t) {
    const e = vt({ ...t, dated_entries: [...t.dated_entries ?? [], ...this._calendar?.entries ?? []] }, this.hass);
    return e.warnings.push(...this._calendar?.displayWarnings(!!L(this)) ?? []), e;
  }
  timetableEntity(t) {
    return ["entity", "sensor"].includes(t?.source_type) ? (t.source_type === "entity" ? t.source_entity_integration || t.source_entity : t.source_entity_legacy || t.source_entity) ?? "" : "";
  }
  hasTimetableView(t) {
    return t?.week_mode !== "off" && (t?.source_entity_a || t?.source_entity_b) ? !1 : this.hass?.states?.[this.timetableEntity(t)]?.attributes?.view_service === 1;
  }
  autoWeekend(t) {
    return (this.getWeekOffsetValue(t) ?? 0) === 0 ? Ji(t.weekend_switch) : 0;
  }
  syncTimetable() {
    if (!this.config || !this.isConnected) return;
    const t = this.config.source_type === "family";
    if (!t && this._family && (this._family.reset(), this._family = null, this._familyOffset = 0), (t || !this.hasTimetableView(this.config)) && (this._timetable && (this._timetable.reset(), this._timetable = null), !t))
      return;
    let e = this.getHolidayDates(this.config);
    if ((this._uiViewMode ?? this.config.view_mode) === "rolling" && !(this.getWeekOffsetValue(this.config) ?? 0)) {
      const n = this.mondayOfWeek(/* @__PURE__ */ new Date());
      e = Array.from({ length: 21 }, (i, s) => {
        const r = new Date(n);
        return r.setDate(r.getDate() + s), r;
      });
    }
    t ? (this._family ?? (this._family = new qi(() => this.requestUpdate())), this._family.update(this.hass, this.config.family_members, e)) : (this._timetable ?? (this._timetable = new ei(() => {
      this.recomputeRows(), this.requestUpdate();
    })), this._timetable.update(this.hass, this.timetableEntity(this.config), e));
  }
  familyTable(t, e) {
    const n = { days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], source_time_key: "time" }, i = t.source_type === "family_json" ? ni(this.hass, t) : this._family?.views;
    return Qi(t.family_members, e, i, (s) => this.buildRowsFromArray(n, s));
  }
  timetableRows(t) {
    const e = this._timetable?.data, n = /* @__PURE__ */ new Map(), i = new Set(this.getHolidayDates(t).filter(Boolean).map(Ae));
    for (const [s, r] of Object.entries(e?.weeks ?? {}))
      if (i.has(s))
        for (const a of this.buildRowsFromArray(t, r) ?? []) n.set(Bt(a), a);
    return [...n.values()].sort((s, r) => (s.start ?? s.time).localeCompare(r.start ?? r.time));
  }
  viewWarning(t, e) {
    if (this.hasTimetableView(t)) {
      if (!this._timetable?.data) return this._timetable?.error || "Stundenplandaten für diese Ansicht werden geladen.";
      if (e.some((n) => n && !this._timetable.data.loaded_days.includes(A(n))))
        return "Für einen Teil dieser Ansicht liegen noch keine aktuellen Stundenplandaten vor.";
    } else if (this.timetableEntity(t)) {
      const n = this.getHeaderDaysFromEntity(t);
      if (n && e.some((i) => i && !n.some((s) => A(s) === A(i))))
        return "Die Datenquelle liefert diese Tage noch nicht. Bitte die Datenwoche auswählen oder die Suite aktualisieren.";
    }
    return "";
  }
  get hass() {
    return ue(this, ut);
  }
  set hass(t) {
    pe(this, ut, t);
    try {
      const e = this.config;
      if ((e?.source_type ?? "manual").toString() === "entity") {
        try {
          const l = (e?.view_mode ?? "week").toString(), d = Number(e?.days_ahead), h = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0;
          if (l === "rolling" && h === 0 && !this.hasTimetableView(e)) {
            const u = ((e?.week_offset_entity ?? "") + "").toString().trim();
            if (u && t?.states?.[u]) {
              const p = Number(t.states[u].state);
              Number.isFinite(p) && p !== 0 && (t.callService("number", "set_value", { entity_id: u, value: 0 }).catch?.(() => {
              }), window.setTimeout(() => {
                try {
                  const g = ((e?.source_entity_integration ?? e?.source_entity ?? "") + "").toString().trim();
                  g && this.hass?.callService("homeassistant", "update_entity", { entity_id: g });
                } catch {
                }
              }, 400));
            }
          }
        } catch {
        }
        const i = ((e?.source_entity_integration ?? e?.source_entity ?? "") + "").toString().trim(), s = t, a = (i ? s?.states?.[i] : void 0)?.attributes ?? {}, o = a?.no_plan === !0 || Array.isArray(a?.rows_table_json) && a.rows_table_json.length === 0 || Array.isArray(a?.rows_json) && a.rows_json.length === 0;
        if (i && o && !this.hasTimetableView(e)) {
          let l = ((e?.week_offset_entity ?? "") + "").toString().trim();
          l || (l = i.replace(/^sensor\./, "number.") + "_offset");
          const d = l && s?.states && l in s.states, h = i + "|" + l;
          if (d && this.__autokickSig !== h) {
            this.__autokickSig = h;
            const u = s.states[l]?.state, p = Number(u), g = Number.isFinite(p) ? p : 0;
            s.callService("number", "set_value", { entity_id: l, value: g }).catch?.(() => {
            }), window.setTimeout(() => {
              try {
                this.hass?.callService("homeassistant", "update_entity", { entity_id: i });
              } catch {
              }
            }, 600);
          }
        }
      }
    } catch {
    }
  }
  get config() {
    return ue(this, ht);
  }
  set config(t) {
    pe(this, ht, t);
  }
  get _rowsCache() {
    return ue(this, pt);
  }
  set _rowsCache(t) {
    pe(this, pt, t);
  }
  get _noData() {
    return ue(this, gt);
  }
  set _noData(t) {
    pe(this, gt, t);
  }
  get _noDataMsg() {
    return ue(this, ft);
  }
  set _noDataMsg(t) {
    pe(this, ft, t);
  }
  get _jsonRows() {
    return ue(this, mt);
  }
  set _jsonRows(t) {
    pe(this, mt, t);
  }
  get _jsonStatus() {
    return ue(this, _t);
  }
  set _jsonStatus(t) {
    pe(this, _t, t);
  }
  get _jsonError() {
    return ue(this, yt);
  }
  set _jsonError(t) {
    pe(this, yt, t);
  }
  getWatchedEntities(t) {
    const e = /* @__PURE__ */ new Set(), n = (i) => {
      const s = (i ?? "").toString().trim();
      s && e.add(s);
    };
    return T(t.source_type) ? (t.family_members.forEach((i) => n(i.entity)), Array.from(e)) : (n(t.dated_entries_entity), n(t.week_offset_entity), n(t.source_entity), n(t.source_entity_integration), n(t.source_entity_legacy), n(t.source_entity_a), n(t.source_entity_b), n(t.week_map_entity), Array.from(e));
  }
  getEntitySig(t) {
    const e = this.hass?.states?.[t];
    if (!e) return `${t}:<missing>`;
    const n = e.last_updated ?? "", i = e.last_changed ?? "", s = e.state ?? "", r = e.attributes ?? {}, a = r.plan ?? r.rows ?? r.rows_table ?? r.rows_json ?? r.rows_ha, o = Array.isArray(a) || typeof a == "string" ? a.length : 0;
    return `${t}|${n}|${i}|${s}|rowsLen=${o}`;
  }
  computeWatchSig(t) {
    const e = this.getWatchedEntities(t).map((s) => this.getEntitySig(s)), n = t.week_mode !== "off" ? this.getActiveWeek(t) : "off", i = this.getWeekOffsetValue(t);
    return `week=${n}|off=${i ?? "null"}::` + e.join("::");
  }
  recomputeRowsIfWatchedChanged() {
    if (!this.config) return;
    const t = this.computeWatchSig(this.config);
    t !== this._lastWatchSig && (this._lastWatchSig = t, this.recomputeRows());
  }
  getWeekOffsetValue(t) {
    if (T(t.source_type)) return this._familyOffset ?? 0;
    const e = (t.week_offset_entity ?? "").trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const n = this.hass.states[e], i = (t.week_offset_attribute ?? "").trim(), s = i ? n.attributes?.[i] : n.state, r = Number(s);
    return Number.isFinite(r) ? r : null;
  }
  async setWeekOffset(t, e) {
    if (T(t.source_type)) {
      this._familyOffset = Math.max(-1, Math.min(1, e)), this.requestUpdate();
      return;
    }
    const n = (t.week_offset_entity ?? "").trim();
    if (!n) return;
    const i = this.hass?.states?.[n], s = i?.attributes?.min, r = i?.attributes?.max, a = Number.isFinite(Number(s)) ? Number(s) : -52, o = Number.isFinite(Number(r)) ? Number(r) : 52;
    let l = e;
    l = Math.max(a, l), l = Math.min(o, l), await this.hass.callService("number", "set_value", { entity_id: n, value: l });
  }
  connectedCallback() {
    this.syncCalendar(), super.connectedCallback(), this._tick = window.setInterval(() => {
      this.syncCalendar(), this.hasTimetableView(this.config) && this.recomputeRows(), this.requestUpdate();
    }, 3e4);
  }
  disconnectedCallback() {
    this._family?.reset(), this._timetable?.reset(), this._calendar?.reset(), this._holidays?.reset(), super.disconnectedCallback(), this._tick && window.clearInterval(this._tick), this._tick = void 0;
  }
  updated(t) {
    if (this.syncCalendar(), super.updated(t), t.has("config")) {
      this.recomputeRows(), this._lastWatchSig = null;
      return;
    }
    if (t.has("hass")) {
      if (this.config) {
        const e = this.getWeekOffsetValue(this.config);
        e !== this._lastWeekOffset && (this._lastWeekOffset = e);
      }
      this.recomputeRowsIfWatchedChanged();
    }
  }
  static getStubConfig() {
    return {
      type: "custom:stundenplan-card",
      title: "Mein Stundenplan",
      show_title: !0,
      title_font_size: 20,
      title_font_family: "",
      show_header_date: !0,
      show_time_column: !0,
      show_week_navigation: !0,
      trim_empty_rows: !1,
      hidden_subjects: [],
      subject_aliases: [],
      show_subject_label: !1,
      strike_cancelled_subject: !1,
      subject_colors: [],
      merge_double_lessons: !1,
      equal_column_widths: !1,
      days: ["Mo", "Di", "Mi", "Do", "Fr"],
      view_mode: "week",
      display_mode: "default",
      days_ahead: 0,
      rolling_switch_mode: "midnight",
      rolling_week_only: !1,
      weekend_switch: "off",
      rolling_switch_time: "",
      tap_action: { action: "none" },
      highlight_today: !0,
      highlight_current: !0,
      highlight_breaks: !1,
      free_only_column_highlight: !0,
      highlight_today_color: "rgba(0, 150, 255, 0.12)",
      highlight_current_color: "rgba(76, 175, 80, 0.18)",
      highlight_current_text: !1,
      highlight_current_text_color: "#ff1744",
      highlight_current_time_text: !1,
      highlight_current_time_text_color: "#ff9100",
      source_entity: "",
      source_entity_integration: "",
      source_entity_legacy: "",
      source_attribute: "rows_table",
      source_time_key: "time",
      source_type: "manual",
      json_url: "",
      no_data_text: "Keine Daten für diesen Zeitraum (Ferien/Feiertag).",
      week_offset_entity: "",
      week_offset_attribute: "",
      week_mode: "off",
      week_a_is_even_kw: !0,
      week_map_entity: "",
      week_map_attribute: "",
      source_entity_a: "",
      source_attribute_a: "",
      source_entity_b: "",
      source_attribute_b: "",
      filter_main_only: !0,
      filter_allow_prefixes: [],
      filter_exclude: [],
      rows: [],
      rows_b: []
    };
  }
  static getConfigElement() {
    return document.createElement("stundenplan-card-editor");
  }
  setConfig(t) {
    const e = Ie.getStubConfig(), n = ((t?.type ?? e.type) + "").toString();
    if (!(n === "custom:stundenplan-card" || n === "stundenplan-card")) {
      this.config = this.normalizeConfig(e), this.recomputeRows();
      return;
    }
    (this.config?.source_type !== t.source_type || t.show_week_navigation === !1) && (this._familyOffset = 0), this.config = this.normalizeConfig({ ...e, ...t, type: n }), this.recomputeRows(), this._lastWatchSig = null;
  }
  getCardSize() {
    const t = this.config?.rows?.length ?? 3;
    return Math.max(3, t);
  }
  normalizeTapAction(t) {
    const e = typeof t == "object" && t ? t : {}, n = ((e.action ?? "none") + "").toString().trim();
    return {
      action: n === "toggle_view" || n === "popup_week" || n === "navigate" || n === "url" || n === "more-info" ? n : "none",
      navigation_path: (e.navigation_path ?? "").toString(),
      url_path: (e.url_path ?? "").toString(),
      entity: (e.entity ?? "").toString(),
      target: (e.target ?? "").toString()
    };
  }
  normalizeConfig(t) {
    const e = Ie.getStubConfig(), n = Array.isArray(t.days) && t.days.length ? t.days.map((_) => (_ ?? "").toString()) : ["Mo", "Di", "Mi", "Do", "Fr"], i = Kn(t.rows, n), s = Kn(t.rows_b, n), r = ((t.view_mode ?? "week") + "").toString().trim(), a = r === "rolling" ? "rolling" : "week", o = ((t.display_mode ?? "default") + "").toString().trim(), l = o === "compact" ? "compact" : "default", d = Number(t.days_ahead), h = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0, u = ((t.rolling_switch_mode ?? e.rolling_switch_mode ?? "midnight") + "").toString().trim(), p = u === "after_last_lesson" || u === "fixed_time" ? u : "midnight", g = ((t.rolling_switch_time ?? e.rolling_switch_time ?? "") + "").toString().trim(), m = ((t.week_mode ?? e.week_mode) + "").toString().trim(), f = m === "kw_parity" || m === "week_map" || m === "off" ? m : "off", v = (() => {
      const _ = ((t.source_type ?? "") + "").toString().trim();
      if (_ === "manual" || _ === "entity" || _ === "json" || _ === "sensor" || T(_)) return _;
      const $ = ((t.source_entity ?? e.source_entity) + "").toString().trim();
      if ($) {
        const x = ((t.source_attribute ?? "") + "").toString().trim(), D = ((t.source_time_key ?? "") + "").toString().trim();
        return !(/_woche$/i.test($) && (x === "" || x === "rows_table") && (D === "" || D === "time")) && (x || D) ? "legacy" : "entity";
      }
      return "manual";
    })(), b = (t.source_entity ?? e.source_entity).toString().trim(), j = (t.source_entity_integration ?? "").toString().trim(), z = (t.source_entity_legacy ?? "").toString().trim(), N = v === "sensor" ? z || b : v === "entity" && j || b, k = (t.week_offset_entity ?? "").toString().trim() || yi(N);
    return {
      type: (t.type ?? e.type).toString(),
      title: (t.title ?? e.title).toString(),
      show_title: t.show_title ?? e.show_title,
      title_font_size: Number.isFinite(Number(t.title_font_size)) ? Math.max(0, Math.min(40, Number(t.title_font_size))) : e.title_font_size,
      title_font_family: (t.title_font_family ?? e.title_font_family ?? "").toString(),
      ...Zt(t),
      ...Jt(t),
      ...bi(t),
      show_header_date: t.show_header_date ?? e.show_header_date,
      show_time_column: t.show_time_column ?? e.show_time_column,
      show_week_navigation: t.show_week_navigation ?? e.show_week_navigation,
      trim_empty_rows: t.trim_empty_rows ?? e.trim_empty_rows,
      hidden_subjects: bt(t.hidden_subjects),
      subject_aliases: si(t.subject_aliases),
      show_subject_label: Y(t.show_subject_label, !1),
      strike_cancelled_subject: Y(t.strike_cancelled_subject, !1),
      subject_colors: Qn(t.subject_colors),
      dated_entries: Array.isArray(t.dated_entries) ? t.dated_entries : [],
      ...T(v) || Array.isArray(t.family_notes) ? { family_notes: Array.isArray(t.family_notes) ? t.family_notes : [] } : {},
      show_upcoming_notes: Y(t.show_upcoming_notes, !1),
      dated_entries_entity: typeof t.dated_entries_entity == "string" ? t.dated_entries_entity.trim() : "",
      calendar_entity: typeof t.calendar_entity == "string" ? t.calendar_entity.trim() : "",
      holiday_calendar_entity: typeof t.holiday_calendar_entity == "string" ? t.holiday_calendar_entity.trim() : "",
      holiday_extra_titles: Qe(t.holiday_extra_titles),
      dated_entries_attribute: typeof t.dated_entries_attribute == "string" && t.dated_entries_attribute.trim() || "entries",
      merge_double_lessons: t.merge_double_lessons ?? e.merge_double_lessons,
      equal_column_widths: t.equal_column_widths ?? e.equal_column_widths,
      days: n,
      view_mode: a,
      display_mode: l,
      days_ahead: h,
      rolling_switch_mode: p,
      rolling_week_only: t.rolling_week_only === !0,
      weekend_switch: ["saturday", "sunday"].includes(t.weekend_switch) ? t.weekend_switch : "off",
      rolling_switch_time: g,
      tap_action: this.normalizeTapAction(t.tap_action ?? e.tap_action),
      highlight_today: t.highlight_today ?? e.highlight_today,
      highlight_current: t.highlight_current ?? e.highlight_current,
      highlight_breaks: t.highlight_breaks ?? e.highlight_breaks,
      free_only_column_highlight: t.free_only_column_highlight ?? e.free_only_column_highlight,
      highlight_today_color: (t.highlight_today_color ?? e.highlight_today_color).toString(),
      highlight_current_color: (t.highlight_current_color ?? e.highlight_current_color).toString(),
      highlight_current_text: t.highlight_current_text ?? e.highlight_current_text,
      highlight_current_text_color: (t.highlight_current_text_color ?? e.highlight_current_text_color).toString(),
      highlight_current_time_text: t.highlight_current_time_text ?? e.highlight_current_time_text,
      highlight_current_time_text_color: (t.highlight_current_time_text_color ?? e.highlight_current_time_text_color).toString(),
      source_entity: N,
      source_entity_integration: j || "",
      source_entity_legacy: z || "",
      source_attribute: v === "entity" ? "rows_table" : ((t.source_attribute ?? e.source_attribute ?? "plan") + "").toString(),
      source_time_key: v === "entity" ? "time" : ((t.source_time_key ?? e.source_time_key ?? "Stunde") + "").toString(),
      source_type: v,
      ...T(v) || Array.isArray(t.family_members) ? { family_members: Kt(t.family_members) } : {},
      ...v === "family_json" || t.family_json ? { family_json: ze(t.family_json) } : {},
      json_url: (t.json_url ?? "").toString(),
      week_offset_entity: k,
      week_offset_attribute: (t.week_offset_attribute ?? "").toString(),
      week_mode: f,
      week_a_is_even_kw: t.week_a_is_even_kw ?? e.week_a_is_even_kw,
      week_map_entity: (t.week_map_entity ?? e.week_map_entity).toString(),
      week_map_attribute: (t.week_map_attribute ?? e.week_map_attribute).toString(),
      source_entity_a: (t.source_entity_a ?? e.source_entity_a).toString(),
      source_attribute_a: (t.source_attribute_a ?? e.source_attribute_a).toString(),
      source_entity_b: (t.source_entity_b ?? e.source_entity_b).toString(),
      source_attribute_b: (t.source_attribute_b ?? e.source_attribute_b).toString(),
      filter_main_only: t.filter_main_only ?? !0,
      filter_allow_prefixes: Array.isArray(t.filter_allow_prefixes) ? t.filter_allow_prefixes.map(String) : [],
      filter_exclude: Array.isArray(t.filter_exclude) ? t.filter_exclude.map(String) : [],
      rows: i,
      rows_b: s
    };
  }
  getTodayIndex(t, e) {
    const n = /* @__PURE__ */ new Date(), i = `${n.getFullYear()}${String(n.getMonth() + 1).padStart(2, "0")}${String(n.getDate()).padStart(2, "0")}`;
    if (Array.isArray(e) && e.length) {
      const l = e.map((d) => {
        if (d instanceof Date && !Number.isNaN(d.getTime()))
          return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
        const h = (d ?? "").toString().trim(), u = h.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return u ? `${u[1]}${u[2]}${u[3]}` : h;
      }).indexOf(i);
      return l >= 0 ? l : -1;
    }
    const s = n.getDay(), r = new Set(js(s).map(Vt));
    if (!r.size) return -1;
    const a = (t ?? []).map((o) => Vt(o));
    for (let o = 0; o < a.length; o++) if (r.has(a[o])) return o;
    return -1;
  }
  toMinutes(t) {
    if (!t) return null;
    const [e, n] = t.split(":").map((i) => Number(i));
    return [e, n].some((i) => Number.isNaN(i)) ? null : e * 60 + n;
  }
  isNowBetween(t, e) {
    const n = this.toMinutes(t), i = this.toMinutes(e);
    if (n == null || i == null) return !1;
    const s = /* @__PURE__ */ new Date(), r = s.getHours() * 60 + s.getMinutes();
    return r >= n && r < i;
  }
  parseAnyJson(t) {
    if (t == null) return null;
    if (typeof t == "string") {
      const e = t.trim();
      if (!e) return null;
      try {
        return JSON.parse(e);
      } catch {
        return null;
      }
    }
    return t;
  }
  readEntityJson(t, e) {
    const n = (t ?? "").toString().trim();
    if (!n || !this.hass?.states?.[n]) return null;
    const i = this.hass.states[n], s = (e ?? "").toString().trim(), r = s ? i.attributes?.[s] : i.state;
    return this.parseAnyJson(r);
  }
  buildRowsFromArray(t, e) {
    if (!Array.isArray(e)) return null;
    const n = t.days ?? [], i = (t.source_time_key ?? "time").toString().trim(), s = "Stunde", r = "time", a = e.map((o) => {
      if (o?.break === !0)
        return {
          break: !0,
          time: (o?.time ?? o?.[i] ?? o?.[s] ?? o?.[r] ?? "").toString(),
          label: (o.label ?? "Pause").toString()
        };
      const l = (o?.time ?? o?.[i] ?? o?.[s] ?? o?.[r] ?? "").toString(), d = Be(l), h = Array.isArray(o?.cells) ? Array.from({ length: n.length }, (b, j) => (o?.cells?.[j] ?? "").toString()) : Array.from({ length: n.length }, (b, j) => {
        const z = (n[j] ?? "").toString();
        return (o?.[z] ?? "").toString();
      }), u = Array.isArray(o?.cell_styles) ? Array.from({ length: n.length }, (b, j) => tn(o?.cell_styles?.[j])) : [], p = Array.isArray(o?.cell_times) ? Array.from({ length: n.length }, (b, j) => fi(o.cell_times[j])) : [], g = (o?.start ?? "").toString().trim() || d.start, m = (o?.end ?? "").toString().trim() || d.end, f = { time: l, start: g || void 0, end: m || void 0, cells: h };
      f.subject_changes = _i(o?.subject_changes);
      const v = Xi(o?.cell_details);
      return Object.keys(v).length && (f.cell_details = v), u.some((b) => !!b) && (f.cell_styles = u), p.some((b) => !!b) && (f.cell_times = p), f;
    });
    return a.length ? a : null;
  }
  getRowsFromEntity(t, e, n) {
    let i = this.readEntityJson(e, n);
    if (i == null && n && (n + "").toString().trim() && (n + "").toString().trim() !== "plan" && (i = this.readEntityJson(e, "plan")), i == null && (i = this.readEntityJson(e, "rows_ha")), i == null && (i = this.readEntityJson(e, "rows")), i == null && (i = this.readEntityJson(e, "rows_table")), i == null && (i = this.readEntityJson(e, "rows_json")), i && typeof i == "object" && !Array.isArray(i)) {
      const s = i.plan, r = i.rows;
      Array.isArray(s) ? i = s : Array.isArray(r) && (i = r);
    }
    return Array.isArray(i) ? this.buildRowsFromArray(t, i) : null;
  }
  async loadJsonRows(t, e) {
    const n = (e ?? "").toString().trim();
    if (!n) {
      this._jsonRows = null, this._jsonStatus = "idle", this._jsonError = "";
      return;
    }
    this._jsonStatus = "loading", this._jsonError = "";
    try {
      const i = await fetch(n, { cache: "no-store" });
      if (!i.ok) throw new Error(`HTTP ${i.status}`);
      const s = await i.json(), r = Array.isArray(s) ? s : Array.isArray(s?.rows) ? s.rows : null, a = r ? this.buildRowsFromArray(t, r) : null;
      this._jsonRows = a ?? [], this._jsonStatus = "ok";
    } catch (i) {
      this._jsonRows = [], this._jsonStatus = "error", this._jsonError = (i?.message ?? "JSON konnte nicht geladen werden").toString();
    } finally {
      this.requestUpdate();
    }
  }
  ensureJsonLoaded(t) {
    const e = (t.json_url ?? "").toString().trim();
    e === this._jsonUrlLast && this._jsonStatus !== "error" || (e !== this._jsonUrlLast && (this._jsonUrlLast = e, this._jsonRows = null, this._jsonStatus = "idle", this._jsonError = ""), this._jsonStatus === "idle" && e && this.loadJsonRows(t, e));
  }
  weekFromParity(t) {
    return this.weekFromParityAtDate(t, this.getBaseDate(t));
  }
  weekFromParityAtDate(t, e) {
    const { isoWeek: n } = In(e), i = n % 2 === 0, s = !!t.week_a_is_even_kw;
    return i === s ? "A" : "B";
  }
  weekFromMap(t, e = this.getBaseDate(t)) {
    const n = (t.week_map_entity ?? "").toString().trim();
    if (!n) return null;
    const i = (t.week_map_attribute ?? "").toString().trim(), s = this.readEntityJson(n, i);
    if (!s || typeof s != "object") return null;
    const { isoWeek: r, isoYear: a } = In(e), o = String(r), l = String(a);
    if (s?.[l] && typeof s[l] == "object") {
      const h = Vn(s[l][o]);
      if (h) return h;
    }
    return Vn(s?.[o]) || null;
  }
  getActiveWeek(t, e) {
    return t.week_mode !== "kw_parity" && t.week_mode !== "week_map" ? "A" : (t.week_mode === "week_map" ? this.weekFromMap(t, e) : null) ?? (e ? this.weekFromParityAtDate(t, e) : this.weekFromParity(t));
  }
  filterCellText(t, e) {
    return Es((t ?? "").toString().trim(), e.hidden_subjects);
  }
  getDatedCell(t, e, n, i, s) {
    this.timetableEntity(t) && (e = this.getManualRowForDate(t, e, -1, i));
    const r = this.filterCellText(e?.cells?.[n], t);
    if (!s?.length || R(e)) return { text: r, notes: [] };
    if (e?.family_entities) return { text: r, notes: Gi(e, n, i, s) };
    const a = /* @__PURE__ */ new Map(), o = [];
    lt("", e, n, i, s).notes.forEach((l) => a.set(JSON.stringify(l), l));
    for (const l of r.split(/\r?\n\s*\r?\n/)) {
      const d = lt(l, e, n, i, s), h = this.filterCellText(d.text, t);
      h && (o.push(h), d.notes.forEach((u) => a.set(JSON.stringify(u), u)));
    }
    return { text: o.join(`

`), notes: [...a.values()] };
  }
  getTitleStyle(t) {
    const e = [], n = Number(t.title_font_size);
    Number.isFinite(n) && n > 0 && e.push(`font-size:${Math.max(10, Math.min(40, n))}px`);
    const i = (t.title_font_family ?? "").toString().trim();
    return i && e.push(`font-family:${i}`), e.join(";");
  }
  getDatedCellDetails(t, e, n, i, s) {
    const r = e?.cell_details?.[T(t.source_type) ? n : t.days[n]] ?? [];
    return !s?.length || T(t.source_type) ? r : r.map((a) => {
      const o = lt(a.text, e, n, i, s).text, l = o.split(`
`)[0];
      return { ...a, text: o, subject: l, ...l !== a.subject ? { subject_label: "" } : {} };
    });
  }
  getTypographyStyle(t) {
    const e = Zt(t);
    return Fe.filter(({ key: n }) => e[n] != null).map(({ key: n, variable: i }) => `${i}:${e[n]}px`).join(";");
  }
  getAppearanceStyle(t) {
    const e = Jt(t);
    return nn.filter(({ key: n }) => e[n] != null).map(({ key: n, variable: i }) => `${i}:${e[n]}`).join(";");
  }
  fmtYMD(t) {
    return `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}`;
  }
  findConfiguredDayIndexForDate(t, e) {
    const n = t.getDay() === 0 ? 7 : t.getDay();
    return (e ?? []).findIndex((i) => Pt(i) === n);
  }
  isConfiguredSchoolday(t, e) {
    return this.findConfiguredDayIndexForDate(t, e) >= 0;
  }
  nextConfiguredSchoolday(t, e) {
    const n = new Date(t);
    for (let i = 0; i < 14; i++)
      if (n.setDate(n.getDate() + 1), this.isConfiguredSchoolday(n, e)) return n;
    return n;
  }
  getLastLessonEnd(t = this.config, e = /* @__PURE__ */ new Date()) {
    if (T(t?.source_type)) {
      const { rows: i, columns: s } = this.familyTable(t, [e]);
      if (s.some((a) => !a.loaded)) return "";
      let r = "";
      for (const a of i)
        if (!(R(a) || !a.cells.some((o) => !G(this.filterCellText(o, t))))) {
          if (!/^\d\d:\d\d$/.test(a.end)) return "";
          a.end > r && (r = a.end);
        }
      return r;
    }
    if (this.hasTimetableView(t)) {
      const i = this._timetable?.data, s = this.findConfiguredDayIndexForDate(e, t.days);
      if (s < 0 || !i?.loaded_days.includes(A(e))) return "";
      let r = "";
      for (const a of this.buildRowsFromArray(t, i.weeks[Ae(e)] ?? []) ?? []) {
        if (R(a) || G(this.filterCellText(a.cells?.[s], t))) continue;
        const o = a.cell_times?.[s]?.end || a.end;
        if (!/^\d{2}:\d{2}$/.test(o ?? "")) return "";
        o > r && (r = o);
      }
      return r;
    }
    const n = this._rowsCache ?? [];
    if (t?.hidden_subjects?.length) {
      const i = this.collectDatedEntries(t).entries, s = this.findConfiguredDayIndexForDate(e, t.days);
      if (s < 0) return "";
      let r = "";
      for (let a = 0; a < n.length; a++) {
        const o = this.getManualRowForDate(t, n[a], a, e);
        if (R(o) || G(this.getDatedCell(t, o, s, e, i).text)) continue;
        const l = o?.cell_times?.[s]?.end || o?.end;
        if (!/^\d{1,2}:\d{2}$/.test(l ?? "")) return "";
        const [d, h] = l.split(":").map(Number);
        if (d > 23 || h > 59) return "";
        const u = `${String(d).padStart(2, "0")}:${String(h).padStart(2, "0")}`;
        u > r && (r = u);
      }
      return r;
    }
    for (let i = n.length - 1; i >= 0; i--) {
      const s = n[i];
      if (!R(s) && s?.end) return (s.end + "").toString().trim();
    }
    return "";
  }
  shouldAdvanceRollingDay(t, e) {
    if (!this.isConfiguredSchoolday(e, t.days ?? [])) return !0;
    const n = ((t.rolling_switch_mode ?? "midnight") + "").toString();
    if (n === "after_last_lesson") {
      const i = this.getLastLessonEnd(t, e);
      if (!i) return !1;
      const [s, r] = i.split(":").map(Number);
      return Number.isFinite(s) && Number.isFinite(r) ? e.getHours() > s || e.getHours() === s && e.getMinutes() >= r : !1;
    }
    if (n === "fixed_time") {
      const i = ((t.rolling_switch_time ?? "") + "").toString().trim(), [s, r] = i.split(":").map(Number);
      return Number.isFinite(s) && Number.isFinite(r) ? e.getHours() > s || e.getHours() === s && e.getMinutes() >= r : !1;
    }
    return !1;
  }
  getRollingVisibleSlots(t, e, n = /* @__PURE__ */ new Date()) {
    const i = t.days ?? [];
    if (!i.length) return [];
    const s = n;
    let r = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 12, 0, 0, 0);
    this.isConfiguredSchoolday(r, i) ? this.shouldAdvanceRollingDay(t, s) && (r = this.nextConfiguredSchoolday(r, i)) : r = this.nextConfiguredSchoolday(r, i);
    const a = [], o = Math.max(0, Math.min(6, e));
    let l = new Date(r);
    const d = new Date(r);
    d.setDate(r.getDate() + (7 - (r.getDay() || 7))), d.setHours(23, 59, 59, 999);
    for (let h = 0; h <= o && !(t.rolling_week_only && l > d); h++) {
      const u = this.findConfiguredDayIndexForDate(l, i);
      u >= 0 && a.push({ orig: u, date: new Date(l) }), l = this.nextConfiguredSchoolday(l, i);
    }
    return a;
  }
  async handleCardAction(t, e) {
    if (!e || e.defaultPrevented || L(this) || (e.composedPath?.() ?? []).some((s) => s instanceof HTMLElement && (s.closest?.(".offsetInline") || s.closest?.(".btnMini")))) return;
    const i = this.normalizeTapAction(t.tap_action);
    if (!(!i || i.action === "none")) {
      if (i.action === "toggle_view") {
        const s = ((this._uiViewMode ?? t.view_mode ?? "week") + "").toString();
        this._uiViewMode = s === "rolling" ? "week" : "rolling", this.hasTimetableView(t) && this.recomputeRows(), this.requestUpdate();
        return;
      }
      if (i.action === "popup_week") {
        this._uiPopupOpen = !0, this.hasTimetableView(t) && this.recomputeRows(), this.requestUpdate();
        return;
      }
      if (i.action === "navigate") {
        const s = (i.navigation_path ?? "").toString().trim();
        if (!s) return;
        history.pushState(null, "", s), wt(window, "location-changed", { replace: !1 });
        return;
      }
      if (i.action === "url") {
        const s = (i.url_path ?? "").toString().trim();
        if (!s) return;
        window.open(s, i.target || "_blank");
        return;
      }
      if (i.action === "more-info") {
        const s = (i.entity ?? t.source_entity ?? t.source_entity_integration ?? "").toString().trim();
        if (!s) return;
        wt(this, "hass-more-info", { entityId: s });
      }
    }
  }
  closeWeekPopup(t) {
    t?.stopPropagation?.(), this._uiPopupOpen = !1, this.requestUpdate();
  }
  handlePreviewNote(t, e, n, i, s, r) {
    L(this) && (e.stopPropagation(), this.dispatchEvent(new CustomEvent("stundenplan-add-note", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: {
        config: this.config,
        date: A(s),
        period: X(n?.cell_times?.[i]?.time || n?.time),
        note: r,
        sourceText: n?.cells?.[i] ?? ""
      }
    })));
  }
  updatePreviewTooltip(t, e, n) {
    if (!L(this) || T(t.source_type) && !n) return;
    const i = { config: this.config, text: t.source_type === "manual" ? "Fach bearbeiten" : "Termin oder Hinweis hinzufügen" };
    this.dispatchEvent(new CustomEvent("stundenplan-preview-tooltip", { bubbles: !0, composed: !0, detail: i })), e.currentTarget.title = i.text;
  }
  handlePreviewCell(t, e, n, i, s, r = 1, a = null) {
    if (!L(this)) return;
    e.stopPropagation();
    let o = e.currentTarget.parentElement;
    for (let f = 1; f < r && (o = o?.nextElementSibling, o?.classList.contains("familyNotesRow") && (o = o.nextElementSibling), o && e.clientY >= o.getBoundingClientRect().top); f++)
      n++;
    const l = a ? a[n] : this.getManualRowForDate(t, this._rowsCache[n], n, s), d = l?.family_entities?.[i];
    if (T(t.source_type) && !d) return;
    const h = X(l?.cell_times?.[i]?.time || l?.time);
    if (i >= 0 && l && !R(l) && h && A(s)) {
      const f = new CustomEvent("stundenplan-add-note", {
        bubbles: !0,
        composed: !0,
        cancelable: !0,
        detail: { config: this.config, date: A(s), period: h, target: d }
      });
      if (!this.dispatchEvent(f)) return;
    }
    if (t.source_type !== "manual") return;
    let u = t.week_mode === "kw_parity" ? s instanceof Date ? this.weekFromParityAtDate(t, s) : this.getActiveWeek(t) : "A";
    u === "B" && !t.rows_b?.length && (u = "A");
    const p = u === "B" ? t.rows_b : t.rows, g = this.getManualRowForDate(t, this._rowsCache[n], n, s), m = p.indexOf(g);
    m < 0 || wt(this, "stundenplan-edit-cell", { config: this.config, rowIndex: m, dayIndex: i, week: u });
  }
  getBaseDate(t) {
    const e = (this.getWeekOffsetValue(t) ?? 0) || this.autoWeekend(t), n = /* @__PURE__ */ new Date();
    return n.setHours(12, 0, 0, 0), n.setDate(n.getDate() + e * 7), n;
  }
  mondayOfWeek(t) {
    const e = new Date(t), n = e.getDay() === 0 ? 7 : e.getDay();
    return e.setDate(e.getDate() - (n - 1)), e.setHours(12, 0, 0, 0), e;
  }
  fmtDDMMYYYY(t) {
    const e = String(t.getDate()).padStart(2, "0"), n = String(t.getMonth() + 1).padStart(2, "0"), i = String(t.getFullYear());
    return `${e}.${n}.${i}`;
  }
  // Prefer meta.days from source_entity for header dates (YYYYMMDD)
  getHeaderDaysFromEntity(t) {
    if (T(t.source_type)) return null;
    const e = ((t.source_type ?? "manual") === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : (t.source_type ?? "manual") === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const n = this.hass.states[e].attributes ?? {}, i = n?.meta_ha?.days ?? n?.meta?.days ?? n?.days ?? (typeof n?.meta_json == "string" ? this.parseAnyJson(n.meta_json)?.days : null) ?? null;
    if (!Array.isArray(i) || i.length < 3) return null;
    const s = [];
    for (const r of i) {
      const a = (r ?? "").toString().trim().match(/^(\d{4})(\d{2})(\d{2})$/);
      if (!a) continue;
      const o = Number(a[1]), l = Number(a[2]), d = Number(a[3]), h = new Date(o, l - 1, d, 12, 0, 0, 0);
      Number.isNaN(h.getTime()) || s.push(h);
    }
    return s.length ? s : null;
  }
  // Extract "aktualisiert" timestamps from Stundenplan24 integration (wplan HTML),
  // exposed via sensor attributes meta / meta_ha / meta_json.
  // Returns either one value per day (Mo..Fr) or null.
  getHeaderUpdatedFromEntity(t) {
    const e = ((t.source_type ?? "manual") + "").toString().trim();
    if (e !== "entity" && e !== "sensor") return null;
    const n = (e === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : e === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (!n || !this.hass?.states?.[n]) return null;
    const i = this.hass.states[n].attributes ?? {}, s = i?.meta_ha ?? i?.meta ?? (typeof i?.meta_json == "string" ? this.parseAnyJson(i.meta_json) : null) ?? null;
    if (!s) return null;
    const r = (t.days?.length ?? 0) || 5, a = s?.updated_days;
    if (Array.isArray(a) && a.length) {
      const l = (a[0] ?? "").toString().trim();
      return Array.from({ length: r }, (h, u) => (a[u] ?? l ?? "").toString().trim());
    }
    const o = (s?.updated_raw ?? s?.updated ?? "").toString().trim();
    return o ? Array.from({ length: r }, () => o) : null;
  }
  getRowsResolved(t) {
    if (T(t.source_type)) return [];
    if (this.hasTimetableView(t)) return this.timetableRows(t);
    const e = t.source_type ?? "manual", n = (e === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : e === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (e === "manual")
      return t.week_mode === "kw_parity" && this.getActiveWeek(t) === "B" ? Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [] : t.rows ?? [];
    if (e === "json")
      return this.ensureJsonLoaded(t), this._jsonRows ?? [];
    if (t.week_mode !== "off") {
      const s = this.getActiveWeek(t), r = (t.source_entity_a ?? "").trim(), a = (t.source_entity_b ?? "").trim(), o = (t.source_attribute_a ?? "").trim(), l = (t.source_attribute_b ?? "").trim();
      if (s === "A" && r)
        return this.getRowsFromEntity(t, r, o) ?? [];
      if (s === "B" && a)
        return this.getRowsFromEntity(t, a, l) ?? [];
      const d = n;
      return d ? this.getRowsFromEntity(t, d, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
    }
    const i = n;
    return i ? this.getRowsFromEntity(t, i, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
  }
  getManualRowForDate(t, e, n, i) {
    if (i instanceof Date && this.hasTimetableView(t)) {
      const l = this._timetable?.data;
      return (l?.loaded_days?.includes(A(i)) ? this.buildRowsFromArray(t, l.weeks[Ae(i)] ?? []) ?? [] : []).find((h) => Bt(h) === Bt(e)) ?? { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if (i instanceof Date && this.timetableEntity(t)) {
      const l = this.getHeaderDaysFromEntity(t);
      if (l && !l.some((d) => A(d) === A(i)))
        return { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if ((t.source_type ?? "manual") !== "manual" || t.week_mode !== "kw_parity" || !(i instanceof Date)) return e;
    const s = this.weekFromParityAtDate(t, i), r = s === "B" && Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [], a = (e?.time ?? "").toString();
    return r.find((l) => R(l) === R(e) && (l?.time ?? "").toString() === a) ?? r[n] ?? e;
  }
  emptyTimetableMessage(t) {
    const e = this.getHolidayDates(t).filter(Boolean), n = this.viewWarning(t, e);
    return n || (e.length ? (this._uiViewMode ?? t.view_mode) === "rolling" ? "Kein Unterricht im angezeigten Zeitraum." : "Kein Unterricht in dieser Woche." : "Keine Unterrichtseinträge für diese Ansicht verfügbar.");
  }
  recomputeRows() {
    if (!this.config) {
      this._rowsCache = [], this._noData = !1, this._noDataMsg = "";
      return;
    }
    const t = this.config, e = t.source_type ?? "manual", n = this.getRowsResolved(t);
    if (this._rowsCache = n, e === "manual" || T(e)) {
      this._noData = !1, this._noDataMsg = "";
      return;
    }
    const i = this.hasTimetableView(t) ? this.emptyTimetableMessage(t) : "Keine Daten für diesen Zeitraum (Ferien/Feiertag).";
    !n || n.length === 0 ? (this._noData = !0, e === "json" && this._jsonStatus === "error" ? this._noDataMsg = `JSON: ${this._jsonError || i}` : e === "json" && this._jsonStatus === "loading" ? this._noDataMsg = "JSON wird geladen…" : this._noDataMsg = i) : (this._noData = !1, this._noDataMsg = "");
  }
  // Parse to Fach (bold) + Raum + Lehrer + Info/Notes
  parseCellTriplet(t) {
    const e = (t ?? "").toString().replace(/\r/g, "").trim();
    if (!e) return null;
    const n = e.split(`
`).map((p) => p.trim()).filter((p) => p.length > 0);
    if (!n.length) return null;
    const i = n.join(" ").trim();
    if (/^(—|\-|–|---|\s)+$/.test(i)) return null;
    const s = n[0];
    if (/^(—|\-|–|---)$/.test(s)) return null;
    const r = (p) => {
      const g = (p ?? "").toString().trim();
      return /^[🟠🔴🟡🟢⚪️🟣🟤]/.test(g) || /\bfällt\s+aus\b/i.test(g) || /\bverlegt\b/i.test(g) || /\bentfällt\b/i.test(g) || /\bvertretung\b/i.test(g) || /\bstatt\b/i.test(g) || /\bgehalten\b/i.test(g) || /\bAufgaben\b/i.test(g) || /^für\b/i.test(g);
    }, a = (p) => {
      const g = (p ?? "").toString().trim();
      return /^\d{1,4}$/.test(g) || /^[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}$/i.test(g) || /^[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}$/i.test(g) || /^\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12}$/i.test(g);
    }, o = n.slice(1);
    let l = -1;
    for (let p = 0; p < o.length; p++)
      if (!r(o[p]) && a(o[p])) {
        l = p;
        break;
      }
    if (l < 0) {
      for (let p = o.length - 1; p >= 0; p--)
        if (a(o[p])) {
          l = p;
          break;
        }
    }
    if (l < 0) return null;
    const d = o[l];
    let h;
    for (let p = l + 1; p < o.length; p++) {
      const g = o[p];
      if (!r(g) && !a(g)) {
        h = g;
        break;
      }
    }
    if (!h) {
      const p = o.filter((g) => !r(g) && !a(g));
      h = p.length ? p[p.length - 1] : void 0;
    }
    const u = n.slice(1).filter((p) => r(p));
    return { fach: s, raum: d, lehrer: h, notes: u.length ? u : void 0 };
  }
  renderCell(t, e, n = !1, i = "", s = [], r = [], a = {}) {
    const o = (t ?? "").toString(), l = this.filterCellText(o, e);
    if (G(l)) return c``;
    const d = (() => {
      let _ = l.replace(/\r/g, "").split(`
`).map((x) => (x ?? "").toString().trim());
      for (; _.length && /^(—|–|-)$/.test(_[0]); ) _.shift();
      const $ = [];
      for (const x of _) {
        const D = x.length === 0;
        if (!/^(—|–|-)$/.test(x)) {
          if (D) {
            if ($.length === 0 || $[$.length - 1] === "") continue;
            $.push("");
            continue;
          }
          $.push(x);
        }
      }
      for (; $.length && $[$.length - 1] === ""; ) $.pop();
      return $.join(`
`);
    })();
    if (G(d)) return c``;
    const h = d.split(/\n\s*\n/).map((_) => _.trim()).filter(Boolean), u = (_) => {
      if (_.startsWith("🔴")) return "note noteRed";
      if (_.startsWith("🟠")) return "note noteOrange";
      if (_.startsWith("🟡")) return "note noteYellow";
      const $ = _;
      return /\bfällt\s+aus\b/i.test($) || /\bverlegt\b/i.test($) || /\bstatt\b/i.test($) || /\bgehalten\b/i.test($) || /\bentfällt\b/i.test($) ? "note noteRed" : "note";
    }, p = (_) => (_ ?? "").toString().replace(/^\p{Extended_Pictographic}+\s*/u, "").replace(/^[�]+\s*/, "").trim(), g = (_, $ = "") => {
      const x = ts(_, e.subject_aliases, $), D = e.strike_cancelled_subject ? wi(x) : null;
      return D ? c`${D[1]}<s class="cancelledSubject">${D[2]}</s>` : x;
    }, m = (_, $ = null) => {
      const x = (_ ?? "").toString().trim();
      if (!x) return c``;
      const D = $ ?? Nt(x, r);
      if (D) return c`<div class="cellWrap">
        <div class="fach">${g(D.subject, e.show_subject_label ? D.subject_label : "")}</div>
        ${D.teachers.map((C) => c`<div class="lehrer">${C}</div>`)}
        ${D.rooms.map((C) => c`<div class="raum">${C}</div>`)}
        ${D.notes.length ? c`<div class="notes">${D.notes.map((C) => c`<div class=${u(C)}><span class="txt">${p(C) || C}</span></div>`)}</div>` : c``}
      </div>`;
      const F = this.parseCellTriplet(x);
      if (F?.fach && F?.raum && F?.lehrer)
        return F.notes = x.split(`
`).slice(1).map((C) => C.trim()).filter((C) => C && C !== F.raum && C !== F.lehrer), c`
          <div class="cellWrap">
            <div class="fach">${g(F.fach)}</div>
            <div class="lehrer">${F.lehrer}</div>
            <div class="raum">${F.raum}</div>

            ${F.notes?.length ? c`
                  <div class="notes">
                    ${F.notes.map((C) => {
          const P = u(C), te = p(C) || C;
          return c`<div class=${P}><span class="txt">${te}</span></div>`;
        })}
                  </div>
                ` : c``}
          </div>
        `;
      const ee = x.split(`
`).map((C) => C.trim()).filter(Boolean), oe = (ee[0] ?? "").trim(), q = ee.slice(1);
      return oe && q.length ? c`
          <div class="cellWrap">
            <div class="fach">${g(oe)}</div>
            <div class="notes">
              ${q.map((C) => {
        const P = u(C), te = p(C) || C;
        return c`<div class=${P}><span class="txt">${te}</span></div>`;
      })}
            </div>
          </div>
        ` : c`<span class="cellText">${g(x)}</span>`;
    }, f = (_) => {
      const $ = s.filter((D) => Se(D.current) === Se(_));
      if ($.length !== 1) return m(_);
      const x = Nt(_, r)?.original;
      return c`<div class="subjectChange" role="group" aria-label="Fachwechsel">
        <div class="subjectChangeOriginal"><div class="subjectChangeLabel">Bisher</div>${m($[0].original, x?.text === $[0].original ? x : null)}</div>
        <div><div class="subjectChangeLabel">Jetzt</div>${m(_)}</div>
      </div>`;
    }, v = (_) => {
      const $ = Object.keys(a).length ? a[vi(_, s)] : "", x = f(_);
      return $ ? c`<div style=${`color:${$};`}>${x}</div>` : x;
    }, b = (_) => {
      const $ = n ? "" : Dn(_, e.subject_colors);
      return $ ? c`<div class="subjectColorBlock" style=${$ + (i ? `color:${i};` : "")}>${v(_)}</div>` : v(_);
    };
    if (h.length > 1) {
      const _ = c`<div class="cellMulti">${h.map(b)}</div>`;
      if (!T(e.source_type) || e.display_mode !== "compact" || h.length < 3) return _;
      const $ = h.filter((D) => /^Entfällt:/iu.test(D) || /^---\s/.test(D) && /fällt aus/iu.test(D)).length, x = h.length;
      return c`<details class="familyCourses" @click=${(D) => D.stopPropagation()}>
        <summary>${x} ${$ === x ? "Ausfälle" : "Einträge"}${$ && $ < x ? c`<small>${$} ${$ === 1 ? "Ausfall" : "Ausfälle"}</small>` : y}</summary>
        ${_}
      </details>`;
    }
    if (Nt(d, r) || s.some((_) => Se(_.current) === Se(d)))
      return v(d);
    const j = (d ?? "").split(`
`).map((_) => _.trim()).filter(Boolean), z = /^(?:\d{1,4}|[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}|[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}|\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12})$/i, N = /^[A-Za-zÄÖÜäöüß]{2,12}$/i, k = (_) => {
      const $ = (_ ?? "").trim();
      if (!$ || z.test($)) return !1;
      const x = $.toLowerCase();
      return x.startsWith("statt ") || x.includes("fällt aus") || x.includes("verlegt") || x.includes("gehalten") || /^[🔴🟠🟡🟢🟣🟤🟦🟥🟧🟨🟩🟪🟫]/.test($) ? !1 : /[a-z0-9äöü]/i.test($);
    };
    if (j.length >= 6 && j.length % 3 === 0) {
      const _ = [];
      for (let $ = 0; $ < j.length; $ += 3) {
        const x = j[$] ?? "", D = j[$ + 1] ?? "", F = j[$ + 2] ?? "";
        if (!k(x) || !z.test(D) || !N.test(F)) {
          _.length = 0;
          break;
        }
        _.push([x, D, F].join(`
`));
      }
      if (_.length >= 2)
        return c`<div class="cellMulti">${_.map(($) => v($))}</div>`;
    }
    return v(d);
  }
  renderCellNote(t, e, n, i, s) {
    const r = L(this);
    return c`<div class="datedNote" style=${Jn(s)}
      title=${r ? "Hinweis bearbeiten" : y}
      role=${r ? "button" : y} tabindex=${r ? "0" : y}
      @click=${(a) => this.handlePreviewNote(t, a, e, n, i, s)}
      @keydown=${(a) => {
      r && (a.key === "Enter" || a.key === " ") && (a.preventDefault(), this.handlePreviewNote(t, a, e, n, i, s));
    }}>${s.text}</div>`;
  }
  renderCardLayout(t, e = null, n = !1) {
    const i = T(t.source_type), s = this.getHeaderDaysFromEntity(t), r = this.getTodayIndex(t.days ?? [], s), a = ((e ?? this._uiViewMode ?? t.view_mode ?? "week") + "").toString(), o = Number(t.days_ahead), l = Number.isFinite(o) ? Math.max(0, Math.min(6, Math.floor(o))) : 0, d = "1px solid var(--stundenplan-divider-color, var(--divider-color))", h = Un(t.highlight_today_color ?? "", 0.12), u = Un(t.highlight_current_color ?? "", 0.18), p = (t.highlight_current_text_color ?? "").toString().trim(), g = (t.highlight_current_time_text_color ?? "").toString().trim(), m = this.getWeekOffsetValue(t), f = (t.source_type ?? "manual").toString(), v = t.show_time_column !== !1, b = !n && (i || (t.week_offset_entity ?? "").trim().length > 0), j = b && (i || f === "entity" || f === "sensor" && (t.week_mode ?? "off") !== "off"), z = j && t.show_week_navigation !== !1, N = s && s.length >= (t.days?.length ?? 0) ? s : null, k = i ? null : this.getHeaderUpdatedFromEntity(t), _ = this.getBaseDate(t), $ = this.mondayOfWeek(_), x = this.normalizeTapAction(t.tap_action), D = n ? "default" : t.display_mode ?? "default", F = `${D === "compact" ? "compact" : ""}${!n && x.action !== "none" ? " tappable" : ""}${n ? " popupCard" : ""}${t.header_table_gap != null ? " customHeaderGap" : ""}`, ee = t.show_title !== !1 && (t.title ?? "").toString().trim().length > 0, oe = this.getTitleStyle(t), q = a === "rolling" && (n || !j || (m ?? 0) === 0), C = q ? this.getRollingVisibleSlots(t, l) : [], P = C.length ? C.map((w) => w.orig) : Array.from({ length: t.days?.length ?? 0 }, (w, S) => S), te = P.map((w) => t.days[w]), V = C.length ? C.map((w) => w.date) : null, H = i ? ii(t) : this.collectDatedEntries(t), W = this.getColumnDates(t, V), tt = i && t.week_mode !== "off" ? W.map((w) => A(w) ? this.getActiveWeek(t, w) : null) : [], sn = new Set(tt.filter(Boolean)).size > 1, At = i ? sn ? null : tt.find(Boolean) : t.week_mode !== "off" ? this.getActiveWeek(t) : null, ki = ee || At || z, J = i ? this.familyTable(t, W) : null, Dt = J?.rows ?? this._rowsCache, le = i ? t.family_members.length : 1, be = J ? J.columns.map((w, S) => S) : P, ne = J ? J.columns.map((w) => w.date) : W, Q = (w) => ne[w] ?? null, xi = t.holiday_calendar_entity ? this._holidays?.entries ?? [] : [], Ct = W.map((w) => Hi(xi, w)), rn = [...new Set(Ct.flat())], nt = C.length ? 0 : Math.max(0, P.indexOf(r)), Ce = J ? nt * le : P[nt] ?? 0, it = W?.[nt] ?? null, an = it instanceof Date ? this.fmtYMD(it) === this.fmtYMD(/* @__PURE__ */ new Date()) : Ce === r, we = t.trim_empty_rows || t.hidden_subjects?.length ? Ts(Dt, be, (w, S, M, K) => {
      const Z = this.getManualRowForDate(t, w, S, ne?.[K]), U = this.getDatedCell(t, Z ?? w, M, Q(K), H.entries);
      return U.text + U.notes.map((ce) => ce.text).join(" ");
    }) : Dt, st = i ? Yi(we, W, le, H.entries) : null, on = /* @__PURE__ */ new Set(), ln = i || !t.show_upcoming_notes ? [] : (this._noData || we.forEach((w, S) => {
      R(w) || P.forEach((M, K) => {
        const Z = this.getManualRowForDate(t, w, S, Q(K)) ?? w;
        on.add(`${A(Q(K))}/${X(Z.cell_times?.[M]?.time || Z.time)}`);
      });
    }), Ri(H.entries, on)), cn = (() => {
      const w = /* @__PURE__ */ new Map();
      return !N || !k || N.forEach((S, M) => {
        const K = k[M];
        S instanceof Date && K && w.set(this.fmtYMD(S), K);
      }), w;
    })();
    return c`
      <ha-card class=${F} style=${[this.getTypographyStyle(t), this.getAppearanceStyle(t)].filter(Boolean).join(";")} @click=${n ? (w) => this.closeWeekPopup(w) : (w) => this.handleCardAction(t, w)}>
        ${ki ? c`<div class="headerRow">
          ${ee ? c`<div class="title" style=${oe}>${t.title ?? ""}</div>` : c`<div class="titleSpacer"></div>`}

          <div class="headRight">
            ${At ? c`<div class="weekBadgeInline">Woche <b>${At}</b></div>` : c``}

            ${z ? c`
                  <div class="offsetInline">
                    <button class="btnMini" ?disabled=${i && m <= -1} @click=${(w) => {
      w.stopPropagation(), m != null && this.setWeekOffset(t, m - 1);
    }}>&lt;</button>
                    <div class="offsetVal">${m ?? "?"}</div>
                    <button class="btnMini" ?disabled=${i && m >= 1} @click=${(w) => {
      w.stopPropagation(), m != null && this.setWeekOffset(t, m + 1);
    }}>&gt;</button>
                  </div>
                ` : c``}
          </div>
        </div>` : c``}

        <div class="card">
          ${rn.length ? c`<div class="holidayBanner" role="note" aria-label="Ferien im angezeigten Zeitraum">
            ${rn.map((w) => c`<div><strong>${w.title}</strong><span>${Ki(w)}</span></div>`)}
          </div>` : y}
          <table class=${i ? "familyTable" : t.equal_column_widths ? "equalColumns" : ""} style=${i ? `--family-width:${be.length * 74 + (v ? 96 : 0)}px` : y}>
            <thead>
              <tr>
                ${v ? c`<th class="time" rowspan=${i ? 2 : 1}>Stunde</th>` : c``}
                ${te.map((w, S) => {
      const M = P[S], K = t.highlight_today && W[S] && this.fmtYMD(W[S]) === this.fmtYMD(/* @__PURE__ */ new Date()) ? "today" : "";
      let Z = "";
      if (W?.[S] instanceof Date)
        Z = this.fmtDDMMYYYY(W[S]);
      else if (N)
        Z = this.fmtDDMMYYYY(N[M]);
      else {
        const U = Pt(w);
        if (U) {
          const ce = new Date($);
          ce.setDate($.getDate() + (U - 1)), Z = this.fmtDDMMYYYY(ce);
        }
      }
      return c`
                    <th colspan=${le} scope=${i ? "colgroup" : "col"} class=${K} style=${`--sp-hl:${h};`}>
                      <div>${w}${sn && tt[S] ? c`<span class="familyWeek">Woche ${tt[S]}</span>` : y}</div>
                      ${t.show_header_date !== !1 ? c`<div class="thDate">${Z}</div>` : c``}
                      ${Ct[S]?.length ? c`<div class="holidayDay" title=${Ct[S].map((U) => U.title).join(", ")}>Ferien</div>` : y}
                      ${V?.[S] ? cn.get(this.fmtYMD(V[S])) ? c`<div class="thUpdated">(aktualisiert: ${cn.get(this.fmtYMD(V[S]))})</div>` : c`` : k?.[M] ? c`<div class="thUpdated">(aktualisiert: ${k[M]})</div>` : c``}
                    </th>
                  `;
    })}
              </tr>
              ${J ? c`<tr class="childNames">
                ${J.columns.map((w, S) => c`<th scope="col" ?data-day-start=${S > 0 && S % le === 0}
                  class=${t.highlight_today && A(w.date) === A(/* @__PURE__ */ new Date()) ? "today" : ""} style=${`--sp-hl:${h};`}>
                  ${w.label}${w.loaded ? y : c`<small>Kein Plan</small>`}
                </th>`)}
              </tr>` : y}
            </thead>

            <tbody>
              ${J && !we.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (v ? 1 : 0)}>${J.columns.every((w) => w.loaded) ? "Kein sichtbarer Unterricht im angezeigten Zeitraum." : "Kein gemeinsamer Plan verfügbar."}</td></tr>` : this._noData ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (v ? 1 : 0)}>${this._noDataMsg}</td></tr>` : t.hidden_subjects?.length && Dt.length && !we.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (v ? 1 : 0)}>Keine Einträge nach Filterung.</td></tr>` : we.map((w, S) => {
      if (R(w)) {
        const E = Be(w.time), B = !!E.start && !!E.end && this.isNowBetween(E.start, E.end), I = !!t.highlight_breaks && B;
        let We = `--sp-hl:${u};`, je = "";
        return I && (We += "box-shadow: inset 0 0 0 9999px var(--sp-hl);", je += `--sp-hl:${u}; box-shadow: inset 0 0 0 9999px var(--sp-hl);`), I && t.highlight_current_time_text && g && (We += `color:${g};`), c`
                    <tr class="break">
                      ${v ? c`<td class="time" style=${We}>${Object.values(Ht(w.time)).filter(Boolean).join(" ")}</td>` : c``}
                      <td colspan=${be.length} style=${je} @click=${(at) => this.handlePreviewCell(t, at, S, -1, it)}>${w.label ?? ""}</td>
                    </tr>
                  `;
      }
      const M = w, K = M.cells ?? [], Z = M.cell_styles ?? [], U = this.getManualRowForDate(t, M, S, it), ce = (U?.cell_times ?? M.cell_times)?.[Ce] ?? null, dn = ce?.time || U?.time || M.time, jt = ce?.start || U?.start || M.start, Et = ce?.end || U?.end || M.end, Tt = an && !!jt && !!Et && this.isNowBetween(jt, Et), Si = r >= 0 ? K[r] ?? "" : "", Ai = H.entries.length ? this.getDatedCell(t, U ?? M, Ce, Q(nt), H.entries).text : r >= 0 ? this.filterCellText(Si, t) : "", Di = i ? K.slice(Ce, Ce + le).every((E) => G(this.filterCellText(E, t))) : r >= 0 ? G(Ai) : !1, Mt = !(t.free_only_column_highlight && Di);
      Be(dn);
      const un = Ht(dn, jt, Et), hn = un.range, rt = st?.get(S);
      let zt = `--sp-hl:${u};`;
      return Mt && t.highlight_current && Tt && (zt += "box-shadow: inset 0 0 0 9999px var(--sp-hl);"), Mt && Tt && t.highlight_current_time_text && g && (zt += `color:${g};`), c`
                  <tr>
                    ${v ? c`<td class="time" style=${zt} rowspan=${rt ? 2 : y}>
                      <div class="timeWrap">
                        <div class="timeSt">${un.label}</div>
                        ${hn ? c`<div class="timeHm">${hn}</div>` : c``}
                      </div>
                    </td>` : c``}

                    ${be.map((E, B) => {
        const I = this.getManualRowForDate(t, M, S, ne?.[B]);
        I?.cells;
        const We = I?.cell_styles ?? Z, je = ne[B] && this.fmtYMD(ne[B]) === this.fmtYMD(/* @__PURE__ */ new Date()), at = B - B % le, pn = this.getDatedCell(t, I ?? M, E, Q(B), H.entries), Pe = pn.text, gn = We[E] ?? null, Ci = t.highlight_today && je ? "today" : "", Ee = t.merge_double_lessons ? zs(we, S, (O, He) => {
          if (st?.get(He)?.has(at)) return null;
          const de = this.getManualRowForDate(t, O, He, ne?.[B]), Ke = this.getDatedCell(t, de ?? O, E, Q(B), H.entries);
          return {
            text: Ke.text,
            notes: Ke.notes,
            style: (de?.cell_styles ?? O?.cell_styles ?? [])[E] ?? null,
            subjectChanges: (de ?? O)?.subject_changes?.[i ? E : t.days[E]] ?? [],
            cellDetails: this.getDatedCellDetails(t, de ?? O, E, Q(B), H.entries)
          };
        }) : { covered: !1, span: 1 };
        if (Ee.covered) return y;
        const fn = (I ?? M)?.subject_changes?.[i ? E : t.days[E]] ?? [], mn = Fs(Pe, fn, gn, t), ji = /\n\s*\n/.test(Pe) ? "" : Dn(Pe, t.subject_colors);
        let _n = `--sp-hl:${h};` + ji + Cs(mn.style, d);
        const Ei = !G(Pe), Ti = (() => {
          if (!je || !an || !i && E !== Ce || Ee.span <= 1) return !1;
          const O = (I?.cell_times ?? M.cell_times)?.[E] ?? null, He = S + Ee.span - 1, de = we[He], Ke = this.getManualRowForDate(t, de, He, ne?.[B]), Mi = (Ke?.cell_times ?? de?.cell_times)?.[E] ?? null, wn = O?.start || I?.start || M.start, vn = Mi?.end || Ke?.end || de?.end;
          return !!wn && !!vn && this.isNowBetween(wn, vn);
        })(), Ft = Mt && Ei && (je && (Tt || Ti)) && t.highlight_current_text && p && (i || r >= 0 && E === r) ? p : "", yn = rt?.has(at);
        let bn = Ee.span;
        if (!yn && st?.size)
          for (let O = S; O < S + Ee.span; O++) st.has(O) && bn++;
        return Ft && (_n += `color:${Ft};`), c`<td ?data-day-start=${i && B > 0 && B % le === 0} class=${Ci} style=${_n} rowspan=${bn} @mouseenter=${(O) => this.updatePreviewTooltip(t, O, M.family_entities?.[E])} @click=${(O) => this.handlePreviewCell(t, O, S, E, Q(B), Ee.span, J?.rows)}>${this.renderCell(Pe, t, !!gn, Ft, fn, this.getDatedCellDetails(t, I ?? M, E, Q(B), H.entries), mn.colors)}${yn ? y : pn.notes.map((O) => this.renderCellNote(t, I ?? M, E, Q(B), O))}</td>`;
      })}
                  </tr>
                  ${rt ? c`<tr class="familyNotesRow">
                    ${Array.from(rt, ([E, B]) => c`<td colspan=${le} ?data-day-start=${E > 0}
                      class=${t.highlight_today && A(ne[E]) === A(/* @__PURE__ */ new Date()) ? "today" : ""}
                      style=${`--sp-hl:${h};`}>
                      ${B.map((I) => this.renderCellNote(t, M, E, ne[E], I))}
                    </td>`)}
                  </tr>` : y}
                `;
    })}
            </tbody>
          </table>
          ${ln.length ? c`<div class="upcomingNotes"><strong>Anstehende Termine</strong>
            ${ln.map((w) => c`<div class="datedNote" style=${Jn(w)}
              title=${L(this) ? "Hinweis bearbeiten" : y}
              role=${L(this) ? "button" : y} tabindex=${L(this) ? "0" : y}
              @click=${(S) => this.handlePreviewNote(t, S, { time: w.periods[0] }, 0, /* @__PURE__ */ new Date(`${w.date}T12:00:00`), w)}
              @keydown=${(S) => {
      L(this) && (S.key === "Enter" || S.key === " ") && (S.preventDefault(), this.handlePreviewNote(t, S, { time: w.periods[0] }, 0, /* @__PURE__ */ new Date(`${w.date}T12:00:00`), w));
    }}><strong>${w.text}</strong><br>${Zn(w).detail}</div>`)}
          </div>` : y}
          ${J?.warnings.map((w) => c`<div class="datedWarning" role="status">${w}</div>`)}
          ${H.warnings.map((w) => c`<div class="datedWarning" role="status">${w}</div>`)}
          ${this.viewWarning(t, W) ? c`<div class="datedWarning" role="status">${this.viewWarning(t, W)}</div>` : y}
          ${t.holiday_calendar_entity ? (this._holidays?.displayWarnings(!0) ?? []).map((w) => c`<div class="datedWarning" role="status">${w}</div>`) : y}
        </div>
      </ha-card>
    `;
  }
  render() {
    if (!this.config) return c``;
    const t = this.config;
    return c`
      ${this.renderCardLayout(t)}
      ${this._uiPopupOpen ? c`
        <div class="popupBackdrop" @click=${(e) => this.closeWeekPopup(e)}>
          <div class="popupShell">
            ${this.renderCardLayout(t, "week", !0)}
          </div>
        </div>
      ` : c``}
    `;
  }
}, Ie.styles = ai`
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
    }
    ha-card {
      display: block;
      background: var(--stundenplan-card-background, var(--ha-card-background, var(--card-background-color, white)));
      border-color: var(--stundenplan-divider-color, var(--ha-card-border-color, var(--divider-color, #e0e0e0)));
      width: 100%;
      max-width: 100%;
      box-sizing: border-box;
    }
    ha-card.tappable {
      cursor: pointer;
    }
    .popupBackdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: rgba(0, 0, 0, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      box-sizing: border-box;
    }
    .popupShell {
      width: min(1400px, calc(100vw - 40px));
      max-height: calc(100vh - 40px);
      overflow: auto;
    }
    ha-card.popupCard {
      cursor: pointer;
      box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35);
    }

    .headerRow {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 14px 8px 14px;
    }
    .title {
      font-size: 20px;
      font-weight: 700;
      line-height: 1.2;
    }
    .titleSpacer {
      flex: 1 1 auto;
      min-width: 0;
    }
    .headRight {
      display: flex;
      align-items: start;
      gap: 10px;
      flex-wrap: nowrap;
    }

    .weekBadgeInline {
      padding: 6px 10px;
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      border-radius: 12px;
      background: var(--stundenplan-header-background, var(--secondary-background-color));
      font-size: 13px;
      opacity: 0.95;
      white-space: nowrap;
    }

    .offsetInline {
      display: flex;
      gap: 8px;
      align-items: start;
      padding: 6px 8px;
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      border-radius: 12px;
      background: var(--stundenplan-header-background, var(--secondary-background-color));
    }
    .btnMini {
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      background: var(--stundenplan-card-background, var(--card-background-color));
      color: var(--primary-text-color);
      border-radius: 10px;
      padding: 6px 10px;
      cursor: pointer;
    }
    .btnMini:hover {
      filter: brightness(1.06);
    }
    .offsetVal {
      min-width: 30px;
      text-align: center;
      font-weight: 800;
    }

    .card {
      padding: 12px 12px 14px 12px;
      max-width: 100%;
      overflow-x: auto;
      overflow-y: hidden;
      -webkit-overflow-scrolling: touch;
    }

    table {
      width: max-content;
      min-width: 100%;
      border-collapse: collapse;
    }
    table.familyTable {
      width: 100%;
      min-width: max(100%, var(--family-width));
      table-layout: fixed;
    }
    .familyTable .time { width: 84px; }
    .familyWeek { margin-inline-start: 0.6em; font-size: 0.8em; font-weight: 500; white-space: nowrap; }
    .familyTable .childNames th { font-size: var(--stundenplan-font-size-body, 0.9em); }
    .childNames small { display: block; font-weight: normal; }
    .familyTable [data-day-start] { border-left-width: 3px; }
    ha-card.compact .familyTable .time { width: 82px; }
    .familyCourses summary {
      padding: 6px 1px;
      font-weight: 600;
      cursor: pointer;
      border-radius: 5px;
      background: color-mix(in srgb, currentColor 7%, transparent);
    }
    .familyCourses summary small { display: block; }
    .familyCourses[open] .cellMulti { margin-top: 8px; }
    table.equalColumns {
      width: 100%;
      table-layout: fixed;
    }
    th,
    td {
      padding: 6px;
      text-align: center;
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      vertical-align: middle;
      word-break: normal;
      overflow-wrap: anywhere;
    }
    th {
      background: var(--stundenplan-header-background, var(--secondary-background-color));
      font-weight: 700;
      font-size: var(--stundenplan-font-size-header, inherit);
    }
    td {
      background: var(--stundenplan-row-background, transparent);
    }
    /* A table row's height is a minimum; wrapped content can still grow. */
    tbody tr:not(.break):not(.nodata):not(.familyNotesRow) {
      height: var(--stundenplan-row-height, auto);
    }
    .familyNotesRow .datedNote:first-child { margin-top: 0; }
    .break .time {
      font-size: var(--stundenplan-font-size-time, inherit);
    }

    .thDate {
      font-size: 11px;
      opacity: 0.75;
      margin-top: 2px;
      font-weight: 600;
      white-space: nowrap;
    }
    .thUpdated {
      font-size: 10px;
      opacity: 0.7;
      margin-top: 1px;
      white-space: nowrap;
    }

    .holidayBanner {
      margin-bottom: 10px;
      padding: 9px 12px;
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      border-inline-start: 3px solid var(--primary-color, #03a9f4);
      border-radius: 8px;
      background: var(--stundenplan-header-background, var(--secondary-background-color));
      color: var(--primary-text-color);
      overflow-wrap: anywhere;
    }
    .holidayBanner > div { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: baseline; }
    .holidayBanner span { font-size: 12px; }
    .holidayDay {
      display: inline-block;
      margin-top: 4px;
      padding: 2px 4px;
      border: 1px solid currentColor;
      border-radius: 4px;
      font-size: 11px;
      line-height: 1.2;
    }

    .time {
      font-weight: 700;
      white-space: normal;
      width: 125px;
    }
    .timeWrap {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 2px;
      justify-items: center;
      line-height: 1.1;
    }
    .timeSt, .timeHm {
      min-width: 0;
      max-width: 100%;
      overflow-wrap: anywhere;
    }
    .timeSt {
      font-size: var(--stundenplan-font-size-time, 13px);
      font-weight: 800;
    }
    .timeHm {
      font-size: var(--stundenplan-font-size-time, 11px);
      font-weight: 650;
      opacity: 0.85;
    }

    td.today,
    th.today {
      box-shadow: inset 0 0 0 9999px var(--sp-hl, rgba(0, 150, 255, 0.12));
    }

    .break {
      font-style: italic;
      opacity: 0.75;
    }

    .cellWrap {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 2px;
      justify-items: center;
      line-height: 1.15;
    }
    .cellMulti {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      align-items: flex-start;
    }
    /* Keep parallel blocks side by side only while each has usable text width. */
    .cellMulti > * {
      flex: 1 1 4em;
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
    }
    .cellMulti > * + * {
      border-left: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      padding-left: min(10px, 6%);
    }
    .cellWrap > *, .notes > * {
      min-width: 0;
      max-width: 100%;
      box-sizing: border-box;
    }
    .subjectChange { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 3.25em), 1fr)); gap: 8px; min-width: 0; overflow-wrap: anywhere; }
    .subjectChange > * { min-width: 0; }
    .subjectChange > * + * { border-left: 1px solid var(--stundenplan-divider-color, var(--divider-color)); padding-left: min(8px, 6%); }
    .subjectChangeOriginal .fach, .subjectChangeOriginal .cellText { text-decoration: line-through; }
    .subjectChangeLabel { font-size: 10px; font-weight: normal; opacity: 0.8; margin-bottom: 4px; }
    .subjectColorBlock { min-width: 0; padding: min(4px, 6%); border-radius: 4px; }
    td.today .subjectColorBlock { box-shadow: inset 0 0 0 9999px var(--sp-hl); }
    .fach {
      font-weight: 800;
      font-size: var(--stundenplan-font-size-subject, 14px);
      letter-spacing: 0.2px;
    }
    .raum,
    .lehrer {
      font-size: var(--stundenplan-font-size-details, 12px);
      opacity: 0.9;
    }

    .datedNote { margin-top: 6px; padding: 3px 5px; border: 1px solid var(--divider-color); border-radius: 4px; font-size: var(--stundenplan-font-size-details, 12px); font-weight: 500; overflow-wrap: anywhere; }
    .datedWarning { margin-top: 8px; font-size: 12px; overflow-wrap: anywhere; }
    .upcomingNotes { margin-top: 14px; text-align: left; }
    .notes {
      margin-top: 4px;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 3px;
      justify-items: center;
      width: 100%;
      text-align: center;
    }
    .note {
      display: block;
      text-align: center;
      font-size: var(--stundenplan-font-size-details, 11px);
      line-height: 1.25;
      opacity: 0.92;
      padding: 3px min(4px, 7%);
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.04);
    }
    .noteRed {
      background: rgba(244, 67, 54, 0.12);
    }
    .noteOrange {
      background: rgba(255, 152, 0, 0.12);
    }
    .noteYellow {
      background: rgba(255, 235, 59, 0.14);
    }
    .dot {
      font-size: 12px;
      line-height: 1;
      margin-top: 1px;
      opacity: 0.95;
    }
    .txt {
      white-space: pre-line;
      overflow-wrap: anywhere;
    }

    .cellText {
      white-space: pre-line;
      display: inline-block;
      max-width: 100%;
      box-sizing: border-box;
      font-size: var(--stundenplan-font-size-subject, inherit);
    }
  

    tr.nodata td {
      border: 1px solid var(--stundenplan-divider-color, var(--divider-color));
      background: var(--stundenplan-row-background, var(--secondary-background-color));
    }
    .nodataCell {
      text-align: center;
      padding: 18px 10px;
      opacity: 0.85;
      font-style: italic;
      white-space: normal;
    }
    ha-card.compact .headerRow {
      padding: 10px 10px 4px 10px;
      gap: 8px;
    }
    ha-card.compact .title {
      font-size: var(--stundenplan-font-size-title-compact, 16px) !important;
      line-height: 1.1;
    }
    ha-card.compact .headRight {
      gap: 6px;
    }
    ha-card.compact .weekBadgeInline,
    ha-card.compact .offsetInline {
      padding: 4px 6px;
      border-radius: 10px;
      font-size: 11px;
    }
    ha-card.compact .btnMini {
      padding: 4px 8px;
    }
    ha-card.compact .card {
      padding: 8px 8px 10px 8px;
    }
    ha-card.compact th,
    ha-card.compact td {
      padding: 4px;
    }
    ha-card.compact .time {
      width: 102px;
    }
    ha-card.compact .thDate {
      font-size: 10px;
      margin-top: 1px;
    }
    ha-card.compact .thUpdated {
      font-size: 9px;
      margin-top: 0;
    }
    ha-card.compact .timeSt {
      font-size: var(--stundenplan-font-size-time, 12px);
    }
    ha-card.compact .timeHm {
      font-size: var(--stundenplan-font-size-time, 10px);
    }
    ha-card.compact .cellWrap {
      gap: 1px;
      line-height: 1.08;
    }
    ha-card.compact .fach {
      font-size: var(--stundenplan-font-size-subject, 12px);
    }
    ha-card.compact .raum,
    ha-card.compact .lehrer {
      font-size: var(--stundenplan-font-size-details, 11px);
    }
    ha-card.compact .notes {
      margin-top: 2px;
      gap: 2px;
    }
    ha-card.compact .note {
      font-size: var(--stundenplan-font-size-details, 10px);
      padding-block: 2px;
      border-radius: 7px;
    }
    ha-card.compact .dot {
      font-size: 11px;
    }
    ha-card.customHeaderGap .headerRow {
      padding-bottom: var(--stundenplan-header-table-gap);
    }
    ha-card.customHeaderGap .headerRow + .card {
      padding-top: 0;
    }
`, Ie);
ut = /* @__PURE__ */ new WeakMap();
ht = /* @__PURE__ */ new WeakMap();
pt = /* @__PURE__ */ new WeakMap();
gt = /* @__PURE__ */ new WeakMap();
ft = /* @__PURE__ */ new WeakMap();
mt = /* @__PURE__ */ new WeakMap();
_t = /* @__PURE__ */ new WeakMap();
yt = /* @__PURE__ */ new WeakMap();
re([
  ui({ attribute: !1 })
], ae.prototype, "hass", 1);
re([
  ye()
], ae.prototype, "config", 1);
re([
  ye()
], ae.prototype, "_rowsCache", 1);
re([
  ye()
], ae.prototype, "_noData", 1);
re([
  ye()
], ae.prototype, "_noDataMsg", 1);
re([
  ye()
], ae.prototype, "_jsonRows", 1);
re([
  ye()
], ae.prototype, "_jsonStatus", 1);
re([
  ye()
], ae.prototype, "_jsonError", 1);
let Me = ae;
function L(t) {
  for (let e = t; e; e = e.parentNode ?? e.host)
    if (e.localName === "hui-dialog-edit-card") return e;
  return null;
}
function wt(t, e, n) {
  t.dispatchEvent(
    new CustomEvent(e, {
      detail: n,
      bubbles: !0,
      composed: !0
    })
  );
}
function Y(t, e = !1) {
  if (typeof t == "boolean") return t;
  if (t == null) return e;
  const n = String(t).trim().toLowerCase();
  return ["1", "true", "yes", "on"].includes(n) ? !0 : ["0", "false", "no", "off"].includes(n) ? !1 : e;
}
function Rs(t) {
  return (t ?? "").split(",").map((e) => e.trim()).filter((e) => e.length > 0);
}
function Bs(t) {
  return (t ?? []).map((e) => (e ?? "").toString().trim()).filter(Boolean).join(", ");
}
const Lt = class extends Re {
  constructor() {
    super(...arguments), this._unsubEntities = null, this._didSubEntities = !1, this._open = {
      general: !1,
      rolling: !1,
      filters: !1,
      holidays: !1,
      typography: !1,
      appearance: !1,
      highlights: !1,
      colors: !1,
      sources: !1,
      manual: !1
    }, this._uiLoaded = !1, this._stopEvent = (e) => {
      try {
        e?.stopPropagation?.();
      } catch {
      }
    }, this._rowOpen = {}, this._showCellStyles = !1, this._manualWeek = "A", this._onPreviewCell = (e) => this.openPreviewCell(e), this._onPreviewNote = (e) => this.openPreviewNote(e), this._onPreviewTooltip = (e) => {
      JSON.stringify(e.detail.config) === JSON.stringify(this._config) && (this._open.dates && (e.detail.text = "Termin oder Hinweis hinzufügen"), e.stopPropagation());
    }, this._datedToday = A(/* @__PURE__ */ new Date());
  }
  connectedCallback() {
    super.connectedCallback(), this._previewDialog = L(this), this._previewDialog?.addEventListener("stundenplan-edit-cell", this._onPreviewCell), this._previewDialog?.addEventListener("stundenplan-add-note", this._onPreviewNote), this._previewDialog?.addEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip), this.ensureUiLoaded(), this.ensureEntitySubscription(), this.refreshDatedDay(), this._datedDayTimer = window.setInterval(() => this.refreshDatedDay(), 6e4);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._previewDialog?.removeEventListener("stundenplan-edit-cell", this._onPreviewCell), this._previewDialog?.removeEventListener("stundenplan-add-note", this._onPreviewNote), this._previewDialog?.removeEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip), this._previewDialog = null, this._datedDraftEntry = null, this._datedReplacementDraft = null, window.clearInterval(this._datedDayTimer), this._datedDayTimer = void 0;
    try {
      this._unsubEntities?.();
    } catch {
    }
    this._unsubEntities = null, this._didSubEntities = !1;
  }
  refreshDatedDay() {
    const e = A(/* @__PURE__ */ new Date());
    e !== this._datedToday && (this._datedToday = e, this.requestUpdate());
  }
  noteKey() {
    return T(this._config.source_type) ? "family_notes" : "dated_entries";
  }
  async openPreviewNote(e) {
    const { config: n, date: i, period: s, note: r, sourceText: a, target: o } = e.detail ?? {};
    if (!(!this._config || JSON.stringify(n) !== JSON.stringify(this._config) || !se(i) || !s) && !(!r && this._config.source_type === "manual" && !this._open.dates)) {
      if (e.preventDefault(), e.stopPropagation(), this._open = { ...this._open, dates: !0 }, this._datedReadOnly = !1, r) {
        const l = /* @__PURE__ */ new Date(`${i}T12:00:00`), d = T(n.source_type) ? r.index : (this._config.dated_entries ?? []).findIndex((g) => {
          const m = vt({ dated_entries: [g] }).entries;
          return lt(a, { time: s }, 0, l, m).notes.some((f) => f.text === r.text && (f.color || "") === (r.color || "") && (f.background || "") === (r.background || ""));
        });
        if (!Number.isInteger(d) || d < 0) {
          this._datedReadOnly = !0, this.requestUpdate();
          return;
        }
        this._datedOpen = d, this.requestUpdate(), await this.updateComplete;
        const h = this.shadowRoot.querySelector(`[data-entry-index="${d}"]`), u = h?.closest(".pastDatedEntries");
        u && (u.open = !0);
        const p = h?.querySelector("input[data-note-text]");
        p?.scrollIntoView({ block: "nearest" }), p?.focus({ preventScroll: !0 });
        return;
      }
      await this.addDatedNote(i, s, o);
    }
  }
  async addDatedNote(e, n, i) {
    this._datedDraftEntry ?? (this._datedDraftEntry = { action: "note", match: "period", text: "", dates: [], periods: [] }), this._datedOpen = -1, this.updateDatedEntry(-1, { ...e ? { dates: [e] } : {}, ...n ? { periods: [n] } : {}, ...i ? { target: i } : {} }), await this.updateComplete;
    const s = this.shadowRoot.querySelector(`[data-entry-index="${this._datedOpen}"] input[data-note-text]`);
    s?.scrollIntoView({ block: "nearest" }), s?.focus({ preventScroll: !0 });
  }
  async openPreviewCell(e) {
    const { config: n, rowIndex: i, dayIndex: s, week: r } = e.detail ?? {};
    if (!this._config || this._config.source_type !== "manual" || JSON.stringify(n) !== JSON.stringify(this._config)) return;
    const o = (r === "B" ? this._config.rows_b : this._config.rows)?.[i];
    if (!o || !Number.isInteger(i) || !R(o) && (!Number.isInteger(s) || s < 0 || s >= this._config.days.length) || (e.stopPropagation(), this._manualWeek = r === "B" ? "B" : "A", this._open = { ...this._open, manual: !0 }, this._rowOpen = { [i]: !0 }, this.requestUpdate(), await this.updateComplete, !this.isConnected)) return;
    const l = this.shadowRoot.querySelectorAll(".rowPanel")[i], d = R(o) ? l?.querySelector('ha-input[label="Pausentext"]') : l?.querySelectorAll(".lessonArea")[s];
    d?.scrollIntoView({ block: "nearest", inline: "nearest" }), d?.focus({ preventScroll: !0 });
  }
  async ensureEntitySubscription() {
    if (this._didSubEntities) return;
    const e = this.hass;
    if (!(!e || !e.connection))
      try {
        const n = e.connection.subscribeEntities;
        typeof n == "function" && (this._didSubEntities = !0, this._unsubEntities = await n(() => {
        }));
      } catch {
        this._didSubEntities = !0, this._unsubEntities = null;
      }
  }
  async ensureUiLoaded() {
    if (!this._uiLoaded) {
      this._uiLoaded = !0;
      try {
        await window.loadCardHelpers?.();
      } catch {
      }
      setTimeout(() => this.requestUpdate(), 0), this.ensureEntitySubscription();
    }
  }
  setConfig(e) {
    this.ensureUiLoaded();
    const n = ((e?.type ?? "") + "").toString();
    if (n !== "custom:stundenplan-card" && n !== "stundenplan-card")
      throw new Error(`Unsupported editor type: ${n}`);
    const i = this.normalizeConfig(this.clone(e));
    this.resetNoteDraftOnSourceChange(i), this._config = i;
  }
  resetNoteDraftOnSourceChange(e) {
    T(this._config?.source_type) !== T(e.source_type) && (this._datedDraftEntry = null, this._datedOpen = null, this._datedReadOnly = !1);
  }
  normalizeConfig(e) {
    return new Me().normalizeConfig(e);
  }
  clone(e) {
    try {
      return structuredClone(e);
    } catch {
      return JSON.parse(JSON.stringify(e));
    }
  }
  emit(e) {
    this._config = e, wt(this, "config-changed", { config: e });
  }
  setValue(e, n) {
    this._config && this.emit({ ...this._config, [e]: n });
  }
  toggleOpen(e) {
    this._open = { ...this._open, [e]: !this._open[e] };
  }
  findBestRowsAttribute(e) {
    const n = this.hass?.states?.[e]?.attributes ?? {};
    return n.rows_ha != null ? { attr: "rows_ha", timeKey: "time" } : n.rows != null ? { attr: "rows", timeKey: "time" } : n.rows_table != null ? { attr: "rows_table", timeKey: "time" } : n.rows_json != null ? { attr: "rows_json", timeKey: "time" } : { attr: "rows_ha", timeKey: "time" };
  }
  setSourceType(e) {
    if (!this._config) return;
    const n = e === "entity" || e === "json" || e === "manual" || e === "sensor" || T(e) ? e : "manual", i = { ...this._config, source_type: n }, s = n === "family_json" && this._config.source_type === "sensor";
    if (this.resetNoteDraftOnSourceChange(i), n === "family_json" && !i.family_json && (i.family_json = ze(s ? { attribute: i.source_attribute, time_key: i.source_time_key } : {})), T(n) && !i.family_members) {
      const r = s ? i.source_entity_legacy || i.source_entity : n === "family" && this._config.source_type === "entity" ? i.source_entity_integration || i.source_entity : "";
      i.family_members = Kt([{ entity: r }]);
    }
    if (T(n)) {
      this.emit(this.normalizeConfig(i));
      return;
    }
    n === "json" && i.json_url == null && (i.json_url = ""), n === "entity" && (i.source_entity == null && (i.source_entity = ""), i.source_attribute = "rows_table", i.source_time_key = "time"), n === "sensor" && (i.source_entity == null && (i.source_entity = ""), i.source_entity_integration = "", i.source_attribute = (i.source_attribute ?? "").toString().trim() || "plan", i.source_time_key = (i.source_time_key ?? "").toString().trim() || "Stunde"), this.emit(i);
  }
  setSourceEntity(e) {
    if (!this._config) return;
    const n = (e ?? "").toString().trim(), i = (this._config.source_type ?? "manual").toString();
    if (i === "sensor") {
      this.emit({
        ...this._config,
        source_type: "sensor",
        source_entity: n,
        source_entity_legacy: n
      });
      return;
    }
    if (i === "entity") {
      const s = (n ?? "").toString().trim();
      let r = "";
      s && (r = this.hass?.states?.[s]?.attributes?.week_offset_entity || yi(s)), this.emit({
        ...this._config,
        source_type: "entity",
        source_entity: n,
        source_entity_integration: n,
        source_attribute: "rows_table",
        source_time_key: "time",
        week_offset_entity: r
      });
      return;
    }
    this.emit({
      ...this._config,
      source_entity: n
    });
  }
  setJsonUrl(e) {
    this._config && this.emit({
      ...this._config,
      source_type: "json",
      json_url: (e ?? "").toString()
    });
  }
  renderSection(e, n, i) {
    const s = !!this._open[n], r = {
      general: ["Titel, Schultage und die grundlegende Ansicht.", "M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M10 17v4"],
      sources: ["Woher dein Stundenplan kommt.", "M4 4h16v5H4zM4 15h16v5H4zM8 9v6M16 9v6"],
      manual: ["Fächer, Zeiten und Pausen selbst eintragen.", "M4 4h16v16H4zM4 9h16M9 4v16M9 14h11"],
      filters: ["Fächer/Angebote gezielt ausblenden.", "M3 4h18l-7 8v7l-4 2v-9z"],
      dates: ["Klassenarbeiten und Erinnerungen nach Datum und Stunde.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15h8M12 12v6"],
      holidays: ["Ferien aus einem Kalender im Stundenplan kennzeichnen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15l3 3 5-5"],
      replacements: [T(this._config.source_type) ? "Fächer für alle Kinder umbenennen." : "Fächer dauerhaft umbenennen oder an einzelnen Tagen ersetzen.", "M4 7h14l-3-3M20 17H6l3 3M18 7l-3 3M6 17l3-3"],
      rolling: ["Ganze Woche oder ab heute: Ansicht und Zeitraum wählen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M9 15h6M13 13l2 2-2 2"],
      typography: ["Textgrößen und Abstände deiner Karte.", "M3 5h12M9 5v15M6 20h6M15 12h6M18 12v8"],
      highlights: ["Heute, aktuellen Unterricht und Pausen hervorheben.", "M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"],
      colors: ["Farben und Transparenz der Hervorhebungen.", "M12 3C8 8 5 11 5 15a7 7 0 0 0 14 0c0-4-3-7-7-12zM8 15a4 4 0 0 0 4 4"],
      appearance: ["Kartenflächen, Tabellenlinien und Transparenz.", "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11"]
    }, [a, o] = r[n] ?? ["", "M4 4h16v16H4z"];
    return c`
      <div class="section" data-section=${n}>
        <button type="button" class="sectionHead" aria-expanded=${String(s)} aria-controls=${`section-${n}`} @click=${() => this.toggleOpen(n)}>
          <svg class="sectionIcon" viewBox="0 0 24 24" aria-hidden="true"><path d=${o}></path></svg>
          <span class="sectionLabels"><span class="sectionTitle">${e}</span><span class="sectionDescription">${a}</span></span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d=${s ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}></path></svg>
        </button>
        ${s ? c`<div class="sectionBody" id=${`section-${n}`}>${i}</div>` : c``}
      </div>
    `;
  }
  getFilterSubjects() {
    const e = this._config;
    let n = [];
    if ((e.source_type ?? "manual") === "manual")
      n = [...e.rows ?? [], ...e.week_mode === "kw_parity" ? e.rows_b ?? [] : []];
    else if (e.source_type !== "json") {
      const s = new Me();
      s.hass = this.hass, e.source_type === "family_json" ? n = [...ni(this.hass, e).values()].flatMap((r) => Object.values(r.data?.weeks ?? {}).flatMap((a) => s.buildRowsFromArray({ ...e, source_time_key: "time" }, a) ?? [])) : n = e.source_type === "family" ? e.family_members.flatMap((r) => s.getRowsFromEntity({ ...e, source_time_key: "time" }, r.entity, "rows_table") ?? []) : s.getRowsResolved(e);
    }
    const i = [...e.hidden_subjects ?? []];
    for (const s of n ?? [])
      if (!R(s))
        for (const r of s.cells ?? [])
          for (const a of String(r).split(/\r?\n\s*\r?\n/)) {
            const o = mi(a);
            o && !/^[\s—–-]+$/.test(o) && i.push(o);
          }
    return bt(i).sort((s, r) => s.localeCompare(r, "de"));
  }
  renderSubjectAliases() {
    const e = this._config.subject_aliases ?? [], n = this._aliasDraft, i = (this._config.source_type ?? "manual") !== "manual" || this._config.show_subject_label;
    let s = !1;
    if (i) {
      const a = new Me();
      a.hass = this.hass;
      const o = Xn(this.hass, this._config, a.getActiveWeek(this._config));
      s = o?.view_service === 1 && o.provider === "schulmanager" && !o.loading && !o.meta?.source_interface;
    }
    const r = async (a) => {
      this._aliasDraft = { original: a?.subject, subject: a?.subject ?? "", name: a?.name ?? "" }, this.requestUpdate(), await this.updateComplete, this.shadowRoot.querySelector(".aliasForm input")?.focus();
    };
    return c`<div class="datedFields">
      ${i ? c`
        ${this.renderToggle("show_subject_label", "Kursbezeichnung anzeigen")}
        ${s ? c`<div class="infoBox" data-legacy-course-label-source>
          <strong>Die bisherige Schulmanager-Anbindung liefert keine Kursbezeichnungen.</strong>
          <div>Öffne in der <a href="/config/integrations/integration/stundenplan24_week" target="_blank" rel="noopener">Stundenplan Suite</a> beim verwendeten Eintrag <strong>Konfigurieren</strong> und wähle <strong>Neue Schulmanager-Schnittstelle verwenden</strong>. Der Schalter hier stellt die Datenquelle nicht um.</div>
        </div>` : y}
        <div class="hint">Die Anzeige ändert sich nur, wenn die Schule eine andere Kursbezeichnung liefert. Voraussetzung: Suite ab v0.5.0 mit neuer Schulmanager-Schnittstelle und Schulmanager Online ab v0.14.0. Eigene Umbenennungen haben Vorrang; Filter und Fachfarben bleiben unverändert.</div><hr>` : y}
      <strong>Dauerhaft umbenennen</strong>
      <div class="hint">In jeder Woche einen anderen Namen anzeigen, z. B. BSS → Sport. Filter und Fachfarben verwenden weiterhin das ursprüngliche Kürzel.</div>
      ${e.map((a) => c`<div class="aliasRule"><button type="button" class="spBtn" aria-label=${"Umbenennung bearbeiten: " + a.subject} @click=${() => r(a)}>${a.subject} → ${a.name}</button>
        <button type="button" class="datedRemove" aria-label=${"Umbenennung entfernen: " + a.subject}
          @click=${() => {
      n?.original === a.subject && (this._aliasDraft = null), this.setValue("subject_aliases", e.filter((o) => o !== a));
    }}>×</button></div>`)}
      ${n ? c`<form class="datedFields aliasForm" @submit=${(a) => {
      a.preventDefault();
      const o = a.currentTarget, l = o.elements.subject.value.trim(), d = o.elements.alias.value.trim();
      !l || !d || (this._aliasDraft = null, this.setValue("subject_aliases", si([...e.filter((h) => h.subject !== n.original), { subject: l, name: d }])));
    }}>
        <datalist id="alias-subjects">${this.getFilterSubjects().map((a) => c`<option value=${a}></option>`)}</datalist>
        <label>Fach / Kürzel<input required name="subject" list="alias-subjects" placeholder="z. B. BSS" .value=${n.subject} @input=${(a) => n.subject = a.target.value}></label>
        <label>Anzeigen als<input required name="alias" placeholder="z. B. Sport" .value=${n.name} @input=${(a) => n.name = a.target.value}></label>
        <button type="submit" class="spBtn">Zuordnung übernehmen</button>
        <button type="button" class="spBtn" @click=${() => {
      this._aliasDraft = null, this.requestUpdate();
    }}>Abbrechen</button>
      </form>` : c`<button type="button" class="spBtn" @click=${() => r(null)}>+ Umbenennung hinzufügen</button>`}
    </div>`;
  }
  renderFilterSettings() {
    if (!this._open.filters) return this.renderSection("Inhalte filtern", "filters", y);
    const e = this._config.hidden_subjects ?? [], n = this.getFilterSubjects(), i = new Me();
    i.hass = this.hass;
    const s = Vi(this.hass, this._config, i.getActiveWeek(this._config)), r = this.renderCardSubjectFilters(e, n, !!s);
    return this.renderSection("Inhalte filtern", "filters", c`
      ${s ? c`<div class="infoBox suiteFilters" data-suite-filters>
        <strong>Bereits durch die Suite ausgeblendet</strong>
        ${s.courses === null ? c`<p>Diese Suite-Version übermittelt noch keine Liste der ausgeblendeten Kurse.</p>` : s.courses.length ? c`<ul style="margin:8px 0;padding-left:20px;overflow-wrap:anywhere">
            ${s.courses.map((a) => c`<li>${a.label}</li>`)}
          </ul>` : c`<p>In der Suite sind keine Kurse ausgeblendet.</p>`}
        <div>Die Kursauswahl verwaltest du in den Einstellungen der Stundenplan Suite. Sie gilt für alle Karten mit dieser Quelle.</div>
      </div>
      <details class="additionalCardFilters">
        <summary>Zusätzliche Filter nur für diese Karte${e.length ? c`<span class="hint">${e.length} Fächer/Angebote zusätzlich ausgeblendet</span>` : y}</summary>
        ${r}
      </details>` : r}
    `);
  }
  renderCardSubjectFilters(e, n, i) {
    return c`
      <div class="hint">Wähle die Fächer/Angebote aus, an denen dein Kind nicht teilnimmt. Nur diese Karte wird gefiltert; die Quelldaten bleiben unverändert.</div>
      ${n.length ? c`<div class="subjectChoices" role="group" aria-label="Zum Ausblenden auswählen">
        ${n.map((s) => c`<label class="subjectChoice">
          <input type="checkbox" .checked=${e.some((r) => xe(r) === xe(s))}
            @change=${(r) => this.setValue("hidden_subjects", r.target.checked ? bt([...e, s]) : e.filter((a) => xe(a) !== xe(s)))}>
          <span>${s}</span>
        </label>`)}
      </div>` : c`<div class="hint">Keine Fächer/Angebote in der aktuellen Quelle gefunden. Du kannst sie unten selbst ergänzen.</div>`}
      <form class="subjectAdd" @submit=${(s) => {
      s.preventDefault();
      const r = s.currentTarget.elements.namedItem("subject");
      r.value.trim() && (this.setValue("hidden_subjects", bt([...e, r.value])), r.value = "");
    }}>
        <label>Fächer/Angebote ergänzen<input name="subject" type="text" placeholder="z. B. Ess/Spi GT" autocomplete="off"></label>
        <button type="submit" class="spBtn">Hinzufügen</button>
      </form>
      <div class="hint">Verglichen wird der vollständige Fachname in der ersten Zeile, nicht Raum, Lehrkraft oder Hinweise. Groß-/Kleinschreibung spielt keine Rolle. Neue Namen werden nicht automatisch ausgewählt.</div>
      ${e.length ? c`<div class="infoBox slim">${e.length} Fächer/Angebote ausgeblendet. Vollständig leere Endzeilen werden gekürzt. „Nach der letzten Stunde“ berücksichtigt nur die verbleibenden Einträge des jeweiligen Tages.</div>
        <button type="button" class="spBtn" @click=${() => this.setValue("hidden_subjects", [])}>${i ? "Kartenfilter zurücksetzen" : "Alle Einträge wieder anzeigen"}</button>` : y}
    `;
  }
  updateDatedEntry(e, n) {
    const i = this.noteKey();
    if (e === -1 || e === -2) {
      const r = e === -1 ? "_datedDraftEntry" : "_datedReplacementDraft";
      if (!this[r]) return;
      this[r] = { ...this[r], ...n };
      const a = { ...this[r], enabled: !0 };
      if (i === "family_notes" ? It(a, Ut(this._config.family_members)) : qe(a)) {
        this.requestUpdate();
        return;
      }
      const o = this._config[i] ?? [], l = this[r];
      this[r] = null, this._datedOpen = o.length, this.setValue(i, [...o, l]);
      return;
    }
    const s = [...this._config[i] ?? []];
    s[e] = { ...s[e], ...n }, this.setValue(i, s);
  }
  renderDatedSettings(e = "note") {
    const n = e === "replace", i = n ? "replacements" : "dates", s = n ? "Fachnamen & Abweichungen" : "Termine und Hinweise eintragen";
    if (!this._open[i]) return this.renderSection(s, i, y);
    const r = this._config, a = this.noteKey(), o = r[a] ?? [], l = a === "family_notes", d = l ? Ut(r.family_members) : null, h = o.map((f, v) => ({ raw: f, index: v })).filter(({ raw: f }) => f?.action === "replace" === n), u = h.filter(({ raw: f }) => !Sn(f, this._datedToday));
    !n && this._datedDraftEntry && u.push({ raw: this._datedDraftEntry, index: -1 }), n && this._datedReplacementDraft && u.push({ raw: this._datedReplacementDraft, index: -2 });
    const p = h.filter(({ raw: f }) => Sn(f, this._datedToday)), g = (f) => Array.isArray(f) ? f.join(", ") : typeof f == "string" ? f : "", m = ({ raw: f, index: v }) => {
      const b = f && typeof f == "object" ? f : {}, j = l ? It(f, d) : qe(f), z = _e(b), N = Zn(b, this._datedToday);
      return c`<details class="datedEntry" data-entry-index=${v} .open=${this._datedOpen === v}>
          <summary><span class="datedTitle">${n ? `${b.subject || "Fach"} → ${b.text || "Neuer Fachname"}` : N.title}</span><span class="datedMeta">${l ? (d.get(b.target) ?? "Kind auswählen") + " · " : ""}${v < 0 ? "Entwurf · " : ""}${N.detail}</span>
            <button type="button" class="datedRemove" aria-label=${v < 0 ? "Entwurf verwerfen" : "Eintrag entfernen"}
              title=${v < 0 ? "Entwurf verwerfen" : `${N.title} entfernen`} @click=${(k) => {
        if (k.preventDefault(), k.stopPropagation(), this._datedOpen = -1, v < 0) {
          this[v === -1 ? "_datedDraftEntry" : "_datedReplacementDraft"] = null, this.requestUpdate();
          return;
        }
        this.setValue(a, o.filter((_, $) => $ !== v));
      }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          </summary>
          <div class="datedFields">
            ${v < 0 ? c`<div class="hint">${n ? "Noch nicht übernommen. Erst mit ursprünglichem Fach, neuem Fachnamen und Datum wird daraus eine Abweichung." : "Noch nicht übernommen. Erst mit Text, Datum und Stunde wird daraus ein Termin. Weitere Fachklicks ändern nur diesen Entwurf."}</div>` : y}
            <label class="subjectChoice"><input type="checkbox" .checked=${b.enabled !== !1}
              @change=${(k) => this.updateDatedEntry(v, { enabled: k.target.checked })}><span>Aktiv</span></label>
            ${l ? c`<label>Für wen?<select aria-label="Für wen?" @change=${(k) => this.updateDatedEntry(v, { target: k.target.value })}>
              <option value="" disabled .selected=${!d.has(b.target)}>${b.target ? "Kind nicht mehr verfügbar" : "Kind auswählen"}</option>
              ${[...d].map(([k, _]) => c`<option value=${k} .selected=${b.target === k}>${_}</option>`)}
            </select></label>` : y}
            ${n ? c`<label>Ursprüngliches Fach<input type="text" .value=${b.subject ?? ""} placeholder="z. B. Sport oder Mathe"
              @change=${(k) => this.updateDatedEntry(v, { subject: k.target.value })}></label>` : z ? y : c`<details class="legacyAssignment"><summary>Bisherige Fachzuordnung: ${b.subject || "nicht angegeben"}</summary>
              <div class="datedFields"><div class="hint">Dieser ältere Eintrag gilt weiterhin nur beim gewählten Fach. Für die Umstellung Unterrichtsstunden angeben; danach gilt er dort unabhängig vom Fachnamen.</div>
              <label>Fach für bisherigen Eintrag<input type="text" .value=${b.subject ?? ""} @change=${(k) => this.updateDatedEntry(v, { subject: k.target.value })}></label>
              <button type="button" class="spBtn" ?disabled=${!g(b.periods).trim()} @click=${() => {
        const k = { ...b, match: "period" };
        delete k.subject;
        const _ = [...o];
        _[v] = k, this.setValue(this.noteKey(), _);
      }}>Auf Datum und Stunde umstellen</button></div>
            </details>`}
            <label>${b.action === "replace" ? "Neuer Fachname" : "Termin / Hinweis"}<input type="text" data-note-text .value=${b.text ?? ""}
              placeholder=${b.action === "replace" ? "z. B. Schwimmen" : "z. B. Schulaufgabe"}
              @change=${(k) => this.updateDatedEntry(v, { text: k.target.value })}></label>
            <label>${z ? "Unterrichtsstunden" : "Stunden (optional)"}<input type="text" .value=${g(b.periods)} placeholder="z. B. 1, 2"
              @change=${(k) => this.updateDatedEntry(v, { periods: k.target.value })}></label>
            <div class="hint">${z ? "Nummern der Unterrichtsstunden, z. B. 1 oder 1, 2. Der Termin gilt dort unabhängig vom Fachnamen." : "Leer lassen = alle Stunden des gewählten Fachs. Für einzelne Unterrichtsstunden z. B. 1, 2 eintragen."}</div>
            <div class="dateAdd"><label>Datum auswählen<input type="date" aria-label="Datum auswählen"></label>
              <button type="button" class="spBtn" @click=${(k) => {
        const _ = k.currentTarget.parentElement.querySelector("input");
        if (!_.value || !_.checkValidity()) {
          _.reportValidity();
          return;
        }
        const $ = g(b.dates ?? b.date).split(/[,;\n]/).map((x) => x.trim()).filter(Boolean);
        this.updateDatedEntry(v, { dates: [.../* @__PURE__ */ new Set([...$, _.value])] });
      }}>Datum hinzufügen</button>
            </div>
            <label>Termine (JJJJ-MM-TT, mit Komma getrennt)<textarea rows="2" .value=${g(b.dates ?? b.date)}
              @change=${(k) => this.updateDatedEntry(v, { dates: k.target.value })}></textarea></label>
            ${b.action !== "replace" ? c`<details class="datedColors"><summary>Hinweisfarben (optional)</summary>
              <div class="datedFields">
                <div class="hint">Färbt nur den Hinweis, nicht die Fachzelle. Ohne Auswahl bleibt die bisherige Darstellung erhalten.</div>
                ${this.renderColorPicker("Hinweis: Text", ie(b.color), (k) => this.updateDatedEntry(v, { color: ie(k) }), "#ffffff")}
                ${this.renderColorPicker("Hinweis: Hintergrund", ie(b.background), (k) => this.updateDatedEntry(v, { background: ie(k) }), "#ffeb3b", 0.25)}
              </div>
            </details>` : y}
            ${j ? c`<div class="hint" role="status">${j} Dieser Eintrag wird noch nicht angewendet.</div>` : y}
          </div>
        </details>`;
    };
    return this.renderSection(s, i, c`
      ${n ? c`${this.renderSubjectAliases()}<hr><strong>An bestimmten Tagen ersetzen</strong>` : y}
      ${l ? c`<div class="hint">Klicke auf eine Stunde in der Vorschau oder auf „+ Termin hinzufügen“. Für gemeinsame Hinweise wähle „Alle Kinder“. Die Zuordnung folgt dem Wochensensor, auch wenn du das Kind umbenennst.</div>` : y}
      ${!n && !l ? c`<div class="datedFields">
        ${this.isHaEntityPickerAvailable() ? c`<ha-entity-picker
          .hass=${this.hass} .value=${r.calendar_entity ?? ""} .includeDomains=${["calendar"]}
          .label=${"Kalender für Termine (optional)"} .allowCustomEntity=${!1}
          @value-changed=${(f) => {
      f.stopPropagation(), this.setValue("calendar_entity", f.detail?.value ?? "");
    }}
        ></ha-entity-picker>` : c`<label>Kalender für Termine (optional)<select aria-label="Kalender für Termine (optional)"
          .value=${r.calendar_entity ?? ""} @change=${(f) => this.setValue("calendar_entity", f.target.value)}>
          <option value="">Kein Kalender</option>
          ${Object.keys(this.hass?.states ?? {}).filter((f) => f.startsWith("calendar.")).sort().map((f) => c`<option value=${f} ?selected=${r.calendar_entity === f}>${this.hass.states[f].attributes?.friendly_name ?? f}</option>`)}
        </select></label>`}
        <div class="hint">Ganztägige Einzeltermine im Kalender anlegen, z. B. „Mathearbeit [3,4]“ oder „Pasta [Essen]“. Andere Termine bleiben im Kalender. Nur die Editorvorschau zeigt, wie viele übersprungen wurden. Die Karte prüft die nächsten 60 Tage alle 5 Minuten.</div>
      </div>` : y}
      ${!n && !l ? c`${this.renderToggle("show_upcoming_notes", "Anstehende Termine unter der Tabelle anzeigen")}
        <div class="hint">Standardmäßig aus. Hinweise in den Unterrichtsstunden bleiben sichtbar; gespeicherte Termine werden nicht gelöscht.</div>` : y}
      ${l ? y : c`<div class="hint">${n ? "Gib das ursprüngliche Fach und den neuen Fachnamen ein, z. B. Schwimmen → Sport. Wähle die Tage, an denen die Änderung gelten soll. Die Quelldaten bleiben unverändert; kein automatischer Zweiwochenwechsel." : "Klicke auf „+ Termin hinzufügen“ oder auf ein Fach in der Vorschau, um einen Termin oder Hinweis anzulegen. Zukünftige Termine sind auch ohne geladenen Stundenplan über die Datumseingabe möglich. Vorhandene Hinweise kannst du zum Bearbeiten anklicken."}</div>`}
      ${!n && this._datedReadOnly ? c`<div class="hint" role="status">Dieser Hinweis gehört zu keinem lokalen Termin. Hinweise aus einem Kalender oder einer Sensorquelle bitte dort bearbeiten.</div>` : y}
      ${!n && r.source_type === "manual" ? c`<div class="hint">Solange dieser Bereich geöffnet ist, legt ein Vorschauklick einen Termin an. Zum Bearbeiten der Fächer diesen Bereich schließen.</div>` : y}
      ${u.length ? y : c`<div class="infoBox slim">${n ? "Keine aktuellen oder zukünftigen Abweichungen." : !l && (r.calendar_entity || r.dated_entries_entity) ? "Keine aktuellen oder zukünftigen manuell eingetragenen Hinweise." : "Keine aktuellen oder zukünftigen Hinweise."}</div>`}
      ${u.map(m)}
      <button type="button" class="spBtn" @click=${async () => {
      if (!n) {
        await this.addDatedNote();
        return;
      }
      this._datedReplacementDraft ?? (this._datedReplacementDraft = { action: e, subject: "", text: "", dates: [] }), this._datedOpen = -2, this.requestUpdate(), await this.updateComplete;
      const f = this.shadowRoot.querySelector('[data-entry-index="-2"] input[type="text"]');
      f?.focus(), f?.scrollIntoView({ block: "nearest" });
    }}>${n ? "+ Abweichung hinzufügen" : "+ Termin hinzufügen"}</button>
      ${p.length ? c`<details class="pastDatedEntries">
        <summary>Vergangene Termine (${p.length})</summary>
        <div class="hint">Alle Termine dieser Einträge liegen vor heute. Sie bleiben bearbeitbar und im früheren Stundenplan sichtbar. Ein neuer zukünftiger Termin macht einen Eintrag wieder aktuell.</div>
        ${p.map(m)}
      </details>` : y}
      ${n ? c`<div class="hint">Erkennbare Ausfall- und Vertretungshinweise werden nicht ersetzt. Bei widersprüchlichen Abweichungen bleibt das Original stehen.</div>` : y}
      ${(l ? ii(r) : vt(r, this.hass)).warnings.map((f) => c`<div class="hint" role="status">${f}</div>`)}
    `);
  }
  renderHolidaySettings() {
    const e = this._config;
    return this._open.holidays ? this.renderSection("Ferien", "holidays", c`<div class="datedFields">
      ${this.isHaEntityPickerAvailable() ? c`<ha-entity-picker
        .hass=${this.hass} .value=${e.holiday_calendar_entity ?? ""} .includeDomains=${["calendar"]}
        .label=${"Ferienkalender (optional)"} .allowCustomEntity=${!1}
        @value-changed=${(n) => {
      n.stopPropagation(), this.setValue("holiday_calendar_entity", n.detail?.value ?? "");
    }}
      ></ha-entity-picker>` : c`<label>Ferienkalender (optional)<select aria-label="Ferienkalender (optional)"
        .value=${e.holiday_calendar_entity ?? ""} @change=${(n) => this.setValue("holiday_calendar_entity", n.target.value)}>
        <option value="">Kein Ferienkalender</option>
        ${Object.keys(this.hass?.states ?? {}).filter((n) => n.startsWith("calendar.")).sort().map((n) => c`<option value=${n} ?selected=${e.holiday_calendar_entity === n}>${this.hass.states[n].attributes?.friendly_name ?? n}</option>`)}
      </select></label>`}
      <div class="hint">Wähle z. B. den Schulmanager-Kalender. Ganztägige Ferieneinträge erscheinen über der Tabelle und an den passenden Tagen, auch wenn sie mehrere Tage dauern. Unterricht und Termine bleiben unverändert.</div>
      <details><summary>Welche Einträge zählen als Ferien?</summary>
        <div class="hint">Nur diese vollständigen Namen werden erkannt (Groß-/Kleinschreibung egal): ${qn.join(", ")}. Elternabende, Ferienbetreuung und andere Schultermine zählen nicht dazu. Der Kalender wird alle 5 Minuten für den angezeigten Zeitraum geprüft.</div>
        <label>Zusätzliche Ferienbezeichnungen<textarea rows="2" aria-label="Zusätzliche Ferienbezeichnungen"
          placeholder="Ein vollständiger Terminname pro Zeile"
          .value=${Qe(e.holiday_extra_titles).join(`
`)}
          @change=${(n) => this.setValue("holiday_extra_titles", Qe(n.target.value))}></textarea></label>
        <div class="hint">Nur eindeutige Bezeichnungen für schulfreie Tage ergänzen. Keine Teilwörter oder allgemeinen Schultermine.</div>
      </details>
    </div>`) : this.renderSection("Ferien", "holidays", y);
  }
  onToggle(e, n) {
    const i = !!e?.target?.checked;
    this.setValue(n, i);
  }
  onText(e, n) {
    if (!this._config) return;
    const i = e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value ?? e?.target?.checked ?? "";
    this.emit({
      ...this._config,
      [n]: i
    });
  }
  getManualRowsKey() {
    return this._config?.week_mode === "kw_parity" && this._manualWeek === "B" ? "rows_b" : "rows";
  }
  getManualRows() {
    const e = this.getManualRowsKey();
    return Array.isArray(this._config?.[e]) ? this.clone(this._config[e]) : [];
  }
  emitManualRows(e) {
    if (!this._config) return;
    const n = this.getManualRowsKey();
    this.emit({ ...this._config, [n]: e });
  }
  async scrollToManualRow(e, n) {
    if (await this.updateComplete, !this.isConnected || this._config?.source_type !== "manual" || this.getManualRowsKey() !== n || !this._open.manual) return;
    const i = this.shadowRoot?.querySelectorAll(".rowPanel")[e];
    if (!i?.open) return;
    const s = i.querySelector("summary");
    s?.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" }), s?.focus({ preventScroll: !0 });
  }
  addManualRow() {
    if (!this._config) return;
    const e = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], n = this.getManualRows(), i = { time: `${n.length + 1}.`, cells: Array.from({ length: e.length }, () => "") };
    this._rowOpen = { ...this._rowOpen, [n.length]: !0 }, n.push(i), this.emitManualRows(n), this.scrollToManualRow(n.length - 1, this.getManualRowsKey());
  }
  insertManualRowBelow(e) {
    if (!this._config) return;
    const n = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], i = this.getManualRows(), s = { time: `${e + 2}.`, start: "", end: "", cells: Array.from({ length: n.length }, () => "") };
    i.splice(e + 1, 0, s), this.emitManualRows(i);
  }
  insertManualBreakBelow(e) {
    if (!this._config) return;
    const n = this.getManualRows();
    n.splice(e + 1, 0, { break: !0, time: "", label: "Pause" }), this.emitManualRows(n);
  }
  removeManualRow(e) {
    if (!this._config) return;
    const n = this.getManualRows();
    n.splice(e, 1), this.emitManualRows(n);
  }
  updateManualRow(e, n) {
    if (!this._config) return;
    const i = this.getManualRows(), s = i[e];
    i[e] = { ...s, ...n }, this.emitManualRows(i);
  }
  updateManualCell(e, n, i) {
    if (!this._config) return;
    const s = this.getManualRows(), r = s[e];
    if (!r || R(r)) return;
    const a = r, o = Array.isArray(a.cells) ? a.cells.slice() : [];
    o[n] = i, s[e] = { ...a, cells: o }, this.emitManualRows(s);
  }
  addLessonRow() {
    this.addManualRow();
  }
  addBreakRow() {
    if (!this._config) return;
    const e = this.getManualRows();
    this._rowOpen = { ...this._rowOpen, [e.length]: !0 }, e.push({ break: !0, time: "", label: "Pause" }), this.emitManualRows(e), this.scrollToManualRow(e.length - 1, this.getManualRowsKey());
  }
  toggleManualBreak(e, n) {
    if (!this._config) return;
    const i = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], s = this.getManualRows(), r = s[e];
    if (r) {
      if (n) {
        const a = (r.time ?? "").toString(), o = (r.label ?? "Pause").toString();
        s[e] = { break: !0, time: a, label: o };
      } else {
        const a = (r.time ?? "").toString();
        s[e] = { time: a, start: "", end: "", cells: Array.from({ length: i.length }, () => "") };
      }
      this.emitManualRows(s);
    }
  }
  updateManualCellStyle(e, n, i) {
    if (!this._config) return;
    const s = this.getManualRows(), r = s[e];
    if (!r || R(r)) return;
    const a = r, o = Array.isArray(a.cell_styles) ? a.cell_styles.slice() : [], l = o[n] ?? {};
    o[n] = { ...l, ...i }, s[e] = { ...a, cell_styles: o }, this.emitManualRows(s);
  }
  renderManualRows() {
    if (!this._config) return c``;
    const e = this._config, n = e.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], i = e.week_mode === "kw_parity", s = i && this._manualWeek === "B" ? "B" : "A", r = s === "B" && Array.isArray(e.rows_b) ? e.rows_b : Array.isArray(e.rows) ? e.rows : [];
    return c`
      <div class="manualWeekBox">
        <div class="optRow">
          <div>
            <div class="optTitle">Wechselwochen A/B</div>
            <div class="sub">Zwei manuelle Pläne automatisch nach Kalenderwoche wechseln.</div>
          </div>
          <ha-switch
            .checked=${i}
            @change=${(a) => {
      const o = !!a?.target?.checked, l = Array.isArray(e.rows_b) && e.rows_b.length ? e.rows_b : this.clone(e.rows ?? []);
      this._manualWeek = "A", this._rowOpen = {}, this.emit({ ...e, week_mode: o ? "kw_parity" : "off", rows_b: l });
    }}
          ></ha-switch>
        </div>

        ${i ? c`
          <ha-form
            .hass=${this.hass}
            .data=${{ week_a_is_even_kw: Y(e.week_a_is_even_kw, !0) }}
            .schema=${[{
      name: "week_a_is_even_kw",
      selector: {
        select: {
          mode: "dropdown",
          options: [
            { value: !0, label: "Woche A = gerade Kalenderwoche" },
            { value: !1, label: "Woche A = ungerade Kalenderwoche" }
          ]
        }
      }
    }]}
            .computeLabel=${() => "Zuordnung der Woche A"}
            @value-changed=${(a) => {
      const o = a?.detail?.value?.week_a_is_even_kw;
      typeof o == "boolean" && this.setValue("week_a_is_even_kw", o);
    }}
          ></ha-form>

          <div class="manualWeekTabs">
            ${["A", "B"].map((a) => c`
              <button
                type="button"
                class=${`spBtn ${s === a ? "spBtnActive" : ""}`}
                @click=${() => {
      this._manualWeek = a, this._rowOpen = {}, this.requestUpdate();
    }}
              >Woche ${a} bearbeiten</button>
            `)}
          </div>
          <div class="hint">Aktuell bearbeitest du Woche ${s}. Die Karte zeigt automatisch den zur Kalenderwoche passenden Plan.</div>
        ` : c``}
      </div>

      ${r.length ? c`<div class="rowsTop">
        <div class="rowsTitle">Stundenplan${i ? ` · Woche ${s}` : ""}</div>

        <div class="btnBar">
          <div class="toggleInline">
            <div class="toggleText">Zellfarben</div>
            <ha-switch
              .checked=${!!this._showCellStyles}
              @change=${(a) => {
      this._showCellStyles = !!a?.target?.checked, this.requestUpdate();
    }}
            ></ha-switch>
          </div>

          <button type="button" class="spBtn manualAdd" @click=${this.addLessonRow}>+ Stunde</button>
          <button type="button" class="spBtn manualAdd" @click=${this.addBreakRow}>+ Pause</button>
        </div>
      </div>

      <div class="sub" style="margin-bottom:10px;">
        Pro Zeile: Zeit sowie optional Start und Ende. Ein Klick in der Vorschau öffnet direkt die passende Zelle.
      </div>
      ` : c`<div class="manualEmpty">
        <div class="rowsTitle">${i ? `Woche ${s}: Noch keine Einträge` : "Noch keine Stunden angelegt"}</div>
        <div class="hint">Lege zuerst eine Stunde an, um Zeiten und Fächer einzutragen. Die Eingabefelder öffnen sich automatisch.</div>
        <div class="btnBar">
          <button type="button" class="spBtn manualAdd manualAddPrimary" @click=${this.addLessonRow}>Erste Stunde hinzufügen</button>
          <button type="button" class="spBtn manualAdd" @click=${this.addBreakRow}>+ Pause</button>
        </div>
      </div>`}

      ${r.map((a, o) => {
      const l = R(a), d = l ? `Pause · ${(a.time ?? "").toString()}` : `Stunde · ${(a.time ?? "").toString()}`, h = a, u = (h.start ?? "").toString(), p = (h.end ?? "").toString(), g = (a.label ?? "Pause").toString();
      return c`
          <details
            class="rowPanel"
            ?open=${this._rowOpen?.[o] ?? !1}
            @toggle=${(m) => {
        try {
          this._rowOpen[o] = !!m?.target?.open;
        } catch {
        }
      }}
          >
            <summary>
              <div class="rowHead">
                <div class="rowHeadTitle">${d || `Zeile ${o + 1}`}</div>
                <div class="rowHeadMeta">${l ? g : `${u || "Start?"} – ${p || "Ende?"}`}</div>
              </div>
            </summary>

            <div class="rowBody">
              <div class="grid2">
                <ha-input
                  label="Zeit / Stunde"
                  .value=${(a.time ?? "").toString()}
                  placeholder="z. B. 1. 08:00–08:45"
                  @input=${(m) => this.updateManualRow(o, { time: m?.target?.value ?? "" })}
                ></ha-input>

                <div class="optRow">
                  <div>
                    <div class="optTitle">Pause</div>
                    <div class="sub">Zeile als Pause rendern (colspan).</div>
                  </div>
                  <ha-switch .checked=${l} @change=${(m) => this.toggleManualBreak(o, !!m?.target?.checked)}></ha-switch>
                </div>
              </div>

              ${l ? c`
                    <ha-input
                      label="Pausentext"
                      .value=${g}
                      placeholder="z. B. Große Pause"
                      @input=${(m) => this.updateManualRow(o, { label: m?.target?.value ?? "" })}
                    ></ha-input>
                  ` : c`
                    <div class="grid2" style="margin-top:10px;">
                      <ha-input
                        label="Start (HH:MM)"
                        .value=${u}
                        @input=${(m) => this.updateManualRow(o, { start: m?.target?.value ?? "" })}
                      ></ha-input>
                      <ha-input
                        label="Ende (HH:MM)"
                        .value=${p}
                        @input=${(m) => this.updateManualRow(o, { end: m?.target?.value ?? "" })}
                      ></ha-input>
                    </div>

                    <div class="cellsGrid">
                      ${n.map((m, f) => {
        const v = (h.cells?.[f] ?? "").toString(), b = (Array.isArray(h.cell_styles) ? h.cell_styles?.[f] : void 0) ?? {}, j = typeof b?.bg_alpha == "number" && !Number.isNaN(b.bg_alpha) ? b.bg_alpha : 0.18;
        return c`
                          <div class="cellEditor">
                            <div class="cellEditorHead">${m}</div>

                            <textarea
                              class="lessonArea" rows="2"
                              .value=${v}
                              @input=${(z) => this.updateManualCell(o, f, z?.target?.value ?? "")}
                              placeholder="Fach&#10;Raum&#10;Lehrer + Info-Zeilen"
                            ></textarea>

                            <div class=${this._showCellStyles ? "cellStyles" : "cellStyles cellStyles--hidden"}>
                              ${this.renderColorPicker("Hintergrund", gi(b) ?? "", (z) => {
          const N = Wt(z);
          this.updateManualCellStyle(o, f, z ? { bg: z, bg_alpha: N.alpha } : { bg: "", bg_alpha: 0.18 });
        }, "#2196f3", j)}
                              ${this.renderColorPicker("Text", b.color ?? "", (z) => this.updateManualCellStyle(o, f, { color: z }), "#ffffff")}
                            </div>
                          </div>
                        `;
      })}
                    </div>
                  `}

              <div class="rowFoot">
                <div class="rowActions">
                  <button type="button" class="spBtn" @click=${() => this.insertManualRowBelow(o)}>+ Stunde darunter</button>
                  <button type="button" class="spBtn" @click=${() => this.insertManualBreakBelow(o)}>+ Pause darunter</button>
                </div>
                <button type="button" class="spBtn spBtnDanger" @click=${() => this.removeManualRow(o)}>Löschen</button>
              </div>
            </div>
          </details>
        `;
    })}
    `;
  }
  isHaEntityPickerAvailable() {
    return typeof customElements < "u" && !!customElements.get("ha-entity-picker");
  }
  renderToggle(e, n, i = !1) {
    return c`<label class="toggleRow"><span>${n}</span><ha-switch
      .checked=${Y(this._config[e], i)}
      @change=${(s) => this.onToggle(s, e)}></ha-switch></label>`;
  }
  renderColorPicker(e, n, i, s = "#2196f3", r = 1, a = !1) {
    const o = Wt(n, s, r), l = a && o.alpha === 0 ? r : o.alpha, d = [
      ["#03a9f4", "Blau"],
      ["#009688", "Türkis"],
      ["#4caf50", "Grün"],
      ["#ffeb3b", "Gelb"],
      ["#ff9800", "Orange"],
      ["#f44336", "Rot"],
      ["#e91e63", "Pink"],
      ["#9c27b0", "Violett"],
      ["#ffffff", "Weiß"],
      ["#212121", "Dunkel"]
    ], h = (u, p) => {
      const g = en(u);
      g && i(`rgba(${g.r}, ${g.g}, ${g.b}, ${Math.round(p * 100) / 100})`);
    };
    return c`<fieldset class="colorPicker">
      <legend>${e}</legend>
      <div class="palette">
        ${d.map(([u, p]) => c`<button type="button" class="swatch"
          style=${`--swatch:${u}`} title=${p} aria-label=${`${e}: ${p}`}
          aria-pressed=${o.hex.toLowerCase() === u}
          @click=${() => h(u, l)}></button>`)}
        <input type="color" class="customColor" aria-label=${`${e}: eigene Farbe`}
          title="Eigene Farbe" .value=${o.hex} @input=${(u) => h(u.target.value, l)} />
      </div>
      <label class="opacityControl"><span>Transparenz</span>
        <input type="range" min="0" max="100" aria-label=${`${e}: Transparenz`}
          .value=${String(Math.round((1 - o.alpha) * 100))}
          @input=${(u) => h(o.hex, 1 - Number(u.target.value) / 100)} />
        <output>${Math.round((1 - o.alpha) * 100)}%</output>
      </label>
      <div class="colorFooter"><span class="colorPreview" style=${`background:${n || s}`}></span>
        ${a ? c`<button type="button" class="resetColor" aria-label=${`${e}: Kein Hintergrund`}
          aria-pressed=${n === "transparent"} @click=${() => i("transparent")}>Kein Hintergrund</button>` : y}
        <button type="button" class="resetColor" @click=${() => i("")}>Zurücksetzen</button>
        <details class="colorAdvanced"><summary>Farbcode</summary>
          <input aria-label=${`${e}: Farbcode`} .value=${n ?? ""}
            @change=${(u) => i(u.target.value)} />
        </details>
      </div>
    </fieldset>`;
  }
  renderConfigColor(e, n, i, s = 1) {
    return this.renderColorPicker(e, this._config[n], (r) => {
      this.setValue(n, r || Me.getStubConfig()[n]);
    }, i, s);
  }
  renderLessonStatusColors() {
    const e = (n, i, s, r = 1, a = !1) => this.renderColorPicker(n, this._config[i] ?? "", (o) => {
      const l = { ...this._config }, d = bi({ [i]: o })[i];
      d ? l[i] = d : delete l[i], this.emit(l);
    }, s, r, a);
    return c`<details class="subjectColors" data-lesson-status-colors>
      <summary>Ausfall & Änderungen</summary>
      <div class="hint">Gilt nur für diese Karte. Keine eigene Farbe bedeutet: Farben der Datenquelle verwenden. Bei Ausfall und Änderung in derselben Zelle hat der Ausfall beim Hintergrund Vorrang.</div>
      ${this.renderToggle("strike_cancelled_subject", "Ausgefallenes Fach durchstreichen")}
      <div class="stack">
        ${Object.values(Le).map((n) => c`
          ${e(`${n.label}: Hintergrund`, n.background, n.bg, n.alpha, !0)}
          ${e(`${n.label}: Text`, n.color, n.fg)}`)}
      </div>
    </details>`;
  }
  updateSubjectColor(e, n) {
    const i = [...this._config.subject_colors];
    i[e] = { ...i[e], ...n }, this.setValue("subject_colors", Qn(i));
  }
  renderSubjectColors() {
    const e = this._config.subject_colors ?? [];
    return c`<details class="subjectColors">
      <summary>Farben pro Fach</summary>
      <div class="hint">Wähle ein Fach oder trage sein Kürzel wie im Stundenplan ein. Die Farben gelten für alle Datenquellen und bleiben beim Wochenwechsel erhalten. Eigene Zellfarben und Highlights haben Vorrang.</div>
      <datalist id="subject-color-options">${this.getFilterSubjects().map((n) => c`<option value=${n}></option>`)}</datalist>
      <div class="stack">
        ${e.map((n, i) => c`<details class="subjectColorRule" open>
          <summary>${n.subject || "Neues Fach"}</summary>
          <label>Fach / Kürzel<input class="subjectColorName" list="subject-color-options" aria-label="Fach für Farbe" placeholder="z. B. M oder Mathe" .value=${n.subject}
            @change=${(s) => this.updateSubjectColor(i, { subject: s.target.value })}></label>
          ${this.renderColorPicker("Hintergrund", n.background, (s) => this.updateSubjectColor(i, { background: s }), "#03a9f4", 0.25)}
          ${this.renderColorPicker("Text", n.color, (s) => this.updateSubjectColor(i, { color: s }), "#ffffff")}
          <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", e.filter((s, r) => r !== i))}>Fachfarbe entfernen</button>
        </details>`)}
        <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", [...e, { subject: "", background: "", color: "" }])}>+ Fachfarbe hinzufügen</button>
      </div>
    </details>`;
  }
  renderAppearanceColor(e) {
    const n = getComputedStyle(this).getPropertyValue(e.theme).trim(), i = Wt(n, e.fallback).hex;
    return this.renderColorPicker(e.label, this._config[e.key] ?? "", (s) => {
      const r = { ...this._config }, a = Jt({ [e.key]: s })[e.key];
      a ? r[e.key] = a : delete r[e.key], this.emit(r);
    }, i);
  }
  renderTypographyInput(e) {
    return c`<ha-input
      label=${e.label} type="number" min=${e.min} max=${e.max} step="1"
      placeholder="Standard" .value=${String(this._config[e.key] ?? "")}
      @change=${(n) => {
      const i = Zt({ [e.key]: n.target.value })[e.key], s = { ...this._config };
      i == null ? delete s[e.key] : s[e.key] = i, this.emit(s);
    }}
    ></ha-input>`;
  }
  resetTypography() {
    const e = { ...this._config, title_font_size: 20 };
    for (const { key: n } of Fe) delete e[n];
    this.emit(e);
  }
  renderFamilyJsonFields(e, n, i) {
    return c`<div class="grid2">
      ${[["attribute", "Attribut"], ["time_key", "Time-Key"]].map(([s, r]) => c`<label>${r}
        <input type="text" .value=${e[s] ?? ""} placeholder=${n[s]}
          @change=${(a) => i({ [s]: a.target.value.trim() })}>
      </label>`)}
    </div>`;
  }
  renderFamilyJsonMember(e, n, i) {
    const s = typeof e.attribute == "string" || typeof e.time_key == "string";
    return c`${this.isHaEntityPickerAvailable() ? c`<ha-entity-picker
      .hass=${this.hass} .value=${e.entity} .includeDomains=${["sensor"]} .label=${"Sensor (JSON)"}
      @value-changed=${(r) => {
      r.stopPropagation();
      const a = r.detail?.value, o = typeof a == "string" ? a : a?.entity_id ?? "";
      o !== e.entity && i({ entity: o });
    }}></ha-entity-picker>` : c`<label>Sensor (JSON)
        <input type="text" placeholder="sensor.wochenplan_json" .value=${e.entity}
          @change=${(r) => i({ entity: r.target.value.trim() })}>
      </label>`}
      <label><input type="checkbox" .checked=${s} @change=${(r) => i(r.target.checked ? { attribute: "", time_key: "" } : { attribute: void 0, time_key: void 0 })}>
        Eigene JSON-Einstellungen</label>
      ${s ? c`${this.renderFamilyJsonFields(e, n, i)}
        <div class="hint">Leere Felder übernehmen die gemeinsamen Einstellungen.</div>` : y}`;
  }
  renderFamilyWeekSetting() {
    const e = this._config, n = e.week_mode === "kw_parity" ? e.week_a_is_even_kw ? "even" : "odd" : e.week_mode;
    return c`<div class="datedFields">
      <label>A/B-Kennzeichnung für alle Kinder
        <select @change=${(i) => {
      const s = i.target.value;
      this.emit({
        ...this._config,
        week_mode: s === "off" ? "off" : "kw_parity",
        week_a_is_even_kw: s === "off" ? this._config.week_a_is_even_kw : s === "even"
      });
    }}>
          <option value="off" .selected=${n === "off"}>Aus</option>
          <option value="even" .selected=${n === "even"}>Woche A = gerade Kalenderwoche</option>
          <option value="odd" .selected=${n === "odd"}>Woche A = ungerade Kalenderwoche</option>
          ${n === "week_map" ? c`<option value="week_map" selected>Wochenzuordnung aus YAML</option>` : y}
        </select>
      </label>
      <div class="hint">Zeigt Woche A oder B an. Die Stundenpläne kommen weiterhin von den gewählten Sensoren.</div>
    </div>`;
  }
  renderFamilySources() {
    if (!this._open.sources) return y;
    const e = this._config.source_type === "family_json", n = ze(this._config.family_json), i = this._config.family_members, s = this.hass?.states ?? {}, r = e ? [] : Object.keys(s).filter((o) => o.startsWith("sensor.") && s[o]?.attributes?.view_service === 1).sort(), a = (o, l) => this.setValue(
      "family_members",
      Kt(this._config.family_members.map((d, h) => h === o ? { ...d, ...l } : d))
    );
    return c`${e ? c`<div class="hint">Wähle pro Kind einen JSON-Wochenplan mit denselben Stundenzeiten. Für Schulmanager Online passen die Voreinstellungen.</div>
      <div class="datedFields">
        <strong>Gemeinsame JSON-Einstellungen</strong>
        ${this.renderFamilyJsonFields(n, ze(), (o) => this.setValue("family_json", ze({ ...this._config.family_json, ...o })))}
      </div>` : c`<div class="hint">Wähle für jedes Kind einen eigenen Suite-Wochensensor mit denselben Stundenzeiten. Für kleine Bildschirme empfehlen wir „Ab heute“ mit einem weiteren Schultag.</div>`}
      ${this.renderFamilyWeekSetting()}
      ${i.map((o, l) => c`<div class="datedFields familyMember">
        <div class="aliasRule"><strong>Kind ${l + 1}</strong>
          ${i.length > 2 ? c`<button type="button" class="datedRemove" aria-label=${`Kind ${l + 1} entfernen`}
            @click=${() => this.setValue("family_members", i.filter((d, h) => h !== l))}>×</button>` : y}
        </div>
        <label>Anzeigename<input type="text" placeholder=${`Kind ${l + 1}`} .value=${o.name}
          @input=${(d) => a(l, { name: d.target.value })}></label>
        ${e ? this.renderFamilyJsonMember(o, n, (d) => a(l, d)) : c`<label>Wochensensor<select @change=${(d) => a(l, { entity: d.target.value })}>
          <option value="" .selected=${!o.entity}>Sensor auswählen</option>
          ${o.entity && !r.includes(o.entity) ? c`<option value=${o.entity} selected>${o.entity} (nicht verfügbar)</option>` : y}
          ${r.map((d) => c`<option value=${d} .selected=${o.entity === d}
            ?disabled=${i.some((h, u) => u !== l && h.entity === d)}>
            ${s[d].attributes.friendly_name || d} (${d})</option>`)}
        </select></label>`}
      </div>`)}
      <button type="button" class="spBtn" @click=${() => this.setValue("family_members", [...i, { name: "", entity: "" }])}>+ Kind hinzufügen</button>
      <div class="hint">Im kompakten Layout lassen sich drei oder mehr parallele Einträge aufklappen. Filter, Fachnamen und Farben gelten für alle Kinder. Termine kannst du einem Kind oder allen zuordnen. Einzelne Fachabweichungen bleiben der Einzelansicht vorbehalten.</div>`;
  }
  renderSourceSettings() {
    const e = this._config;
    return this.renderSection(
      "Datenquellen",
      "sources",
      c`
            <div class="grid2">
              <ha-form
                .hass=${this.hass}
                .data=${{
        source_type: e.source_type ?? "manual"
      }}
                .schema=${[
        {
          name: "source_type",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "manual", label: "Manuell" },
                { value: "entity", label: "Stundenplan Suite (Integration)" },
                { value: "family", label: "Mehrere Kinder (Suite)" },
                { value: "family_json", label: "Mehrere Kinder (JSON)" },
                ...(e.source_type ?? "manual") === "json" ? [{ value: "json", label: "JSON-Datei (deprecated)" }] : [],
                { value: "sensor", label: "Beliebiger Sensor (JSON)" }
              ]
            }
          }
        }
      ]}
                .computeLabel=${(n) => n?.name === "source_type" ? "Quelle" : n?.name}
                @value-changed=${(n) => {
        try {
          n?.stopPropagation?.();
          const i = (n?.detail?.value ?? {}).source_type ?? e.source_type ?? "manual";
          i !== (e.source_type ?? "manual") && this.setSourceType(i);
        } catch (i) {
          console.error("stundenplan-card editor: ha-form value-changed failed", i);
        }
      }}
              ></ha-form>
            </div>

            ${T(e.source_type) ? this.renderFamilySources() : y}
            ${(e.source_type ?? "manual") === "entity" ? c`
                  <div class="hint">Stundenplan Suite: Wochensensor für Stundenplan24 oder Schulmanager auswählen.</div>

                  ${this.isHaEntityPickerAvailable() ? c`
                    ${(() => {
        const n = Object.keys(this.hass?.states ?? {}), i = n.filter((s) => /^sensor\./.test(s) && (/_woche$/i.test(s) || this.hass?.states?.[s]?.attributes?.rows_table != null));
        return n.length < 5 || i.length === 0 ? c`<div class="hint">Keine <code>*_woche</code>-Sensoren gefunden – Integration noch nicht geladen?</div>` : c``;
      })()}

                    <ha-entity-picker
                      .hass=${this.hass}
                      .value=${e.source_entity_integration ?? e.source_entity ?? ""}
                      .includeDomains=${["sensor"]}
                      .entityFilter=${(n) => {
        const s = ((typeof n == "string" ? n : n && typeof n == "object" && "entity_id" in n ? n.entity_id : "") ?? "").toString();
        return !s || /_woche$/i.test(s) || this.hass?.states?.[s]?.attributes?.rows_table != null;
      }}
                      .label=${"Stundenplan Suite Sensor"}
                      @value-changed=${(n) => {
        try {
          const i = n.detail?.value ?? n.target?.value, s = typeof i == "string" ? i : i && typeof i == "object" ? i.entity_id : void 0;
          this.setSourceEntity(s);
        } catch (i) {
          console.error("stundenplan-card editor: setSourceEntity failed", i);
        }
      }}
                    ></ha-entity-picker>
                  ` : c``}

                  ${this.isHaEntityPickerAvailable() ? y : c`<ha-input
                    label="Stundenplan Suite Entity-ID"
                    .value=${e.source_entity_integration ?? e.source_entity ?? ""}
                    @input=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)} @change=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)} @value-changed=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)}
placeholder="sensor.05b_woche"
                  ></ha-input>`}
                ` : c``}

            ${(e.source_type ?? "manual") === "sensor" ? c`
                  <div class="hint">Beliebiger Sensor (JSON): beliebiger <code>sensor.*</code> (z.B. REST-Sensor). Attribut/Time-Key nach Datenformat.</div>

                  ${this.isHaEntityPickerAvailable() ? c`
                    <ha-entity-picker
                      .hass=${this.hass}
                      .value=${e.source_entity ?? ""}
                      .includeDomains=${["sensor"]}
                      .entityFilter=${(n) => {
        const s = ((typeof n == "string" ? n : n && typeof n == "object" && "entity_id" in n ? n.entity_id : "") ?? "").toString();
        return !s || /^sensor\./.test(s);
      }}
                      .label=${"Sensor (JSON)"}
                      @value-changed=${(n) => {
        try {
          const i = n.detail?.value ?? n.target?.value, s = typeof i == "string" ? i : i && typeof i == "object" ? i.entity_id : void 0;
          this.setSourceEntity(s);
        } catch (i) {
          console.error("stundenplan-card editor: setSourceEntity failed", i);
        }
      }}
                    ></ha-entity-picker>
                  ` : c``}

                  ${this.isHaEntityPickerAvailable() ? y : c`<ha-input
                    label="Sensor Entity-ID (manuell)"
                    .value=${e.source_entity ?? ""}
                    @input=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)} @change=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)} @value-changed=${(n) => this.setSourceEntity(n?.detail?.value ?? n?.target?.value ?? n?.currentTarget?.value)}
placeholder="sensor.stundenplan"
                  ></ha-input>`}

                  <div class="grid2">
                    <ha-input label="Attribut" .value=${e.source_attribute ?? ""} @input=${(n) => this.onText(n, "source_attribute")} @change=${(n) => this.onText(n, "source_attribute")} @value-changed=${(n) => this.onText(n, "source_attribute")} placeholder="plan"></ha-input>
                    <ha-input label="Time-Key" .value=${e.source_time_key ?? ""} @input=${(n) => this.onText(n, "source_time_key")} @change=${(n) => this.onText(n, "source_time_key")} @value-changed=${(n) => this.onText(n, "source_time_key")} placeholder="Stunde"></ha-input>
                  </div>
                  <div class="hint">Sensor (JSON): REST-Sensor + JSON-Attribut (z.B. <code>plan</code>) und Zeit-Key (z.B. <code>Stunde</code>).</div>

                  <div class="hint" style="margin-top:10px;">
                    Wechselwochen (A/B) gehört zu „Single-Source (Legacy / einfach)“.
                  </div>

                  <div class="grid2">
                    <ha-form
                      .hass=${this.hass}
                      .data=${{
        week_mode: e.week_mode ?? "off",
        week_a_is_even_kw: Y(e.week_a_is_even_kw, !0)
      }}
                      .schema=${[
        {
          name: "week_mode",
          selector: {
            select: {
              mode: "list",
              options: [
                { value: "off", label: "off (deaktiviert)" },
                { value: "kw_parity", label: "A/B nach Kalenderwoche" }
              ]
            }
          }
        },
        {
          name: "week_a_is_even_kw",
          selector: {
            select: {
              mode: "list",
              options: [
                { value: !0, label: "Woche A = gerade KW" },
                { value: !1, label: "Woche A = ungerade KW" }
              ]
            }
          }
        }
      ]}
                      .computeLabel=${(n) => n?.name === "week_mode" ? "Wechselwochen (A/B)" : n?.name === "week_a_is_even_kw" ? "Woche A" : n?.name}
                      @value-changed=${(n) => {
        try {
          n?.stopPropagation?.();
          const i = n?.detail?.value ?? {}, s = i.week_mode ?? e.week_mode ?? "off";
          s !== (e.week_mode ?? "off") && this.setValue("week_mode", s);
          const r = i.week_a_is_even_kw;
          typeof r == "boolean" && r !== Y(e.week_a_is_even_kw, !0) && this.setValue("week_a_is_even_kw", r);
        } catch (i) {
          console.error("stundenplan-card editor: week settings change failed", i);
        }
      }}
                    ></ha-form>
                  </div>
` : c``}

          `
    );
  }
  renderRollingSettings() {
    const e = this._config;
    return this.renderSection("Ansicht & Rolling", "rolling", c`
      <ha-form
        .hass=${this.hass}
        .data=${{ view_mode: e.view_mode ?? "week" }}
        .schema=${[{ name: "view_mode", selector: { select: { mode: "dropdown", options: [
      { value: "week", label: "Ganze Woche" },
      { value: "rolling", label: "Ab heute (rolling)" }
    ] } } }]}
        .computeLabel=${() => "Ansichtsmodus"}
        @value-changed=${(n) => {
      n.stopPropagation(), this.setValue("view_mode", n.detail?.value?.view_mode ?? "week");
    }}
      ></ha-form>
      ${(e.view_mode ?? "week") === "rolling" ? c`
      <div class="grid2">
        <div class="gridFull">${this.renderToggle("rolling_week_only", "Auf Kalenderwoche begrenzen")}</div>
        ${e.rolling_week_only ? c`<div class="hint gridFull">Endet am Sonntag der Startwoche. Am Wochenende beginnt die Ansicht beim nächsten Schultag; auch „Nach der letzten Stunde“ bleibt wirksam.</div>` : y}
        <ha-input
          label="Zusätzliche Tage im Voraus"
          type="number"
          .value=${String(e.days_ahead ?? 0)}
          @input=${(n) => {
      const i = Number(n.target.value);
      this.setValue("days_ahead", Number.isFinite(i) ? Math.max(0, Math.min(6, Math.floor(i))) : 0);
    }}
          hint="0 = nur Starttag, 1 = Starttag + nächster Schultag"
        ></ha-input>
        <ha-form
          .hass=${this.hass}
          .data=${{ rolling_switch_mode: e.rolling_switch_mode ?? "midnight" }}
          .schema=${[{
      name: "rolling_switch_mode",
      selector: { select: { mode: "dropdown", options: [
        { value: "midnight", label: "Ab 00:00 Uhr" },
        { value: "after_last_lesson", label: "Nach der letzten Stunde" },
        { value: "fixed_time", label: "Feste Umschaltzeit" }
      ] } }
    }]}
          .computeLabel=${(n) => n?.name === "rolling_switch_mode" ? "Auf nächsten Tag springen" : n?.name}
          @value-changed=${(n) => {
      try {
        n?.stopPropagation?.();
        const i = (n?.detail?.value ?? {}).rolling_switch_mode ?? "midnight";
        this.setValue("rolling_switch_mode", i);
      } catch (i) {
        console.error("stundenplan-card editor: rolling_switch_mode change failed", i);
      }
    }}
        ></ha-form>
        ${(e.rolling_switch_mode ?? "midnight") === "fixed_time" ? c`
          <ha-input class="gridFull"
            label="Umschaltzeit (HH:MM)"
            .value=${e.rolling_switch_time ?? ""}
            @input=${(n) => this.onText(n, "rolling_switch_time")}
            hint="Beispiel: 15:00"
          ></ha-input>
        ` : c`<div class="infoBox slim gridFull">${(e.rolling_switch_mode ?? "midnight") === "after_last_lesson" ? "Der Sprung auf den nächsten Schultag folgt nach der letzten Endzeit aus deinem Plan." : "Der Sprung auf den nächsten Schultag folgt direkt ab Mitternacht."}</div>`}
      </div>
      <div class="hint">Ab dem Starttag werden die nächsten passenden Schultage angezeigt. Beim Blättern in andere Wochen beginnt die Ansicht am Montag.</div>
      ` : y}
      ${(e.view_mode ?? "week") === "week" ? c`
        <ha-form .hass=${this.hass}
          .data=${{ weekend_switch: e.weekend_switch ?? "off" }}
          .schema=${[{ name: "weekend_switch", selector: { select: { mode: "dropdown", options: [
      { value: "off", label: "Erst am Montag" },
      { value: "saturday", label: "Ab Samstag" },
      { value: "sunday", label: "Ab Sonntag" }
    ] } } }]}
          .computeLabel=${() => "Automatisch zur nächsten Woche"}
          @value-changed=${(n) => {
      n.stopPropagation(), this.setValue("weekend_switch", n.detail?.value?.weekend_switch ?? "off");
    }}
        ></ha-form>
        <div class="hint">Gilt in der Grundansicht (Wochenwahl 0). Manuelles Blättern hat Vorrang. Für datumsgenaue Suite-Daten wird Suite ab v0.4.0b3 benötigt. Fehlende Unterrichtsdaten bleiben leer.</div>
      ` : y}
    `);
  }
  render() {
    if (!this._config) return c``;
    const e = this._config;
    return c`
      <div class="wrap">
        <div class="editorBrand"><img src=${es} alt="" width="32" height="32"><span>Stundenplan Card</span></div>
        ${this.renderSection(
      "Allgemein",
      "general",
      c`
<div class="generalDivider first">Grunddaten</div>
            <div class="grid2">
              <ha-input label="Titel der Karte" .value=${e.title ?? ""} @input=${(n) => this.onText(n, "title")}></ha-input>

              <ha-input
                label="Schultage (CSV)"
                .value=${Bs(e.days ?? [])}
                @input=${(n) => this.setValue("days", Rs(n.target.value))}
                hint="Beispiel: Mo, Di, Mi, Do, Fr"
              ></ha-input>
            </div>

            <div class="generalDivider">Titel & Kopfzeile</div>
            <div class="toggleGroup">
              ${this.renderToggle("show_title", "Titelzeile anzeigen", !0)}
              ${this.renderToggle("show_header_date", "Datum anzeigen", !0)}
              ${this.renderToggle("show_time_column", "Spalte „Stunde“ anzeigen", !0)}
              ${this.renderToggle("show_week_navigation", "Wochennavigation anzeigen", !0)}
            </div>
            <div class="generalDivider">Ansicht</div>
            <div class="grid2">
              <ha-form
                .hass=${this.hass}
                .data=${{ display_mode: e.display_mode ?? "default" }}
                .schema=${[
        {
          name: "display_mode",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "default", label: "Normal" },
                { value: "compact", label: "Kompakt" }
              ]
            }
          }
        }
      ]}
                .computeLabel=${(n) => n?.name === "display_mode" ? "Ansichtsdichte" : n?.name}
                @value-changed=${(n) => {
        try {
          n?.stopPropagation?.();
          const i = (n?.detail?.value ?? {}).display_mode ?? "default";
          this.setValue("display_mode", i);
        } catch (i) {
          console.error("stundenplan-card editor: display_mode change failed", i);
        }
      }}
              ></ha-form>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Leere Endstunden ausblenden</div>
                  <div class="sub">Nur bis zur letzten belegten Stunde anzeigen.</div>
                </div>
                <ha-switch .checked=${Y(e.trim_empty_rows, !1)} @change=${(n) => this.onToggle(n, "trim_empty_rows")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleiche Folgestunden verbinden</div>
                  <div class="sub">Identische Fächer ohne Pausenzeile zusammenfassen.</div>
                </div>
                <ha-switch .checked=${Y(e.merge_double_lessons, !1)} @change=${(n) => this.onToggle(n, "merge_double_lessons")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleichmäßige Spaltenbreiten</div>
                  <div class="sub">Für mehrere gleich breite Karten untereinander.</div>
                </div>
                <ha-switch .checked=${Y(e.equal_column_widths, !1)} @change=${(n) => this.onToggle(n, "equal_column_widths")}></ha-switch>
              </div>

            </div>

            <div class="generalDivider">Beim Antippen</div>
            <div class="stack">
              <ha-form
                .hass=${this.hass}
                .data=${{ tap_action_action: ((e.tap_action?.action ?? "none") + "").toString() }}
                .schema=${[
        {
          name: "tap_action_action",
          selector: {
            select: {
              mode: "dropdown",
              options: [
                { value: "none", label: "Keine Aktion" },
                { value: "toggle_view", label: "Ansicht umschalten" },
                { value: "popup_week", label: "Wochen-Popup" }
              ]
            }
          }
        }
      ]}
                .computeLabel=${(n) => n?.name === "tap_action_action" ? "Tap-Aktion" : n?.name}
                @value-changed=${(n) => {
        try {
          n?.stopPropagation?.();
          const i = (n?.detail?.value ?? {}).tap_action_action ?? "none";
          this.setValue("tap_action", { ...e.tap_action ?? {}, action: i });
        } catch (i) {
          console.error("stundenplan-card editor: tap_action change failed", i);
        }
      }}
              ></ha-form>

              ${((e.tap_action?.action ?? "none") + "").toString() === "toggle_view" ? c`
                <div class="hint">Ein Tipp auf die Karte wechselt zwischen „Ganze Woche“ und „Ab heute (rolling)“.</div>
              ` : ((e.tap_action?.action ?? "none") + "").toString() === "popup_week" ? c`
                <div class="hint">Ein Tipp auf die Karte öffnet ein Popup mit der aktuellen ganzen Woche. Ein weiterer Tipp auf das Popup schließt es wieder.</div>
              ` : c`<div class="hint">Für Wallpanels sind meist „Ansicht umschalten“ oder „Wochen-Popup“ die sinnvollsten Varianten.</div>`}
            </div>
          `
    )}

        ${this.renderSourceSettings()}
        ${this.renderRollingSettings()}
        ${(e.source_type ?? "manual") === "manual" ? this.renderSection("Manueller Stundenplan", "manual", this.renderManualRows()) : y}
        ${this.renderFilterSettings()}
        ${T(e.source_type) ? this.renderSection("Fachnamen", "replacements", this._open.replacements ? this.renderSubjectAliases() : y) : this.renderDatedSettings("replace")}
        ${this.renderDatedSettings()}
        ${this.renderHolidaySettings()}

        ${this.renderSection("Schrift & Abstände", "typography", c`
          <div class="hint">Alle Größen in Pixeln. Leere Felder verwenden die bisherigen Vorgaben der normalen oder kompakten Ansicht.</div>
          ${e.show_title !== !1 ? c`
            <div class="generalDivider first">Kartentitel</div>
            <div class="grid2">
              <ha-input label="Titelgröße normal (px)" type="number" min="10" max="40" step="1"
                placeholder="Standard: 20" .value=${String(e.title_font_size ?? 20)}
                @change=${(n) => {
      const i = n.target.value, s = i === "" ? 20 : Number(i);
      this.setValue("title_font_size", Number.isFinite(s) ? Math.max(10, Math.min(40, s)) : 20);
    }}></ha-input>
              ${this.renderTypographyInput(Fe.find(({ key: n }) => n === "font_size_title_compact"))}
              <ha-input class="gridFull" label="Titel-Schriftfamilie (optional)"
                .value=${e.title_font_family ?? ""}
                @input=${(n) => this.onText(n, "title_font_family")}></ha-input>
            </div>
          ` : y}
          <div class=${e.show_title !== !1 ? "generalDivider" : "generalDivider first"}>Kopfzeile & Tabelle</div>
          <div class="grid2">
            ${["header_table_gap", "font_size_header"].map((n) => this.renderTypographyInput(Fe.find((i) => i.key === n)))}
            <div class="hint gridFull">Der Abstand gilt unterhalb von Titel und Navigation: leer = bisheriger Abstand, 0 = kein zusätzlicher Abstand.</div>
          </div>
          <div class="generalDivider">Stunden & Inhalte</div>
          <div class="grid2">
            ${["font_size_time", "font_size_subject", "font_size_details", "row_height"].map((n) => this.renderTypographyInput(Fe.find((i) => i.key === n)))}
            <div class="hint gridFull">Die Mindesthöhe gilt pro Stundenzeile. Mehrzeilige Inhalte dürfen die Zeile vergrößern; Pausenzeilen bleiben kompakt.</div>
          </div>
          <button type="button" class="spBtn" @click=${() => this.resetTypography()}>Größen zurücksetzen</button>
        `)}

        ${this.renderSection(
      "Highlights",
      "highlights",
      c`
            <div class="toggleGroup">
              ${this.renderToggle("highlight_today", "Heute-Spalte hervorheben", !0)}
              ${this.renderToggle("highlight_current", "Aktuelle Stunde hervorheben", !0)}
              ${this.renderToggle("highlight_breaks", "Pause hervorheben")}
              ${this.renderToggle("free_only_column_highlight", "Freistunden nicht hervorheben", !0)}
              ${this.renderToggle("highlight_current_text", "Aktuelles Fach farbig anzeigen")}
              ${e.show_time_column !== !1 ? this.renderToggle("highlight_current_time_text", "Aktuelle Zeit farbig anzeigen") : y}
            </div>
          `
    )}

        ${this.renderSection(
      "Farben",
      "colors",
      c`
            ${this.renderSubjectColors()}
            ${this.renderLessonStatusColors()}
            <div class="stack">
              ${this.renderConfigColor("Heute-Spalte", "highlight_today_color", "#0096ff", 0.12)}
              ${this.renderConfigColor("Aktuelle Stunde / Pause", "highlight_current_color", "#4caf50", 0.18)}
              ${e.highlight_current_text ? this.renderConfigColor("Aktuelles Fach: Text", "highlight_current_text_color", "#ff1744") : y}
              ${e.highlight_current_time_text && e.show_time_column !== !1 ? this.renderConfigColor("Aktuelle Zeit: Text", "highlight_current_time_text_color", "#ff9100") : y}
            </div>
          `
    )}
        ${this.renderSection(
      "Hintergründe & Linien",
      "appearance",
      c`
        <div class="hint">Optional für transparente Dashboards. Zurücksetzen verwendet wieder Theme oder CSS-Vorgaben. Eigene Fachfarben und Highlights bleiben erhalten.</div>
        <div class="stack">
          ${nn.map((n) => this.renderAppearanceColor(n))}
        </div>
      `
    )}
      </div>
    `;
  }
};
Lt.properties = {
  hass: {},
  _config: { state: !0 }
}, Lt.styles = ai`
    :host {
      display: block;
      min-width: 0;
      container-type: inline-size;
      color: var(--primary-text-color);
    }
    *, *::before, *::after { box-sizing: border-box; }
    ha-input, ha-form, ha-entity-picker { display: block; min-width: 0; width: 100%; }
    ha-switch { flex: 0 0 auto; }
    .wrap {
      padding: 8px;
      display: grid;
      gap: 10px;
    }
    .editorBrand { display: flex; align-items: center; gap: 10px; min-width: 0; font-weight: 600; padding: 2px 4px 4px; }
    .editorBrand img { display: block; flex: 0 0 auto; object-fit: contain; }
    .aliasRule { display:flex; align-items:center; justify-content:space-between; gap:8px; }
    .aliasRule .datedRemove { position:static; transform:none; flex:none; }
    .familyMember { border: 1px solid var(--divider-color); border-radius: 10px; margin: 10px 0; }
    .section {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      overflow: hidden;
      background: var(--card-background-color);
    }
    .sectionHead {
      width: 100%;
      padding: 10px;
      border: 0;
      color: inherit;
      font: inherit;
      text-align: left;
      cursor: pointer;
      display: flex;
      gap: 10px;
      align-items: center;
      background: transparent;
      user-select: none;
    }
    .sectionHead:hover { background: var(--secondary-background-color); }
    .sectionHead:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -3px; }
    .sectionLabels { flex: 1; min-width: 0; }
    .sectionTitle {
      display: block;
      font-size: 13px;
      line-height: 1.4;
      font-weight: 700;
    }
    .sectionDescription {
      display: block;
      font-size: 12px;
      line-height: 1.35;
      color: var(--secondary-text-color, var(--primary-text-color));
      overflow-wrap: anywhere;
    }
    .sectionIcon, .chev { width: 22px; height: 22px; flex: 0 0 auto; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
    .chev { width: 18px; height: 18px; opacity: 0.8; }
    .sectionBody {
      padding: 12px;
      display: grid;
      gap: 10px;
    }
    .sectionBody > *, .grid2 > *, .optRow > div { min-width: 0; }
    .subjectChoices { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 150px), 1fr)); gap: 4px; }
    .subjectChoice { display: flex; align-items: center; gap: 8px; padding: 6px; cursor: pointer; min-width: 0; }
    .subjectChoice span { overflow-wrap: anywhere; }
    .subjectChoice input { width: 18px; height: 18px; flex: 0 0 auto; accent-color: var(--primary-color); }
    .subjectAdd { display: flex; gap: 8px; align-items: end; flex-wrap: wrap; }
    .subjectAdd label { flex: 1 1 170px; min-width: 0; font-size: 12px; }
    .subjectAdd input { display: block; width: 100%; padding: 10px; margin-top: 4px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: inherit; font: inherit; }
    .datedEntry, .datedSource, .pastDatedEntries { min-width: 0; border: 1px solid var(--divider-color); border-radius: 8px; }
    .datedEntry summary, .datedSource summary, .pastDatedEntries > summary { padding: 12px; cursor: pointer; overflow-wrap: anywhere; }
    .datedEntry > summary { position: relative; padding-right: 56px; }
    .datedRemove { position: absolute; right: 6px; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 40px; height: 40px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--secondary-text-color); cursor: pointer; }
    .datedRemove:hover { background: var(--secondary-background-color); color: var(--primary-text-color); }
    .datedRemove:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .datedRemove svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
    .datedTitle { font-weight: 600; }
    .datedMeta { display: block; margin-top: 4px; color: var(--secondary-text-color); font-size: 12px; font-weight: 400; }
    .legacyAssignment { border: 1px solid var(--divider-color); border-radius: 6px; }
    .pastDatedEntries > .hint, .pastDatedEntries > .datedEntry { margin: 0 10px 10px; }
    .datedFields { display: grid; gap: 10px; padding: 12px; min-width: 0; }
    .datedFields label:not(.opacityControl) { display: block; min-width: 0; font-size: 12px; }
    .datedFields input:not([type="checkbox"]):not([type="color"]):not([type="range"]), .datedFields textarea, .datedFields select { display: block; box-sizing: border-box; width: 100%; min-width: 0; padding: 10px; margin-top: 4px; border: 1px solid var(--divider-color); border-radius: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); font: inherit; }
    .datedFields textarea { resize: vertical; }
    .datedFields .subjectChoice { display: flex; }
    .dateAdd { display: flex; flex-wrap: wrap; align-items: end; gap: 8px; }
    .dateAdd label { flex: 1 1 150px; }
    [data-section="dates"] .spBtn, [data-section="replacements"] .spBtn { min-height: 40px; border: 1px solid var(--divider-color); background: var(--secondary-background-color); color: var(--primary-text-color); }
    .stack, .toggleGroup { display: grid; gap: 10px; min-width: 0; }
    .toggleGroup { gap: 0; }
    .toggleRow {
      display: flex; align-items: center; justify-content: space-between;
      gap: 12px; padding: 7px 0; font-size: 14px; cursor: pointer;
    }
    .toggleRow span { min-width: 0; overflow-wrap: anywhere; }
    .grid2 {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
      align-items: start;
    }
    .grid3 {
      display: grid;
      grid-template-columns: auto 1fr 1fr;
      gap: 10px;
      align-items: start;
    }
    .switchLabel {
      opacity: 0.9;
    }
    .hint {
      font-size: 12px;
      opacity: 0.85;
      line-height: 1.4;
    }
    .sub { font-size: 12px; line-height: 1.4; opacity: 0.75; }
    .hint, .sub, .optTitle { overflow-wrap: anywhere; }
    .infoBox {
      padding: 10px 12px;
      border-radius: 14px;
      background: rgba(3, 169, 244, 0.10);
      border: 1px solid rgba(3, 169, 244, 0.35);
      line-height: 1.45;
      margin-bottom: 12px;
    }
    .infoBox.slim {
      margin-bottom: 0;
      display: flex;
      align-items: center;
      min-height: 0;
    }
    .generalDivider {
      margin: 8px 0 0;
      padding-top: 12px;
      border-top: 1px solid rgba(255,255,255,0.08);
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 0.02em;
      color: var(--primary-text-color);
    }
    .generalDivider.first {
      margin-top: 0;
      padding-top: 0;
      border-top: 0;
    }
    .generalDivider.gridFull {
      grid-column: 1 / -1;
      margin-top: 6px;
    }
    .gridFull {
      grid-column: 1 / -1;
    }
    .generalHint {
      margin-top: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
    }
    code {
      font-family: var(--code-font-family, monospace);
      font-size: 12px;
    }

    .rowActions {
      display: flex;
      justify-content: flex-start;
      gap: 10px;
    }
    .rowCard {
      border: 1px solid var(--divider-color);
      border-radius: 14px;
      padding: 12px;
      display: grid;
      gap: 10px;
      background: var(--secondary-background-color);
    }
    .rowHead {
      display: flex;
      align-items: start;
      justify-content: space-between;
      gap: 10px;
    }
    .rowTitle {
      font-weight: 700;
    }
    .rowHeadBtns {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .cellsGrid {
      display: grid;
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 6px;
    }
    .cellEditor {
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 10px;
      background: var(--card-background-color);
      display: grid;
      gap: 8px;
      min-width: 220px;
      box-sizing: border-box;
    }
    .cellEditorHead {
      font-weight: 700;
      opacity: 0.9;
      font-size: 12px;
    }

    .lessonArea {
      width: 100%;
      min-height: 44px;
      resize: vertical;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--divider-color);
      background: rgba(0,0,0,0.12);
      color: var(--primary-text-color);
      font-family: inherit;
      font-size: 14px;
      box-sizing: border-box;
    }

    @container (max-width: 390px) {
      .grid2 {
        grid-template-columns: minmax(0, 1fr);
      }
      .grid3 {
        grid-template-columns: 1fr;
      }
    }

    /* ---- Manual Rows Editor (classic accordion UI) ---- */
    .manualWeekBox {
      display: grid;
      gap: 10px;
      margin-bottom: 12px;
      padding: 12px;
      border: 1px solid var(--divider-color);
      border-radius: 14px;
      background: rgba(255,255,255,0.02);
    }
    .manualWeekTabs {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .spBtnActive {
      border-color: var(--primary-color);
      background: color-mix(in srgb, var(--primary-color) 18%, transparent);
    }
    .rowsTop {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      margin-top: 6px;
      flex-wrap: wrap;
    }
    .rowsTitle {
      font-weight: 700;
      font-size: 14px;
    }
    .btnBar {
      display: flex;
      align-items: center;
      gap: 10px;
      flex-wrap: wrap;
    }
    .toggleInline {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 12px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
    }
    .toggleText {
      font-size: 12px;
      opacity: 0.9;
    }

    details.rowPanel {
      margin: 6px 0;
      border-radius: 16px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.08);
      overflow: hidden;
    }
    details.rowPanel > summary {
      scroll-margin-block: 12px;
      list-style: none;
      cursor: pointer;
      padding: 12px 14px;
      user-select: none;
    }
    details.rowPanel > summary::-webkit-details-marker {
      display: none;
    }
    .rowHead {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 12px;
    }
    .rowHeadTitle {
      font-weight: 700;
    }
    .rowHeadMeta {
      opacity: 0.75;
      font-size: 12px;
      white-space: nowrap;
    }
    .rowBody {
      padding: 12px 14px 14px;
      border-top: 1px solid rgba(255,255,255,0.06);
    }
    .optRow {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 8px 10px;
      border-radius: 10px;
      background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06);
    }
    .optTitle {
      font-weight: 700;
      margin-bottom: 2px;
    }
    .cellsGrid {
      margin-top: 12px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 4px;
      align-items: start;
    }
    .cellEditor {
      border-radius: 14px;
      background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06);
      padding: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      min-width: 0;
    }
    .cellEditorHead {
      font-weight: 700;
      font-size: 12px;
      opacity: 0.9;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .cellStyles {
      margin-top: 2px;
      padding-top: 8px;
      border-top: 1px dashed rgba(255,255,255,0.10);
      display: grid;
      gap: 8px;
    }
    .cellStyles--hidden { display: none !important; }
    .subjectColors { margin-bottom: 16px; }
    .subjectColors summary { cursor: pointer; font-weight: 600; padding: 8px 0; }
    .suiteFilters { display: block; margin-bottom: 0; overflow-wrap: anywhere; }
    .suiteFilters > strong { display: block; }
    .additionalCardFilters { margin-top: 12px; border: 1px solid var(--divider-color); border-radius: 10px; padding: 0 12px 12px; }
    .additionalCardFilters > summary { cursor: pointer; font-weight: 600; padding: 12px 0; overflow-wrap: anywhere; }
    .additionalCardFilters > summary .hint { display: block; margin-top: 4px; font-weight: normal; }
    .subjectColorRule { min-width: 0; padding: 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
    .subjectColorRule > label { display: block; margin-bottom: 12px; }
    .subjectColorName { display: block; width: 100%; min-width: 0; margin-top: 5px; padding: 10px; color: inherit; background: var(--secondary-background-color); border: 1px solid var(--divider-color); border-radius: 6px; font: inherit; }
    .subjectColorRule .colorPicker { margin-bottom: 10px; }
    .colorPicker { min-width: 0; margin: 0; padding: 10px; border: 1px solid var(--divider-color); border-radius: 10px; }
    .colorPicker legend { padding: 0 5px; font-size: 13px; font-weight: 600; }
    .palette { display: flex; flex-wrap: wrap; align-items: center; gap: 7px; }
    .swatch { width: 25px; height: 25px; padding: 0; border: 1px solid var(--divider-color); border-radius: 50%; background: var(--swatch); cursor: pointer; }
    .swatch[aria-pressed="true"] { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .customColor { width: 32px; height: 28px; padding: 1px; border: 1px solid var(--divider-color); border-radius: 5px; background: transparent; cursor: pointer; }
    .opacityControl { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; margin-top: 12px; font-size: 12px; }
    .opacityControl input { min-width: 40px; width: 0; flex: 1; accent-color: var(--primary-color); }
    .opacityControl output { width: 35px; text-align: right; }
    .colorFooter { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 8px; font-size: 12px; }
    .colorPreview { width: 24px; height: 18px; border: 1px solid var(--divider-color); border-radius: 4px; }
    .resetColor { border: 0; background: transparent; color: var(--primary-color); cursor: pointer; font: inherit; padding: 4px 0; }
    .colorAdvanced { flex: 1; min-width: 0; }
    .colorAdvanced summary { cursor: pointer; opacity: 0.75; }
    .colorAdvanced input { width: 100%; min-width: 0; margin-top: 6px; background: var(--secondary-background-color); color: var(--primary-text-color); border: 1px solid var(--divider-color); padding: 6px; border-radius: 4px; }
    .styleLine {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
    }
    .styleLbl {
      font-size: 12px;
      opacity: 0.8;
      min-width: 84px;
    }
    input.col {
      width: 44px;
      height: 28px;
      border: none;
      background: transparent;
      padding: 0;
    }
    .range {
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      justify-content: flex-start;
    }
    .range input[type="range"] {
      flex: 1;
      width: 100%;
      min-width: 140px;
    }
    .pct {
      width: 42px;
      text-align: right;
      opacity: 0.85;
      font-size: 12px;
    }
    .rowFoot {
      margin-top: 10px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .rowActions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      align-items: center;
    }
    .spBtn{
      appearance:none;
      border:1px solid rgba(255,255,255,0.18);
      background: rgba(255,255,255,0.04);
      color: var(--primary-text-color);
      border-radius: 999px;
      padding: 6px 12px;
      font-size: 13px;
      line-height: 1.2;
      cursor: pointer;
      user-select: none;
      transition: background 120ms ease, border-color 120ms ease, transform 80ms ease;
    }
    .spBtn:hover{
      background: rgba(255,255,255,0.08);
      border-color: rgba(255,255,255,0.28);
    }
    .spBtn:active{
      transform: translateY(1px);
    }
    .spBtn:focus-visible{
      outline: 2px solid rgba(33,150,243,0.6);
      outline-offset: 2px;
    }
    .spBtnDanger{
      border-color: rgba(219,68,55,0.55);
      background: rgba(219,68,55,0.12);
    }
    .spBtnDanger:hover{
      border-color: rgba(219,68,55,0.8);
      background: rgba(219,68,55,0.18);
    }
    .manualEmpty {
      display: grid;
      gap: 12px;
      padding: 14px;
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      background: var(--secondary-background-color);
    }
    .spBtn.manualAdd {
      min-height: 44px;
      max-width: 100%;
      padding: 10px 14px;
      border: 1px solid var(--primary-color);
      border-radius: 8px;
      background: var(--card-background-color);
      font: inherit;
      font-size: 14px;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .spBtn.manualAdd:hover {
      background: color-mix(in srgb, var(--primary-color) 12%, var(--card-background-color));
    }
    .spBtn.manualAddPrimary {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .spBtn.manualAddPrimary:hover {
      background: color-mix(in srgb, var(--primary-color) 90%, #000);
    }
    .spBtn.manualAdd:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
  `;
let $i = Lt;
re([
  ye()
], $i.prototype, "_open", 2);
customElements.get("stundenplan-card") || customElements.define("stundenplan-card", Me);
customElements.get("stundenplan-card-editor") || customElements.define("stundenplan-card-editor", $i);
window.__STUNDENPLAN_CARD_VERSION = "v3.16.1";
console.info("Stundenplan Card loaded:", window.__STUNDENPLAN_CARD_VERSION);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "stundenplan-card",
  name: "Stundenplan Card",
  description: "Stundenplan Card v3.16.1 (marker: STUNDENPLAN_CARD_v3.16.1)",
  preview: !0
});
export {
  Me as StundenplanCard,
  $i as StundenplanCardEditor
};
