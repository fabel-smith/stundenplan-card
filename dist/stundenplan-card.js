var _n = Object.defineProperty;
var yn = (t, e, i) => e in t ? _n(t, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : t[e] = i;
var ci = (t, e, i) => yn(t, typeof e != "symbol" ? e + "" : e, i);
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
function C(t) {
  return !(t instanceof Date) || !Number.isFinite(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function me(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [e, i, n] = t.split("-").map(Number);
  return e >= 1900 && C(new Date(e, i - 1, n, 12)) === t;
}
function di(t) {
  if (typeof t == "string")
    try {
      t = JSON.parse(t);
    } catch {
      return null;
    }
  return Array.isArray(t) ? t : null;
}
const Ht = (t) => String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de"), Tt = (t) => typeof t == "string" && t.trim() && !/[\r\n]/.test(t), ui = (t) => typeof t == "string" && !/[;{}]/.test(t) ? t.trim() : "", he = (t) => Array.isArray(t) ? t : typeof t == "string" ? t.split(/[,;\n]/).map((e) => e.trim()).filter(Boolean) : [], pe = (t) => {
  const e = Ht(t), i = e.match(/^(\d+)\.\s*\d{1,2}:\d{2}(?::\d{2})?\s*[-\u2013\u2014]\s*\d{1,2}:\d{2}(?::\d{2})?$/);
  return i ? i[1] : e.replace(/\.$/, "");
}, ke = (t) => (t?.action ?? "note") === "note" && t?.match === "period";
function Fi(t, e = C(/* @__PURE__ */ new Date())) {
  const i = [...new Set(he(t?.dates ?? t?.date).filter(me))].sort(), n = (o) => o.split("-").reverse().join("."), s = i.find((o) => o >= e), r = he(t?.periods).map(pe), a = i.length ? i.length === 1 ? n(i[0]) : `${i.length} Termine · ${s ? `nächster: ${n(s)} · ` : ""}letzter: ${n(i.at(-1))}` : "Datum noch auswählen";
  return {
    title: typeof t?.text == "string" && t.text.trim() || "Neuer Termin",
    detail: `${a}${r.length ? ` · ${r.join(", ")}${r.length === 1 ? ". Stunde" : ". Stunden"}` : ""}${t?.enabled === !1 ? " · inaktiv" : ""}`
  };
}
function wn(t, e, i = C(/* @__PURE__ */ new Date())) {
  const n = /* @__PURE__ */ new Map();
  for (const s of t.filter(ke)) for (const r of s.dates) {
    if (r < i) continue;
    const a = s.periods.filter((l) => !e.has(`${r}/${l}`));
    if (!a.length) continue;
    const o = { date: r, periods: a, text: s.text, color: s.color, background: s.background };
    n.set(JSON.stringify(o), o);
  }
  return [...n.values()].sort((s, r) => s.date.localeCompare(r.date) || s.periods[0].localeCompare(r.periods[0], "de", { numeric: !0 }));
}
function bt(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return "Eintrag muss ein Objekt sein.";
  if (t.enabled === !1) return "";
  const e = he(t.dates ?? t.date);
  return !e.length || !e.every(me) ? "Bitte gültige Termine als JJJJ-MM-TT angeben." : t.match != null && !["period", "subject"].includes(t.match) ? "Unbekannte Terminzuordnung." : !ke(t) && !Tt(t.subject) ? "Bitte das Fach für die Zuordnung angeben (eine Zeile)." : ["note", "replace"].includes(t.action ?? "note") ? Tt(t.text) ? t.periods != null && !Array.isArray(t.periods) && typeof t.periods != "string" ? "Stunden bitte als Liste angeben." : he(t.periods).every((i) => (typeof i == "string" || typeof i == "number") && Tt(String(i))) ? ke(t) && !he(t.periods).length ? "Bitte mindestens eine Unterrichtsstunde angeben, z. B. 1 oder 2." : "" : "Ungültige Stundenbezeichnung." : "Bitte einen Hinweis oder neuen Fachnamen angeben (eine Zeile)." : "Unbekannte Aktion.";
}
function Bt(t, e) {
  const i = di(t.dated_entries) ?? [], n = [];
  let s = [];
  if (t.dated_entries_entity) {
    const o = e?.states?.[t.dated_entries_entity];
    if (!o || ["unavailable", "unknown"].includes(o.state))
      n.push("Terminquelle nicht verfügbar; externe Termine werden nicht angewendet.");
    else {
      const l = di(o.attributes?.[t.dated_entries_attribute || "entries"]);
      l ? s = l : n.push("Terminquelle enthält keine gültige Liste im gewählten Attribut.");
    }
  }
  let r = 0;
  const a = [...i, ...s].flatMap((o) => bt(o) ? (r++, []) : o.enabled === !1 ? [] : [{
    dates: he(o.dates ?? o.date),
    subject: Ht(o.subject),
    periods: [...new Set(he(o.periods).map(pe))],
    match: ke(o) ? "period" : "subject",
    action: o.action ?? "note",
    text: o.text.trim(),
    color: ui(o.color),
    background: ui(o.background)
  }]);
  return r && n.push(`${r} unvollständige oder ungültige Termine werden nicht angewendet.`), { entries: a, warnings: n };
}
function hi(t, e = C(/* @__PURE__ */ new Date())) {
  if (!me(e) || bt({ ...t, enabled: !0 })) return !1;
  const i = he(t?.dates ?? t?.date);
  return i.length > 0 && i.every((n) => n < e);
}
function nt(t, e, i, n, s) {
  const r = { text: String(t ?? ""), notes: [] }, a = C(n);
  if (!a || e?.break || !s.length) return r;
  const o = pe(e?.cell_times?.[i]?.time || e?.time), l = /* @__PURE__ */ new Map(), d = (u) => l.set(JSON.stringify(u), u), g = (u) => ({
    text: u.text,
    ...u.color ? { color: u.color } : {},
    ...u.background ? { background: u.background } : {}
  });
  for (const u of s) ke(u) && u.dates.includes(a) && u.periods.includes(o) && d(g(u));
  return r.text = r.text.split(/\r?\n\s*\r?\n/).map((u) => {
    const h = u.split(/\r?\n/), p = Ht(h[0]);
    if (!p || /^[-\u2013\u2014]+$/.test(p)) return u;
    const m = s.filter((v) => !ke(v) && v.dates.includes(a) && v.subject === p && (!v.periods.length || v.periods.includes(o)));
    if (!m.length) return u;
    const A = /entfällt|fällt\s+aus|ausfall|abgesagt|cancel(?:led|ed)|vertretung|ersatz|verlegt|\bstatt\b|geändert/i.test(u), x = [...new Set(m.filter((v) => v.action === "replace").map((v) => v.text))];
    !A && x.length === 1 && (h[0] = x[0]), !A && x.length > 1 && d({ text: "Widersprüchliche Fachwechsel: Original bleibt." });
    for (const v of m) v.action === "note" && d({
      text: v.text,
      ...v.color ? { color: v.color } : {},
      ...v.background ? { background: v.background } : {}
    });
    return h.join(`
`);
  }).join(`

`), r.notes = [...l.values()], r;
}
function vn(t) {
  const e = t.split(",").map((i) => i.trim());
  return e.every((i) => /^[1-9][0-9]?$/.test(i) || /^[\p{L}][\p{L}\p{M}\p{N} _./&()+-]{0,63}$/u.test(i)) ? [...new Set(e.map(pe))].sort((i, n) => i.localeCompare(n, "de", { numeric: !0 })) : null;
}
function $n(t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate()), i = new Date(e);
  return i.setDate(i.getDate() + 60), { start: e.toISOString(), end: i.toISOString(), first: C(e), last: C(i) };
}
function xn(t, e) {
  if (!Array.isArray(t)) throw new Error("Invalid calendar response");
  const i = /* @__PURE__ */ new Map();
  let n = 0;
  for (const s of t) {
    const r = s?.start?.date, a = s?.end?.date, o = typeof s?.summary == "string" ? s.summary.trim() : "", l = /^([^\r\n]+?)[ \t]*\[([^\[\]\r\n]+)\]$/.exec(o), d = l ? vn(l[2]) : null;
    if (!me(r) || !me(a) || s.start.dateTime || s.end.dateTime || Date.parse(a) - Date.parse(r) !== 864e5 || !l || !d || !l[1].trim()) {
      n++;
      continue;
    }
    if (r < e.first || r >= e.last) continue;
    const g = {
      date: r,
      match: "period",
      action: "note",
      text: l[1].trim(),
      periods: d
    };
    i.set(JSON.stringify(g), g);
  }
  return { entries: [...i.values()].sort((s, r) => s.date.localeCompare(r.date)), ignored: n };
}
class Ri {
  constructor(e, i = {}) {
    this.changed = e, this.parse = i.parse ?? xn, this.messages = i.messages ?? {
      unavailable: "Kalender nicht verfügbar; Kalendertermine werden nicht angezeigt.",
      failed: "Kalender konnte nicht geladen werden. Erneuter Versuch in einer Minute; manuelle Termine bleiben erhalten.",
      ignored: (n) => `${n} ${n === 1 ? "Kalendertermin" : "Kalendertermine"} ohne unterstützte Tages-/Stundenangabe übersprungen.`
    }, this.entries = [], this.ignored = 0, this.warnings = [], this.generation = 0, this.key = "", this.next = 0;
  }
  reset() {
    this.generation++, this.key = "", this.pending = !1, this.unavailable = !1, this.next = 0, this.entries = [], this.ignored = 0, this.warnings = [];
  }
  displayWarnings(e) {
    return e && this.ignored ? [...this.warnings, this.messages.ignored(this.ignored)] : this.warnings;
  }
  async update(e, i, n = /* @__PURE__ */ new Date(), s = $n(n)) {
    const r = i ? `${i}|${s.first}|${s.last}` : "";
    if (r !== this.key && (this.reset(), this.key = r, this.changed()), !i || !e) return;
    const a = e.states?.[i];
    if (!(/^calendar\.[a-z0-9_]+$/.test(i) && a && !["unknown", "unavailable"].includes(a.state) && e.connected !== !1)) {
      this.unavailable || (this.reset(), this.key = r, this.unavailable = !0, this.warnings = [this.messages.unavailable], this.changed());
      return;
    }
    if (this.unavailable && (this.unavailable = !1, this.next = 0), typeof e.callApi != "function" || this.pending || n.getTime() < this.next) return;
    const l = this.generation;
    this.pending = !0;
    let d;
    try {
      const g = new URLSearchParams({ start: s.start, end: s.end }), u = await Promise.race([
        e.callApi("GET", `calendars/${encodeURIComponent(i)}?${g}`),
        new Promise((p, m) => {
          d = setTimeout(() => m(new Error("Calendar timeout")), 2e4);
        })
      ]);
      if (l !== this.generation) return;
      const h = this.parse(u, s);
      this.entries = h.entries, this.ignored = h.ignored, this.warnings = [], this.next = n.getTime() + 5 * 6e4;
    } catch {
      if (l !== this.generation) return;
      this.entries = [], this.ignored = 0, this.warnings = [this.messages.failed], this.next = n.getTime() + 6e4;
    } finally {
      clearTimeout(d), l === this.generation && (this.pending = !1, this.changed());
    }
  }
}
const Bi = [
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
], st = (t) => t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
function Ze(t) {
  const e = Array.isArray(t) ? t : typeof t == "string" ? t.split(`
`) : [];
  return [...new Set(e.filter((i) => typeof i == "string" && i.trim() && i.length <= 200 && !/[\r\n]/.test(i.trim())).map(st))].sort();
}
function kn(t, e = /* @__PURE__ */ new Date()) {
  const i = t.map(C).filter(Boolean).sort(), n = i[0] || C(e), s = i.at(-1) || n, r = /* @__PURE__ */ new Date(`${n}T00:00:00`), a = /* @__PURE__ */ new Date(`${s}T00:00:00`);
  return a.setDate(a.getDate() + 1), { start: r.toISOString(), end: a.toISOString(), first: n, last: C(a) };
}
function Sn(t, e, i = []) {
  if (!Array.isArray(t)) throw new Error("Invalid holiday calendar response");
  const n = /* @__PURE__ */ new Set([...Bi.map(st), ...Ze(i)]), s = /* @__PURE__ */ new Map();
  let r = 0;
  for (const a of t) {
    const o = typeof a?.summary == "string" ? a.summary.trim() : "";
    if (!n.has(st(o))) continue;
    const l = a?.start?.date, d = a?.end?.date;
    if (!me(l) || !me(d) || l >= d || a.start.dateTime || a.end.dateTime) {
      r++;
      continue;
    }
    if (l >= e.last || d <= e.first) continue;
    const g = { title: o, start: l, end: d };
    s.set(`${st(o)}|${l}|${d}`, g);
  }
  return { entries: [...s.values()].sort((a, o) => a.start.localeCompare(o.start) || a.title.localeCompare(o.title)), ignored: r };
}
function An(t, e) {
  const i = C(e);
  return i ? t.filter((n) => n.start <= i && i < n.end) : [];
}
function Dn(t) {
  const e = /* @__PURE__ */ new Date(`${t.end}T12:00:00`);
  e.setDate(e.getDate() - 1);
  const i = (s) => s.split("-").reverse().join("."), n = C(e);
  return t.start === n ? i(n) : `${i(t.start)} – ${i(n)}`;
}
class Cn extends Ri {
  constructor(e) {
    super(e, {
      messages: {
        unavailable: "Ferienkalender nicht verfügbar; Ferien können nicht geprüft werden.",
        failed: "Ferienkalender konnte nicht geladen werden. Erneuter Versuch in einer Minute.",
        ignored: (i) => `${i} Ferieneinträge ohne gültigen ganztägigen Zeitraum übersprungen.`
      }
    }), this.titlesKey = "";
  }
  async update(e, i, n, s = [], r = /* @__PURE__ */ new Date()) {
    const a = Ze(s), o = JSON.stringify(a);
    return o !== this.titlesKey && (this.reset(), this.titlesKey = o), this.parse = (l, d) => Sn(l, d, a), super.update(e, i, r, kn(n, r));
  }
}
function we(t) {
  return String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function pi(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}<>]/.test(e) && !/url\s*\(/i.test(e) && globalThis.CSS?.supports("color", e) ? e : "";
}
function Pi(t) {
  return Array.isArray(t) ? t.filter((e) => e && typeof e == "object").map((e) => ({
    subject: typeof e.subject == "string" ? e.subject.trim() : "",
    background: pi(e.background),
    color: pi(e.color)
  })) : [];
}
function En(t, e) {
  const i = String(t ?? "").trim().split(/\r?\n/, 1)[0], n = i.replace(/(?:\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)+$/u, "").trim();
  return e?.find((r) => r.subject && we(r.subject) === we(i)) ?? e?.find((r) => r.subject && we(r.subject) === we(n)) ?? null;
}
function gi(t, e) {
  const i = En(t, e);
  return (i?.background ? `background:${i.background};` : "") + (i?.color ? `color:${i.color};` : "");
}
const Oi = /(?<![\d:])((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?\s*[-\u2013\u2014]\s*((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?(?![\d:])/, mi = (t) => String(t ?? "").trim().replace(/^((?:[01]?\d|2[0-3]):[0-5]\d):[0-5]\d$/, "$1");
function Ni(t) {
  const e = String(t ?? "").match(Oi);
  return e ? { start: e[1], end: e[2] } : {};
}
function fi(t, e, i) {
  const n = String(t ?? "").trim(), s = n.match(Oi);
  if (s) {
    const r = (n.slice(0, s.index) + n.slice(s.index + s[0].length)).trim(), a = `${s[1]}–${s[2]}`;
    return r ? { label: r, range: a } : { label: /\d:\d{2}:\d{2}/.test(s[0]) ? a : n, range: "" };
  }
  return { label: n, range: e && i ? `${mi(e)}–${mi(i)}` : "" };
}
function Wi(t, e, i) {
  const n = e?.source_type;
  if (n !== "entity" && n !== "sensor") return null;
  let s = n === "entity" ? e.source_entity_integration || e.source_entity : e.source_entity_legacy || e.source_entity;
  e.week_mode && e.week_mode !== "off" && (s = (i === "A" ? e.source_entity_a : i === "B" ? e.source_entity_b : null) || s);
  const r = t?.states?.[String(s ?? "").trim()];
  return !r || ["unavailable", "unknown"].includes(r.state) ? null : r.attributes ?? null;
}
function Tn(t, e, i) {
  const n = Wi(t, e, i), s = n?.meta;
  if (n?.provider !== "schulmanager" || s?.source_interface !== "get_schedule") return null;
  if (!Array.isArray(s.excluded_courses)) return { courses: null };
  const r = /* @__PURE__ */ new Set();
  return { courses: s.excluded_courses.flatMap((a) => !a || typeof a.id != "string" || !a.id.trim() || r.has(a.id) ? [] : (r.add(a.id), [{ id: a.id, label: typeof a.label == "string" && a.label.trim() ? a.label.trim() : `Kurs ${a.id}` }])) };
}
function rt(t) {
  const e = new Date(t);
  return e.setDate(e.getDate() - ((e.getDay() || 7) - 1)), C(e);
}
function jn(t, e = /* @__PURE__ */ new Date()) {
  const i = e.getDay() || 7;
  return t === "saturday" && i >= 6 || t === "sunday" && i === 7 ? 1 : 0;
}
function jt(t) {
  return JSON.stringify([!!t.break, t.time ?? "", t.start ?? "", t.end ?? ""]);
}
class Hi {
  constructor(e) {
    this.changed = e, this.reset();
  }
  reset() {
    this.generation = (this.generation ?? 0) + 1, this.key = "", this.pending = !1, this.next = 0, this.data = null, this.error = "";
  }
  async update(e, i, n, s = /* @__PURE__ */ new Date()) {
    const r = e?.states?.[i], a = [...new Set(n.filter(Boolean).map(C))].sort(), o = `${i}|${a.join(",")}|${r?.last_updated ?? ""}`;
    if (o !== this.key && (this.reset(), this.key = o, this.changed()), !r || ["unknown", "unavailable"].includes(r.state) || e.connected === !1) {
      (this.data || this.pending) && (this.reset(), this.key = o, this.changed());
      return;
    }
    if (!a.length || this.pending || s.getTime() < this.next) return;
    const l = this.generation;
    this.pending = !0;
    let d;
    try {
      const g = await Promise.race([
        e.callWS({
          type: "call_service",
          domain: "stundenplan24_week",
          service: "get_view",
          service_data: { entity_id: i, dates: a },
          return_response: !0
        }),
        new Promise((h, p) => {
          d = setTimeout(() => p(new Error("Timeout")), 15e3);
        })
      ]);
      if (l !== this.generation) return;
      const u = g?.response;
      if (!u || !u.weeks || typeof u.weeks != "object" || Array.isArray(u.weeks) || !Array.isArray(u.loaded_days) || JSON.stringify(u.requested_days) !== JSON.stringify(a) || Object.values(u.weeks).some((h) => !Array.isArray(h))) throw new Error("Invalid view");
      this.data = u, this.error = "", this.next = s.getTime() + 6e4;
    } catch {
      if (l !== this.generation) return;
      this.data = null, this.error = "Stundenplan für diese Ansicht konnte nicht geladen werden.", this.next = s.getTime() + 6e4;
    } finally {
      clearTimeout(d), l === this.generation && (this.pending = !1, this.changed());
    }
  }
}
function Ui(t) {
  const e = Array.isArray(t) ? [...t] : [];
  for (; e.length < 2; ) e.push({});
  return e.map((i) => ({
    name: typeof i?.name == "string" ? i.name : "",
    entity: typeof i?.entity == "string" ? i.entity.trim() : ""
  }));
}
class Mn {
  constructor(e) {
    ci(this, "views", /* @__PURE__ */ new Map());
    this.changed = e;
  }
  reset() {
    for (const e of this.views.values()) e.reset();
    this.views.clear();
  }
  update(e, i, n) {
    const s = new Set(i.map((r) => r.entity).filter((r) => /^sensor\./.test(r) && e?.states?.[r]?.attributes?.view_service === 1));
    for (const [r, a] of this.views)
      s.has(r) || (a.reset(), this.views.delete(r), this.changed());
    for (const r of s)
      this.views.has(r) || this.views.set(r, new Hi(this.changed)), this.views.get(r).update(e, r, n);
  }
}
const bi = (t) => String(t ?? "").trim().replace(/^(\d{1,2}:\d\d):\d\d$/, "$1").replace(/^(\d):/, "0$1:");
function zn(t, e, i, n) {
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = [], l = /* @__PURE__ */ new Set(), d = t.map(({ entity: u, name: h }, p) => {
    const m = h.trim() || "Kind " + (p + 1), A = i?.get(u), x = l.has(u);
    l.add(u);
    const v = u ? x ? "Wochensensor doppelt ausgewählt." : A ? A.error || (A.data ? "" : A.pending ? "Plan wird geladen." : "Keine Daten verfügbar.") : "Kein verfügbarer Suite-Wochensensor." : "Wochensensor auswählen.";
    return v && a.add(m + ": " + v), { label: m, data: v ? null : A.data, weeks: /* @__PURE__ */ new Map() };
  });
  for (const u of e) {
    const h = C(u), p = h ? u.getDay() || 7 : 0, m = p ? rt(u) : "", A = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][p - 1];
    for (const x of d) {
      const { label: v, data: w, weeks: D } = x, F = !!(h && w?.loaded_days.includes(h) && Array.isArray(w.weeks[m])), P = o.length;
      if (o.push({ label: v, date: u, loaded: F }), !F) {
        w && a.add(v + ": Für einzelne Tage fehlt der Plan.");
        continue;
      }
      D.has(m) || D.set(m, n(w.weeks[m]) ?? []);
      for (const f of D.get(m)) {
        const y = p - 1, $ = f.cell_times?.[y], S = $?.time || f.time, M = Ni(S), se = bi($?.start || M.start || f.start), re = bi($?.end || M.end || f.end), K = f.break ? "break" : pe(S), E = se + "-" + re, Y = JSON.stringify([K, E]), X = f.cells?.[y] ?? "";
        if (X && !f.break && /^\d+$/.test(K) && (r.has(K) && r.get(K) !== E && a.add("Abweichende Stundenzeiten werden in getrennten Zeilen angezeigt."), r.set(K, E)), s.has(Y) || s.set(Y, f.break ? { break: !0, time: S, start: se, end: re, label: f.label } : { time: S, start: se, end: re, cells: [], cell_styles: [], cell_details: {}, subject_changes: {} }), f.break || !X) continue;
        const H = s.get(Y);
        H.cells[P] = [H.cells[P], X].filter(Boolean).join(`

`), H.cell_styles[P] = f.cell_styles?.[y] ?? H.cell_styles[P];
        for (const J of ["cell_details", "subject_changes"]) {
          const Ye = f[J]?.[A];
          Ye && (H[J][P] = [...H[J][P] ?? [], ...Ye]);
        }
      }
    }
  }
  return { rows: [...s.values()].sort((u, h) => u.start.localeCompare(h.start) || u.time.localeCompare(h.time, "de", { numeric: !0 })), columns: o, warnings: [...a] };
}
function Fn(t) {
  const e = {}, i = (n) => !n || typeof n.text != "string" || !n.text.trim() || typeof n.subject != "string" || !n.subject.trim() || !["rooms", "teachers", "notes"].every((s) => Array.isArray(n[s]) && n[s].every((r) => typeof r == "string")) ? null : {
    text: n.text,
    subject: n.subject,
    ...typeof n.subject_label == "string" && n.subject_label.trim() && !/[\r\n]/.test(n.subject_label) ? { subject_label: n.subject_label.trim() } : {},
    rooms: [...n.rooms],
    teachers: [...n.teachers],
    notes: [...n.notes]
  };
  for (const n of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"])
    Array.isArray(t?.[n]) && (e[n] = t[n].flatMap((s) => {
      const r = i(s);
      if (!r) return [];
      const a = i(s.original);
      return [{ ...r, ...a ? { original: a } : {} }];
    }));
  return e;
}
function Mt(t, e) {
  const i = (s) => s.replace(/\r/g, "").split(`
`).map((r) => r.trim()).filter(Boolean).join(`
`), n = e.filter((s) => i(s.text) === i(t));
  return n.length !== 1 ? null : n[0];
}
const Rn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABIcSURBVHhe7VtJcFzHeR5QMikRlIRZZFdycMpmypITH1yu8ikX2/Ill7gqp+SQQyLFcWkxRWKbGQwI7pscuXKwKZWocsUEKZKirEqUikkCmDdYZjADEAAlEtwXR9wJkgI5G4AZ/C/1/728v/u9AZXIpzhT9dXr9e/+v/d399/db0Kh///5f9Huse8+uz6XCCcze8IJpzecyPRGEMnBfZEuxJB4Jgf3R1KD+ymeHBL5mEbxwf0tGE8N9YryEpiP6d0qDetI2YnM/kin47Xlx34sT/1JDffqtvGZNNqgMi1xlDn0TjiVa4/15L5j6+n7PdN29Nvh7tzRaM+oG9t6wo1unnSjmybc6OYJN4bhLZNuTCK6ddKNKaj0rVMC28QTy0e3yDSCqmPFNytgO9ie2ZYBao/LnHKfle1pmaqPUlZsywk32p1zI+tHPwq3Hv2WrTf9wh39fxNZn69gw5HUoBvpykAUkRLPSGoQKA3jMqziXnjQQ/egqCPhybHK8fzUIMS6B712WZ5uQ7WD5Sw5Hrzyqk4kNSRe6oZ8qaWz70eG8tFE+oVoT8GN9Iy6kaTjVdIdUZ32Os8bUMqLsKyvOmLVM+UxoELdkgA7T8EmOQhdVt8kGSo9ujHvRnvy9XAi/Rek/FdajzZHEpnfRTeO+5T3CEDhJiE63yKKExKoqKHMEvmIIDIkUY3iZp+8NIVw0oHYlgm08HOhHueJUEs883Js2ycuvjnM9BNgCtad5orbZXmHWbqAV8dMN4eVnccR6x7yKf55wIkQOg/9fSicyDg48VBG0ivACTDGsRZoh+U8waHk+DqjlPTmBFWGt9sIOExoqNgEBKUxGASgzonMkVA47tyJ9mQDCdAVbUF23CKNxp1vOChIxYOIDmg7yFIIQcoGpUlErLkhuj7nhhODV0PhhFOOdA8bBIhZ06+oB9UpvyKBShj1GhFgppPiqi8N5TGFeT4OEZ9VcYvMQLR7xA3HndlQOJGuaAJ0gYCGlDBmtrxzQTDrSgWXIIHqMKXtMnZfNDhRbGjyYahk6XlsaQI4m54werIyIowTp5g8zXSLyABFeFx31keOJ9+nuFaUl/e370tHWd0jbgQJaEk6fgJkR4wJLaARXDUUsJPqDVO+XFF0g9QZqxMBb9mGku2X5Vkjf9NB/QwCEZDIzIbCkgBs6Eut/RB6/RiEXu+D0No+8aT4MRk/BqE1Mo7PNUc9GGWsdCVP5XO5FOZxVZ+307dollNhCbuvul3WX8xfcwweX9cP4SROgpKASDJTCaeG3eWt/fCjPSdge/9l2DlwGXb0BwPzvfglBpbed0lA1xHhnQNXSDaHSL8MO+36rB/b+xCeDKOt/wFQzl+/OwUrWvsAdW6JOw/QDyg/1ua48Y/Owx/KL/7v5+Gx9oywgKc60uU/3ph17zyco8zFeh0A6jBfq8Pcgo3akmnzC6IuyqjValIWQHW+BqXqApTn/ChJ8DCWxTrUn8U61Gt17BjGoDxf16jocA0qC166iRpUdb+EzJuzVfhKT9Z9qtOZDTW3p8vf3Flwi9UFaqBWr8N/XK7CrokSvHmiDG9OleDNqbIIU1w8fy7j/zwl8LOpMuyaLMG/XarCQr0uOr64CBuPXITntufgz3eNwrc+J/5sRw6+sS0HW45eIhkoq7xQX9x3rrq4Y0K09YbCpIjrtEkP1KeJEmAd7BfqhjreK83B6m2jbnNbeja0smOg8vzOgjtbnid2zt2fh9aRh9A1WoTufImQks/uAoNM50iOFmHtcBFO30UyASY+nYWmtX2won0AVsYdgc40PNmZpieiWabZWN42AMvW9cPUtQckq3BzHl4ffggp3geG9YixsngyYF5XvgTrRopw/r7QcebhHHx9W95d1Z6eDTV3pivP7xrTBJy4PQ/x0SJsGCvBRoVxFlZxO22sRHXas0UYvymGU//ZGfhS2wCEA5YhvZwpPyMgH4lzzt8lWUPX5qAjJ/sl296EUOHxMoU1WB7W6cgW4ZM7jICto5KAeLry/Bvj7mxFZH58Zx4So0Wfcj4oAlgjqqGJW0JW+vxdUsImgDwxToD2370yWOeJ9gEYvCAIGL4+B505r1+koIROU4oH5MVzRTg5I/qF893Xto66zYYFMAKwsGEBNpQFWMprAm4LWc6Fe/BEh0eA7TqbHp1pEbhWIwFDF+8FEtAIn4+AKnx9e95d1Zl+EGruSJef31UwCRgNECzZ1eEA5TcUTAKUBWillamrTRdTWO0PFBGY/0RbPwxeEAQMBRDAFQzsJysTz5UMAr6GcwCtAp1O+TkkgOaARTkEGgi2xpZBQIERoIbAOY8AscNUfn+QBZggApYYApwE2/SNMrKv+FJPsSGAk2BzOxGQrngEAJwgCxBDIGgY8LevCUDlx0rQUygSAcclATiBeXOAUMpWVJs+34ApAjoGYFAOgZHr80QA71Mjcw8CHwJiFSgwAtgyiCy1jhShR75R4w2zMCqLWK+QF1g79BCm1BxgDQFbSZOEBgTIITCIq0DWPwQepThig3wxaN2CgKqwADEEuAUsosMBe06VIZlDPwCVk+tpvgjdBYQM54uQyhfJX1CIZx/C7k/KUJReXN/ZGXhsXZ+1v7csga0KuIPUq0NXhjZnahnEzqN/gr4GtWe13TWKfkhJP7GceJagM1uEtpEiXJkV/on2AxQBnh+wSC5nrVaHW6U63FQos3DJypO4Qc8a1VVu6+W7ZYh1ORB69Qg5RE3rvF1h07p+AQyrNIbQa0fhj9Zn4Or9ivZQ+z+twtsnS7Bnumzg3ekKi2O4Au9Ml+EdelZg98kyjFyfI48SZZkWgH6ARQD+0DcvVuahhKjKZ1CchStzwsRgcRHqch8wcukevHL4zOIrh0/DqwofnIHXPjhDTxE/TfHX6HkaXnn/NGD50SufkQyUJfYVi18I9RpaJhKgJsH0bGhVZ7ryzTeUH7BIG4eXD5+Br27Kwp9u9bAan9tyJmQa5iG+unEIfnxoGkpzYiOkSPgiv3q9RsDNzJ1yjSZpHA70nFkQUHGWZ+OzSk1bJhFAfoCDBDhlIkBOgr89PQOhNf3ko69KOLAq7sBTCURGYxUC8xVkueZ4msz9w49viN4v1uHsvQU4cL4CB85X4eAFgUZhnoZ1zt6bF51eXITrxRpsHi/RSoCrFAKX62S+RJ6rAIZFHGd9BZzUd02W4X5VzE0zRSSgoAmoPMf2Au9N3oSm1gH/wShdRojT1kbAyS209hj869g1knW3XKPVpD1XlB21oTpuApVry4pVZaYszBb3ArjPoFmf+/wSm8fLBL4n0KvAWIlIUHsB8gOQgHhmNrQqnqnyvcChqZu0C/MRwGBcShjurQPL1vVB7/h1koW7r8Sj3GrWSR7GJRbf3oX7Yps+fF246NrxMeApjlai05k8tJyTM2oVQFcYLQAJSGTYHCAIeKx1wKe0D/w8Xi9xGZrB90oCLt6fp+UoiACugJ1HnS4UibyLnykChCfoV14RIMJIgCaB+QmCAM8RWr1jTFmAI3aDcggQAW2fgwADnIBj2gI0AQW/go8kYKwkCFAWcM0igLnBxlsPIAHlib2A5wcQAWQBOAn+zBoCrWwIBO7cGAwnR1hA73FFwEJjAgJM2SYAnZpL0gJwHce5wajDXWGLAJ6/cUwMp1PWEGjuSD+gZZDvBg8+kgAZNu7yvfN4TgB2Hr3FwCEQQISPgLxHAA4BmgPUW21AgJgITfn49O0FkABaBcgR8vYCxiRobFUD3r4Ev80hAtQQkAQohRoRwTvMsRQBthUos9cEGBZgEyA8QbEM4hzADkTQAtBFRZ/dVjTGrMDb4HhXWkQArgJqCDACbNhvLpiAokmAGgKyHleaP4PkGZNgcQ5WK0fIPhHSQ0AeYNgkEOxhwZZCJGCfJmC+IQGahAYdRuCGTE+CuAwiAayeUFas/48iwB4CNAl24IkQ7QY9R0hPgksRIK3AT4BjDIEL0g8gZQM6ZZPB42IL+5Bk4E9bgE2chHKEjAlQhlEe9kNNgtoR6nQeeEPAJiBo3Bt7em/c6yGRdOgebq/0BGerNTqXb88+1O4pubIMGOdpuHXFOB5jbz9eggfkvspVoKEf4H/7tnWh56mXQXSFcTNEFmBNgjQE2rgr7BHhXw1MJyicTJMrrCwA/fjbpRpkrs5B+uocONfUc56AYYF5SFOeSBuQuFXyNjBoAUiiZ+p+56cRATQEGAH6VLiTjsVxL2CtAnIvsPQQYCRoa8AhcEx7gr+f3aBHAA4BTsDm4xI2AVa84RyAl6OrEtITNBwhkwC93ltrvw2xDDILAIBfFa7D934xCT/YPQE/fGtSYDdigvDCLyfgBXyq+O4J+MEvJ+D7vzgOvWNKTjABWyzludI6LOeURM47FFV+gD4Vtl1hcwh4X2WZHzE2IsDbC5y6WYTlHWloWjcAy9vTsEICwx4G6BqMniyOJ0RPdgzAmVtFkqX8AFvZIPC5QU2qxhyAFkC7QSSA7gWsZVASoCY4wwq48na+RUDf2bvwOLsaU/XVkklpWoZHogKSoc4EDT+ggcJ2nK8sRIC8syQ/gPYCjZbBtrSwAD7rEwFKCevty+0xdhq/xFBDwHc1xu4ExKrBrsgUOZKglqRDddWpsN4L+JwgNvFZb99HAHOEaAjQKqD2Ag1XAf/9nUkC6zwdiHgWIAgQn6Twb3nMMwRmGZyAhAP41Qq/GMEhQD5Dozduk8EIEKuA0NG7GlOHotZ5gJoEuXKig1x5660xApQrLG6G+oUFsA2TOkOwCeCgu8GOdMO7wUe9dRX3CLAPRKQfgN8H0DJoE4Dn976OmeNema8ybVTUbwFiCBgyZP1AZ4vkBlyOyvMAToAKUzwgTe0YbQLID1DbYXsOODh1Q+wG7TfkGwJsE8QtgHmCeDu8Qt4Oa+WMydQPdXHiI0CdCFlv3SDAJoSlCT/AdIWb0RVeqQhQq8DkDZrJlybAfPP60lPtBqUFOOfxejwtiQpS1kzXRKohQLfDYg7ASdA7ETIPPrmiQUMCIS5HGQHaFcZJEO8G+TIYZAEadroiQKRxT9C7Hmf1JZHKYpQcERfAOBKwghGAQ2CpvYBWNijeYBUQBHSI7fADScD+iRu0lPlnak9hNYkpa9Bl8BpszTH4Vf4qyaK7Qbmz5Mrrt6/+n6AtQMkReY+v6wPn3AzJok9kssIRUkppc2dvWoMRgWXw8xr9iYw8D2huFwQUv8EsYOrqLJlt6Kf4taX4AlPc6+FdHoa9+zwRZ/d5Pz1KnR7/r1mSdWmmTJ+64j0fHpejZS1TZbVcmS6hZb16BGLJNPzubplknbk7T/cCOAz0/YHcQRoXIdalCALvGPBc4mZRXozQZoi+EPks1BJPX4lsGHXP3xYuJ/5+e/oO/PjgNOEnh6bhJ++f9nCIhd8/Df+E8UP4nIaXDpyCj07eIhlqI4Se3IsHpuHFA6fgHw+KMi8dmIaXKCzjKnxwmsr8w3un4MX3TkFGmj/JWqzD5O15OHyhAh9eRFThw0tV+I188vBvMH5RxD+4WIXDF6twjg5WRJ9O3ngIT68fdZ9JDJ4NxZKDv16WHHfxM1JqjC4Qv9hP3Ofh3eDvQVYNP5QU8oQC/3uol7LhyEVo6qJ/jOxGAr7zdCrnfrkn6yIz9MOPHOXlJgE7ERR+FKjzGBYXnF6Yl7HiNmp45d6ojJSry/J0s5y69cZvF6Pdw+7TyWE3nMiK/xDGEpldT27+xF29LefiBub/6u8/p+/An2wagZWbPnajifQm/tfBpmdTmd7mjSfclams+1d7pmDXwBV4O3cVdmc/hbeyV2H3yKeEt+STIPOwHD6pHKV55Shd5msZsiyVY2EtU5Vn8OR74SAIGWbZHf1X4C/fnoAnEyNuc8+UG00MvsuV179YamhtOJW9uTw55jYlEAW3KZF3Q/hMFsQT43FMy7uhZJ7Sl3VhXp7yCJjOwqGkqE9IFNxlWIfkybKUh+VHqQ7mYTmv3phXBp9dTJ4EyezCcgLLSIeC2xTPu03xgru8a8wNp0auRZNDL9t6G7+n4n3RaFf276Kp4X+JJJzeSDy9l5B0eluSzj78M3Uk0b8/khjojSSdfRqJ9P6WeHof1UFQelphLyLWRWUxr5fS6I/SKo7hAQlsV9anfNG+QkzU99rS7Tm9sa7MXi8tvTeSyPw63DXy83BX9m+fWeO02Pr+wf/+G2wTareFRB0eAAAAAElFTkSuQmCC";
function Ki(t) {
  const e = /* @__PURE__ */ new Map();
  for (const i of Array.isArray(t) ? t : []) {
    const n = typeof i?.subject == "string" ? i.subject.trim() : "", s = typeof i?.name == "string" ? i.name.trim() : "";
    n && s && !/[\r\n]/.test(n + s) && e.set(we(n), { subject: n, name: s });
  }
  return [...e.values()];
}
function Bn(t, e, i = "") {
  if (!t) return t;
  const n = typeof i == "string" && !/[\r\n]/.test(i) ? i.trim() : "";
  if (!e?.length && !n) return t;
  const [, s, r, a] = /^(Entfällt:\s*)?(.+?)((?:\s*\(geändert\)|\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)*)$/iu.exec(t) ?? [];
  if (!r) return t;
  const o = e?.find((d) => we(d.subject) === we(r)), l = o ? o.name : n;
  return l ? (s || "") + l + a : t;
}
const at = globalThis, Ut = at.ShadowRoot && (at.ShadyCSS === void 0 || at.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Kt = /* @__PURE__ */ Symbol(), _i = /* @__PURE__ */ new WeakMap();
let Ii = class {
  constructor(t, e, i) {
    if (this._$cssResult$ = !0, i !== Kt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Ut && t === void 0) {
      const i = e !== void 0 && e.length === 1;
      i && (t = _i.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), i && _i.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Pn = (t) => new Ii(typeof t == "string" ? t : t + "", void 0, Kt), Vi = (t, ...e) => {
  const i = t.length === 1 ? t[0] : e.reduce((n, s, r) => n + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[r + 1], t[0]);
  return new Ii(i, t, Kt);
}, On = (t, e) => {
  if (Ut) t.adoptedStyleSheets = e.map((i) => i instanceof CSSStyleSheet ? i : i.styleSheet);
  else for (const i of e) {
    const n = document.createElement("style"), s = at.litNonce;
    s !== void 0 && n.setAttribute("nonce", s), n.textContent = i.cssText, t.appendChild(n);
  }
}, yi = Ut ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let i = "";
  for (const n of e.cssRules) i += n.cssText;
  return Pn(i);
})(t) : t, { is: Nn, defineProperty: Wn, getOwnPropertyDescriptor: Hn, getOwnPropertyNames: Un, getOwnPropertySymbols: Kn, getPrototypeOf: In } = Object, ge = globalThis, wi = ge.trustedTypes, Vn = wi ? wi.emptyScript : "", Ln = ge.reactiveElementPolyfillSupport, Ke = (t, e) => t, _t = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Vn : null;
      break;
    case Object:
    case Array:
      t = t == null ? t : JSON.stringify(t);
  }
  return t;
}, fromAttribute(t, e) {
  let i = t;
  switch (e) {
    case Boolean:
      i = t !== null;
      break;
    case Number:
      i = t === null ? null : Number(t);
      break;
    case Object:
    case Array:
      try {
        i = JSON.parse(t);
      } catch {
        i = null;
      }
  }
  return i;
} }, It = (t, e) => !Nn(t, e), vi = { attribute: !0, type: String, converter: _t, reflect: !1, useDefault: !1, hasChanged: It };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), ge.litPropertyMetadata ?? (ge.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Ee = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = vi) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const i = /* @__PURE__ */ Symbol(), n = this.getPropertyDescriptor(t, i, e);
      n !== void 0 && Wn(this.prototype, t, n);
    }
  }
  static getPropertyDescriptor(t, e, i) {
    const { get: n, set: s } = Hn(this.prototype, t) ?? { get() {
      return this[e];
    }, set(r) {
      this[e] = r;
    } };
    return { get: n, set(r) {
      const a = n?.call(this);
      s?.call(this, r), this.requestUpdate(t, a, i);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? vi;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Ke("elementProperties"))) return;
    const t = In(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Ke("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Ke("properties"))) {
      const e = this.properties, i = [...Un(e), ...Kn(e)];
      for (const n of i) this.createProperty(n, e[n]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [i, n] of e) this.elementProperties.set(i, n);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, i] of this.elementProperties) {
      const n = this._$Eu(e, i);
      n !== void 0 && this._$Eh.set(n, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const i = new Set(t.flat(1 / 0).reverse());
      for (const n of i) e.unshift(yi(n));
    } else t !== void 0 && e.push(yi(t));
    return e;
  }
  static _$Eu(t, e) {
    const i = e.attribute;
    return i === !1 ? void 0 : typeof i == "string" ? i : typeof t == "string" ? t.toLowerCase() : void 0;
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
    for (const i of e.keys()) this.hasOwnProperty(i) && (t.set(i, this[i]), delete this[i]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return On(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ?? (this.renderRoot = this.createRenderRoot()), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, i) {
    this._$AK(t, i);
  }
  _$ET(t, e) {
    const i = this.constructor.elementProperties.get(t), n = this.constructor._$Eu(t, i);
    if (n !== void 0 && i.reflect === !0) {
      const s = (i.converter?.toAttribute !== void 0 ? i.converter : _t).toAttribute(e, i.type);
      this._$Em = t, s == null ? this.removeAttribute(n) : this.setAttribute(n, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const i = this.constructor, n = i._$Eh.get(t);
    if (n !== void 0 && this._$Em !== n) {
      const s = i.getPropertyOptions(n), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : _t;
      this._$Em = n;
      const a = r.fromAttribute(e, s.type);
      this[n] = a ?? this._$Ej?.get(n) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, i, n = !1, s) {
    if (t !== void 0) {
      const r = this.constructor;
      if (n === !1 && (s = this[t]), i ?? (i = r.getPropertyOptions(t)), !((i.hasChanged ?? It)(s, e) || i.useDefault && i.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, i)))) return;
      this.C(t, e, i);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: i, reflect: n, wrapped: s }, r) {
    i && !(this._$Ej ?? (this._$Ej = /* @__PURE__ */ new Map())).has(t) && (this._$Ej.set(t, r ?? e ?? this[t]), s !== !0 || r !== void 0) || (this._$AL.has(t) || (this.hasUpdated || i || (e = void 0), this._$AL.set(t, e)), n === !0 && this._$Em !== t && (this._$Eq ?? (this._$Eq = /* @__PURE__ */ new Set())).add(t));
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
        for (const [n, s] of this._$Ep) this[n] = s;
        this._$Ep = void 0;
      }
      const i = this.constructor.elementProperties;
      if (i.size > 0) for (const [n, s] of i) {
        const { wrapped: r } = s, a = this[n];
        r !== !0 || this._$AL.has(n) || a === void 0 || this.C(n, void 0, s, a);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((i) => i.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (i) {
      throw t = !1, this._$EM(), i;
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
Ee.elementStyles = [], Ee.shadowRootOptions = { mode: "open" }, Ee[Ke("elementProperties")] = /* @__PURE__ */ new Map(), Ee[Ke("finalized")] = /* @__PURE__ */ new Map(), Ln?.({ ReactiveElement: Ee }), (ge.reactiveElementVersions ?? (ge.reactiveElementVersions = [])).push("2.1.2");
const Ie = globalThis, $i = (t) => t, yt = Ie.trustedTypes, xi = yt ? yt.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Li = "$lit$", ue = `lit$${Math.random().toFixed(9).slice(2)}$`, Zi = "?" + ue, Zn = `<${Zi}>`, Se = document, Je = () => Se.createComment(""), qe = (t) => t === null || typeof t != "object" && typeof t != "function", Vt = Array.isArray, Jn = (t) => Vt(t) || typeof t?.[Symbol.iterator] == "function", zt = `[ 	
\f\r]`, He = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, ki = /-->/g, Si = />/g, ye = RegExp(`>|${zt}(?:([^\\s"'>=/]+)(${zt}*=${zt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Ai = /'/g, Di = /"/g, Ji = /^(?:script|style|textarea|title)$/i, qn = (t) => (e, ...i) => ({ _$litType$: t, strings: e, values: i }), c = qn(1), Fe = /* @__PURE__ */ Symbol.for("lit-noChange"), b = /* @__PURE__ */ Symbol.for("lit-nothing"), Ci = /* @__PURE__ */ new WeakMap(), ve = Se.createTreeWalker(Se, 129);
function qi(t, e) {
  if (!Vt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return xi !== void 0 ? xi.createHTML(e) : e;
}
const Qn = (t, e) => {
  const i = t.length - 1, n = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = He;
  for (let o = 0; o < i; o++) {
    const l = t[o];
    let d, g, u = -1, h = 0;
    for (; h < l.length && (a.lastIndex = h, g = a.exec(l), g !== null); ) h = a.lastIndex, a === He ? g[1] === "!--" ? a = ki : g[1] !== void 0 ? a = Si : g[2] !== void 0 ? (Ji.test(g[2]) && (s = RegExp("</" + g[2], "g")), a = ye) : g[3] !== void 0 && (a = ye) : a === ye ? g[0] === ">" ? (a = s ?? He, u = -1) : g[1] === void 0 ? u = -2 : (u = a.lastIndex - g[2].length, d = g[1], a = g[3] === void 0 ? ye : g[3] === '"' ? Di : Ai) : a === Di || a === Ai ? a = ye : a === ki || a === Si ? a = He : (a = ye, s = void 0);
    const p = a === ye && t[o + 1].startsWith("/>") ? " " : "";
    r += a === He ? l + Zn : u >= 0 ? (n.push(d), l.slice(0, u) + Li + l.slice(u) + ue + p) : l + ue + (u === -2 ? o : p);
  }
  return [qi(t, r + (t[i] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), n];
};
class Qe {
  constructor({ strings: e, _$litType$: i }, n) {
    let s;
    this.parts = [];
    let r = 0, a = 0;
    const o = e.length - 1, l = this.parts, [d, g] = Qn(e, i);
    if (this.el = Qe.createElement(d, n), ve.currentNode = this.el.content, i === 2 || i === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = ve.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Li)) {
          const h = g[a++], p = s.getAttribute(u).split(ue), m = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: r, name: m[2], strings: p, ctor: m[1] === "." ? Yn : m[1] === "?" ? Xn : m[1] === "@" ? es : wt }), s.removeAttribute(u);
        } else u.startsWith(ue) && (l.push({ type: 6, index: r }), s.removeAttribute(u));
        if (Ji.test(s.tagName)) {
          const u = s.textContent.split(ue), h = u.length - 1;
          if (h > 0) {
            s.textContent = yt ? yt.emptyScript : "";
            for (let p = 0; p < h; p++) s.append(u[p], Je()), ve.nextNode(), l.push({ type: 2, index: ++r });
            s.append(u[h], Je());
          }
        }
      } else if (s.nodeType === 8) if (s.data === Zi) l.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(ue, u + 1)) !== -1; ) l.push({ type: 7, index: r }), u += ue.length - 1;
      }
      r++;
    }
  }
  static createElement(e, i) {
    const n = Se.createElement("template");
    return n.innerHTML = e, n;
  }
}
function Re(t, e, i = t, n) {
  if (e === Fe) return e;
  let s = n !== void 0 ? i._$Co?.[n] : i._$Cl;
  const r = qe(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(t), s._$AT(t, i, n)), n !== void 0 ? (i._$Co ?? (i._$Co = []))[n] = s : i._$Cl = s), s !== void 0 && (e = Re(t, s._$AS(t, e.values), s, n)), e;
}
class Gn {
  constructor(e, i) {
    this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = i;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(e) {
    const { el: { content: i }, parts: n } = this._$AD, s = (e?.creationScope ?? Se).importNode(i, !0);
    ve.currentNode = s;
    let r = ve.nextNode(), a = 0, o = 0, l = n[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let d;
        l.type === 2 ? d = new Ge(r, r.nextSibling, this, e) : l.type === 1 ? d = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (d = new ts(r, this, e)), this._$AV.push(d), l = n[++o];
      }
      a !== l?.index && (r = ve.nextNode(), a++);
    }
    return ve.currentNode = Se, s;
  }
  p(e) {
    let i = 0;
    for (const n of this._$AV) n !== void 0 && (n.strings !== void 0 ? (n._$AI(e, n, i), i += n.strings.length - 2) : n._$AI(e[i])), i++;
  }
}
class Ge {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(e, i, n, s) {
    this.type = 2, this._$AH = b, this._$AN = void 0, this._$AA = e, this._$AB = i, this._$AM = n, this.options = s, this._$Cv = s?.isConnected ?? !0;
  }
  get parentNode() {
    let e = this._$AA.parentNode;
    const i = this._$AM;
    return i !== void 0 && e?.nodeType === 11 && (e = i.parentNode), e;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(e, i = this) {
    e = Re(this, e, i), qe(e) ? e === b || e == null || e === "" ? (this._$AH !== b && this._$AR(), this._$AH = b) : e !== this._$AH && e !== Fe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : Jn(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== b && qe(this._$AH) ? this._$AA.nextSibling.data = e : this.T(Se.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: i, _$litType$: n } = e, s = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = Qe.createElement(qi(n.h, n.h[0]), this.options)), n);
    if (this._$AH?._$AD === s) this._$AH.p(i);
    else {
      const r = new Gn(s, this), a = r.u(this.options);
      r.p(i), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let i = Ci.get(e.strings);
    return i === void 0 && Ci.set(e.strings, i = new Qe(e)), i;
  }
  k(e) {
    Vt(this._$AH) || (this._$AH = [], this._$AR());
    const i = this._$AH;
    let n, s = 0;
    for (const r of e) s === i.length ? i.push(n = new Ge(this.O(Je()), this.O(Je()), this, this.options)) : n = i[s], n._$AI(r), s++;
    s < i.length && (this._$AR(n && n._$AB.nextSibling, s), i.length = s);
  }
  _$AR(e = this._$AA.nextSibling, i) {
    for (this._$AP?.(!1, !0, i); e !== this._$AB; ) {
      const n = $i(e).nextSibling;
      $i(e).remove(), e = n;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class wt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, i, n, s, r) {
    this.type = 1, this._$AH = b, this._$AN = void 0, this.element = e, this.name = i, this._$AM = s, this.options = r, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(new String()), this.strings = n) : this._$AH = b;
  }
  _$AI(e, i = this, n, s) {
    const r = this.strings;
    let a = !1;
    if (r === void 0) e = Re(this, e, i, 0), a = !qe(e) || e !== this._$AH && e !== Fe, a && (this._$AH = e);
    else {
      const o = e;
      let l, d;
      for (e = r[0], l = 0; l < r.length - 1; l++) d = Re(this, o[n + l], i, l), d === Fe && (d = this._$AH[l]), a || (a = !qe(d) || d !== this._$AH[l]), d === b ? e = b : e !== b && (e += (d ?? "") + r[l + 1]), this._$AH[l] = d;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === b ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class Yn extends wt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === b ? void 0 : e;
  }
}
class Xn extends wt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== b);
  }
}
class es extends wt {
  constructor(e, i, n, s, r) {
    super(e, i, n, s, r), this.type = 5;
  }
  _$AI(e, i = this) {
    if ((e = Re(this, e, i, 0) ?? b) === Fe) return;
    const n = this._$AH, s = e === b && n !== b || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, r = e !== b && (n === b || s);
    s && this.element.removeEventListener(this.name, this, n), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class ts {
  constructor(e, i, n) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = i, this.options = n;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Re(this, e);
  }
}
const is = Ie.litHtmlPolyfillSupport;
is?.(Qe, Ge), (Ie.litHtmlVersions ?? (Ie.litHtmlVersions = [])).push("3.3.2");
const ns = (t, e, i) => {
  const n = i?.renderBefore ?? e;
  let s = n._$litPart$;
  if (s === void 0) {
    const r = i?.renderBefore ?? null;
    n._$litPart$ = s = new Ge(e.insertBefore(Je(), r), r, void 0, i ?? {});
  }
  return s._$AI(t), s;
}, Ve = globalThis;
class Me extends Ee {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    var i;
    const e = super.createRenderRoot();
    return (i = this.renderOptions).renderBefore ?? (i.renderBefore = e.firstChild), e;
  }
  update(e) {
    const i = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ns(i, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Fe;
  }
}
Me._$litElement$ = !0, Me.finalized = !0, Ve.litElementHydrateSupport?.({ LitElement: Me });
const ss = Ve.litElementPolyfillSupport;
ss?.({ LitElement: Me });
(Ve.litElementVersions ?? (Ve.litElementVersions = [])).push("4.2.2");
const rs = { attribute: !0, type: String, converter: _t, reflect: !1, hasChanged: It }, as = (t = rs, e, i) => {
  const { kind: n, metadata: s } = i;
  let r = globalThis.litPropertyMetadata.get(s);
  if (r === void 0 && globalThis.litPropertyMetadata.set(s, r = /* @__PURE__ */ new Map()), n === "setter" && ((t = Object.create(t)).wrapped = !0), r.set(i.name, t), n === "accessor") {
    const { name: a } = i;
    return { set(o) {
      const l = e.get.call(this);
      e.set.call(this, o), this.requestUpdate(a, l, t, !0, o);
    }, init(o) {
      return o !== void 0 && this.C(a, void 0, t, o), o;
    } };
  }
  if (n === "setter") {
    const { name: a } = i;
    return function(o) {
      const l = this[a];
      e.call(this, o), this.requestUpdate(a, l, t, !0, o);
    };
  }
  throw Error("Unsupported decorator location: " + n);
};
function Qi(t) {
  return (e, i) => typeof i == "object" ? as(t, e, i) : ((n, s, r) => {
    const a = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, n), a ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(t, e, i);
}
function fe(t) {
  return Qi({ ...t, state: !0, attribute: !1 });
}
var os = Object.defineProperty, ls = Object.getOwnPropertyDescriptor, Gi = (t) => {
  throw TypeError(t);
}, ie = (t, e, i, n) => {
  for (var s = n > 1 ? void 0 : n ? ls(e, i) : e, r = t.length - 1, a; r >= 0; r--)
    (a = t[r]) && (s = (n ? a(e, i, s) : a(s)) || s);
  return n && s && os(e, i, s), s;
}, Yi = (t, e, i) => e.has(t) || Gi("Cannot " + i), le = (t, e, i) => (Yi(t, e, "read from private field"), i ? i.call(t) : e.get(t)), ce = (t, e, i) => e.has(t) ? Gi("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, i), de = (t, e, i, n) => (Yi(t, e, "write to private field"), e.set(t, i), i), ot, lt, ct, dt, ut, ht, pt, gt;
function z(t) {
  return !!t && t.break === !0;
}
function vt(t) {
  return Math.min(1, Math.max(0, t));
}
function Lt(t) {
  if (!t) return null;
  const e = t.replace("#", "").trim();
  if (e.length !== 6) return null;
  const i = parseInt(e.slice(0, 2), 16), n = parseInt(e.slice(2, 4), 16), s = parseInt(e.slice(4, 6), 16);
  return [i, n, s].some((r) => Number.isNaN(r)) ? null : { r: i, g: n, b: s };
}
function Zt(t) {
  if (!t || typeof t != "object") return null;
  const e = {};
  return typeof t.bg == "string" && t.bg.trim() && (e.bg = t.bg.trim()), typeof t.color == "string" && t.color.trim() && (e.color = t.color.trim()), typeof t.border == "string" && t.border.trim() && (e.border = t.border.trim()), typeof t.bg_alpha == "number" && !Number.isNaN(t.bg_alpha) && (e.bg_alpha = vt(t.bg_alpha)), Object.keys(e).length ? e : null;
}
function Ei(t, e) {
  return (Array.isArray(t) ? t : []).map((i) => {
    if (z(i))
      return { break: !0, time: (i.time ?? "").toString(), label: (i.label ?? "Pause").toString() };
    const n = Array.isArray(i?.cells) ? i.cells : [], s = Array.from({ length: e.length }, (p, m) => (n[m] ?? "").toString()), r = Array.isArray(i?.cell_styles) ? i.cell_styles : [], a = Array.from({ length: e.length }, (p, m) => Zt(r[m])), o = Array.isArray(i?.cell_times) ? Array.from({ length: e.length }, (p, m) => en(i.cell_times[m])) : [], l = (i?.time ?? "").toString(), d = ze(l), g = (i?.start ?? "").toString().trim(), u = (i?.end ?? "").toString().trim(), h = {
      time: l,
      start: g || d.start || void 0,
      end: u || d.end || void 0,
      cells: s
    };
    return h.subject_changes = nn(i?.subject_changes), a.some((p) => !!p) && (h.cell_styles = a), o.some((p) => !!p) && (h.cell_times = o), h;
  });
}
function Xi(t) {
  if (!t?.bg) return null;
  const e = t.bg.trim();
  if (e.startsWith("rgba(") || e.startsWith("rgb(") || e.startsWith("var(")) return e;
  const i = Lt(e);
  if (!i) return e;
  const n = typeof t.bg_alpha == "number" ? vt(t.bg_alpha) : 0.18;
  return `rgba(${i.r}, ${i.g}, ${i.b}, ${n})`;
}
function Ft(t, e = "#2196f3", i = 1) {
  const n = String(t ?? "").trim();
  if (n.toLowerCase() === "transparent") return { hex: e, alpha: 0 };
  const s = n.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (s) {
    const a = s[1].length === 3 ? [...s[1]].map((o) => o + o).join("") : s[1];
    return { hex: "#" + a.slice(0, 6), alpha: a.length === 8 ? parseInt(a.slice(6), 16) / 255 : i };
  }
  const r = n.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  return r ? {
    hex: "#" + r.slice(1, 4).map((a) => Math.min(255, Number(a)).toString(16).padStart(2, "0")).join(""),
    alpha: r[4] == null ? 1 : vt(Number(r[4]))
  } : { hex: e, alpha: i };
}
function cs(t, e) {
  const i = [], n = Xi(t);
  return n && i.push(`background:${n}`), t?.color && i.push(`color:${t.color}`), i.push(`border:${t?.border ?? e}`), i.join(";") + ";";
}
function Ti(t, e) {
  const i = (t ?? "").toString().trim();
  if (!i) return `rgba(0,0,0,${e})`;
  if (i.startsWith("rgba(") || i.startsWith("rgb(") || i.startsWith("var(")) return i;
  if (i.startsWith("#")) {
    const n = Lt(i);
    return n ? `rgba(${n.r}, ${n.g}, ${n.b}, ${vt(e)})` : i;
  }
  return i;
}
function ze(t) {
  return Ni(t);
}
function en(t) {
  if (t == null) return null;
  if (typeof t == "string") {
    const r = t.trim(), a = ze(r);
    return r ? { time: r, start: a.start, end: a.end } : null;
  }
  if (typeof t != "object") return null;
  const e = (t.time ?? "").toString().trim(), i = ze(e), n = (t.start ?? "").toString().trim() || i.start, s = (t.end ?? "").toString().trim() || i.end;
  return e || n || s ? { time: e || (n && s ? `${n}-${s}` : ""), start: n || void 0, end: s || void 0 } : null;
}
function Pt(t) {
  return (t ?? "").toString().trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, "");
}
function ds(t) {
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
function ji(t) {
  const e = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())), i = e.getUTCDay() === 0 ? 7 : e.getUTCDay();
  e.setUTCDate(e.getUTCDate() + 4 - i);
  const n = e.getUTCFullYear(), s = new Date(Date.UTC(n, 0, 4)), r = s.getUTCDay() === 0 ? 7 : s.getUTCDay(), a = new Date(s);
  a.setUTCDate(s.getUTCDate() + (4 - r));
  const o = e.getTime() - a.getTime();
  return { isoWeek: 1 + Math.round(o / (10080 * 60 * 1e3)), isoYear: n };
}
function Mi(t) {
  const e = (t ?? "").toString().trim().toUpperCase();
  return e === "A" || e === "B" ? e : null;
}
function Q(t) {
  const e = (t ?? "").toString().trim();
  return !e || e === "-" || e === "–" || e === "—";
}
function $e(t) {
  return t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function mt(t) {
  const e = Array.isArray(t) ? t : [], i = /* @__PURE__ */ new Map();
  for (const n of e) {
    if (typeof n != "string") continue;
    const s = n.trim().replace(/\s+/g, " ");
    s && i.set($e(s), s);
  }
  return [...i.values()];
}
function tn(t) {
  return t.trim().split(/\r?\n/, 1)[0].trim();
}
function nn(t) {
  const e = {};
  for (const i of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]) {
    if (!Array.isArray(t?.[i])) continue;
    const n = t[i].filter((s) => typeof s?.current == "string" && typeof s?.original == "string" && s.current.trim() && s.original.trim()).map((s) => ({ current: s.current, original: s.original }));
    n.length && (e[i] = n);
  }
  return e;
}
function us(t, e) {
  if (!e?.length) return t;
  const i = new Set(e.map($e));
  return t.split(/\r?\n\s*\r?\n/).filter((n) => !i.has($e(tn(n)))).join(`

`).trim();
}
function hs(t, e, i = (n, s, r) => n?.cells?.[r] ?? "") {
  const n = Array.isArray(t) ? t : [], s = Array.isArray(e) ? e : [];
  let r = -1;
  return n.forEach((a, o) => {
    z(a) || s.some((l, d) => !Q(i(a, o, l, d))) && (r = o);
  }), r >= 0 ? n.slice(0, r + 1) : [];
}
function xe(t) {
  const e = (t ?? "").toString().replace(/\r/g, "").split(`
`).map((n) => n.trim()), i = [];
  for (const n of e)
    if (!/^(—|–|-)$/.test(n)) {
      if (!n) {
        i.length && i[i.length - 1] !== "" && i.push("");
        continue;
      }
      i.push(n.replace(/\s+/g, " "));
    }
  for (; i[i.length - 1] === ""; ) i.pop();
  return i.join(`
`);
}
function ps(t) {
  const e = Zt(t);
  if (!e) return "";
  const i = {};
  return e.bg && (i.bg = e.bg, i.bg_alpha = typeof e.bg_alpha == "number" ? e.bg_alpha : 0.18), e.color && (i.color = e.color), e.border && (i.border = e.border), Object.keys(i).length ? JSON.stringify(i) : "";
}
function gs(t, e, i) {
  const n = Array.isArray(t) ? t : [];
  if (e < 0 || e >= n.length || z(n[e])) return { covered: !1, span: 1 };
  const s = (o) => {
    if (o < 0 || o >= n.length || z(n[o])) return null;
    const l = i(n[o], o) ?? {}, d = xe(l.text);
    return Q(d) ? null : JSON.stringify([d, ps(l.style), l.notes ?? [], l.subjectChanges ?? [], l.cellDetails ?? []]);
  }, r = s(e);
  if (!r) return { covered: !1, span: 1 };
  if (s(e - 1) === r) return { covered: !0, span: 0 };
  let a = 1;
  for (; s(e + a) === r; ) a += 1;
  return { covered: !1, span: a };
}
function sn(t) {
  const e = (t ?? "").toString().trim();
  if (!e.startsWith("sensor.")) return "";
  const i = e.slice(7), n = i.match(/^(.+)_woche$/i);
  if (n?.[1]) return `number.${n[1]}_woche_offset`;
  const s = i.match(/^stundenplan_woche_(.+)$/i);
  return s?.[1] ? `number.${s[1]}_woche_offset` : "";
}
function Rt(t) {
  const e = Pt(t);
  return ["mo", "montag", "mon", "monday"].includes(e) ? 1 : ["di", "dienstag", "tue", "tues", "tuesday"].includes(e) ? 2 : ["mi", "mittwoch", "wed", "wednesday"].includes(e) ? 3 : ["do", "donnerstag", "thu", "thurs", "thursday"].includes(e) ? 4 : ["fr", "freitag", "fri", "friday"].includes(e) ? 5 : ["sa", "samstag", "sat", "saturday"].includes(e) ? 6 : ["so", "sonntag", "sun", "sunday"].includes(e) ? 7 : null;
}
const Jt = [
  { key: "card_background", variable: "--stundenplan-card-background", label: "Kartenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "header_background", variable: "--stundenplan-header-background", label: "Tabellenkopf & Navigation", theme: "--secondary-background-color", fallback: "#eeeeee" },
  { key: "row_background", variable: "--stundenplan-row-background", label: "Zeilenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "divider_color", variable: "--stundenplan-divider-color", label: "Trennlinien", theme: "--divider-color", fallback: "#e0e0e0" }
], Le = {
  cancelled: { label: "Ausfall", background: "cancelled_background", color: "cancelled_text_color", bg: "#d32f2f", fg: "#ff5252", alpha: 0.2 },
  changed: { label: "Änderung", background: "changed_background", color: "changed_text_color", bg: "#f9a825", fg: "#ffb300", alpha: 0.18 }
};
function te(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}]/.test(e) && CSS.supports("color", e) ? e : "";
}
function rn(t) {
  const e = {};
  for (const { background: i, color: n } of Object.values(Le))
    for (const s of [i, n]) {
      const r = te(t[s]);
      r && (e[s] = r.toLowerCase() === "transparent" ? "transparent" : r);
    }
  return e;
}
function an(t) {
  return /^(Entfällt:\s*)(\S.*)$/iu.exec(t);
}
function on(t, e) {
  const i = t.trim().split(/\r?\n/, 1)[0];
  return an(i) ? "cancelled" : /\s*\(geändert\)$/iu.test(i) || e.some((n) => xe(n.current) === xe(t)) ? "changed" : null;
}
function ms(t, e, i, n) {
  if (!Object.values(Le).some(({ background: d, color: g }) => n[d] || n[g])) return { style: i, colors: {} };
  const s = new Set(t.split(/\n\s*\n/).map((d) => on(d, e)).filter(Boolean)), r = s.has("cancelled") ? "cancelled" : s.has("changed") ? "changed" : null;
  if (!r) return { style: i, colors: {} };
  const a = {};
  for (const d of s) {
    const g = n[Le[d].color];
    g && (a[d] = g);
  }
  const o = n[Le[r].background], l = { ...i };
  return o === "transparent" ? delete l.bg : o && Object.assign(l, { bg: o, bg_alpha: 1 }), Object.keys(a).length && i?.color && (a[r] ?? (a[r] = te(i.color)), delete l.color), { style: l, colors: a };
}
function zi(t) {
  const e = te(t.color), i = te(t.background);
  return `${e ? `color:${e};` : ""}${i ? `background-color:${i};` : ""}`;
}
function Ot(t) {
  const e = {};
  for (const { key: i } of Jt) {
    const n = te(t[i]);
    n && (e[i] = n);
  }
  return e;
}
const je = [
  { key: "font_size_subject", variable: "--stundenplan-font-size-subject", label: "Fächer (px)", min: 8, max: 64 },
  { key: "font_size_time", variable: "--stundenplan-font-size-time", label: "Stunden & Uhrzeiten (px)", min: 8, max: 64 },
  { key: "font_size_header", variable: "--stundenplan-font-size-header", label: "Wochentage / Tabellenkopf (px)", min: 8, max: 64 },
  { key: "font_size_details", variable: "--stundenplan-font-size-details", label: "Raum, Lehrer & Hinweise (px)", min: 8, max: 64 },
  { key: "row_height", variable: "--stundenplan-row-height", label: "Mindesthöhe der Stundenzeilen (px)", min: 24, max: 240 },
  { key: "header_table_gap", variable: "--stundenplan-header-table-gap", label: "Abstand Kopfzeile / Tabelle (px)", min: 0, max: 64 },
  { key: "font_size_title_compact", variable: "--stundenplan-font-size-title-compact", label: "Titelgröße kompakt (px)", min: 8, max: 64 }
];
function Nt(t) {
  const e = {};
  for (const { key: i, min: n, max: s } of je) {
    const r = t[i];
    if (typeof r != "number" && typeof r != "string" || String(r).trim() === "") continue;
    const a = Number(r);
    Number.isFinite(a) && (a > 0 || n === 0 && a === 0) && (e[i] = Math.max(n, Math.min(s, a)));
  }
  return e;
}
var Ue;
const ne = (Ue = class extends Me {
  constructor() {
    super(...arguments), ce(this, ot), ce(this, lt), ce(this, ct, []), ce(this, dt, !1), ce(this, ut, ""), ce(this, ht, null), ce(this, pt, "idle"), ce(this, gt, ""), this._jsonUrlLast = "", this._lastWatchSig = null, this._lastWeekOffset = null, this._uiViewMode = null, this._uiPopupOpen = !1;
  }
  getGridOptions() {
    return { columns: "full" };
  }
  syncCalendar() {
    this.syncTimetable(), this._calendar ?? (this._calendar = new Ri(() => this.requestUpdate())), this.isConnected && this._calendar.update(this.hass, this.config?.source_type === "family" ? "" : this.config?.calendar_entity ?? ""), this._holidays ?? (this._holidays = new Cn(() => this.requestUpdate())), this.isConnected && this.config && this._holidays.update(
      this.hass,
      this.config.holiday_calendar_entity ?? "",
      this.getHolidayDates(this.config),
      this.config.holiday_extra_titles
    );
  }
  getColumnDates(t, e = null) {
    if (e?.length) return e;
    const i = this.hasTimetableView(t) || this.autoWeekend(t) ? null : this.getHeaderDaysFromEntity(t), n = i && i.length >= (t.days?.length ?? 0) ? i : null, s = this.mondayOfWeek(this.getBaseDate(t));
    return (t.days ?? []).map((r) => {
      const a = Rt(r);
      if (!a) return null;
      if (n) return n.find((l) => (l.getDay() || 7) === a) ?? null;
      const o = new Date(s);
      return o.setDate(o.getDate() + a - 1), o;
    });
  }
  getHolidayDates(t) {
    const e = t.source_type ?? "manual", i = e === "family" || !!t.week_offset_entity && (e === "entity" || e === "sensor" && t.week_mode !== "off"), n = (this._uiViewMode ?? t.view_mode) === "rolling" && (!i || (this.getWeekOffsetValue(t) ?? 0) === 0), s = this.getColumnDates(t, n ? this.getRollingVisibleSlots(t, t.days_ahead ?? 0).map((r) => r.date) : null);
    return this._uiPopupOpen ? [...s, ...this.getColumnDates(t)] : s;
  }
  collectDatedEntries(t) {
    const e = Bt({ ...t, dated_entries: [...t.dated_entries ?? [], ...this._calendar?.entries ?? []] }, this.hass);
    return e.warnings.push(...this._calendar?.displayWarnings(!!N(this)) ?? []), e;
  }
  timetableEntity(t) {
    return ["entity", "sensor"].includes(t?.source_type) ? (t.source_type === "entity" ? t.source_entity_integration || t.source_entity : t.source_entity_legacy || t.source_entity) ?? "" : "";
  }
  hasTimetableView(t) {
    return t?.week_mode !== "off" && (t?.source_entity_a || t?.source_entity_b) ? !1 : this.hass?.states?.[this.timetableEntity(t)]?.attributes?.view_service === 1;
  }
  autoWeekend(t) {
    return (this.getWeekOffsetValue(t) ?? 0) === 0 ? jn(t.weekend_switch) : 0;
  }
  syncTimetable() {
    if (!this.config || !this.isConnected) return;
    const t = this.config.source_type === "family";
    if (!t && this._family && (this._family.reset(), this._family = null, this._familyOffset = 0), (t || !this.hasTimetableView(this.config)) && (this._timetable && (this._timetable.reset(), this._timetable = null), !t))
      return;
    let e = this.getHolidayDates(this.config);
    if ((this._uiViewMode ?? this.config.view_mode) === "rolling" && !(this.getWeekOffsetValue(this.config) ?? 0)) {
      const i = this.mondayOfWeek(/* @__PURE__ */ new Date());
      e = Array.from({ length: 21 }, (n, s) => {
        const r = new Date(i);
        return r.setDate(r.getDate() + s), r;
      });
    }
    t ? (this._family ?? (this._family = new Mn(() => this.requestUpdate())), this._family.update(this.hass, this.config.family_members, e)) : (this._timetable ?? (this._timetable = new Hi(() => {
      this.recomputeRows(), this.requestUpdate();
    })), this._timetable.update(this.hass, this.timetableEntity(this.config), e));
  }
  familyTable(t, e) {
    const i = { days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], source_time_key: "time" };
    return zn(t.family_members, e, this._family?.views, (n) => this.buildRowsFromArray(i, n));
  }
  timetableRows(t) {
    const e = this._timetable?.data, i = /* @__PURE__ */ new Map(), n = new Set(this.getHolidayDates(t).filter(Boolean).map(rt));
    for (const [s, r] of Object.entries(e?.weeks ?? {}))
      if (n.has(s))
        for (const a of this.buildRowsFromArray(t, r) ?? []) i.set(jt(a), a);
    return [...i.values()].sort((s, r) => (s.start ?? s.time).localeCompare(r.start ?? r.time));
  }
  viewWarning(t, e) {
    if (this.hasTimetableView(t)) {
      if (!this._timetable?.data) return this._timetable?.error || "Stundenplandaten für diese Ansicht werden geladen.";
      if (e.some((i) => i && !this._timetable.data.loaded_days.includes(C(i))))
        return "Für einen Teil dieser Ansicht liegen noch keine aktuellen Stundenplandaten vor.";
    } else if (this.timetableEntity(t)) {
      const i = this.getHeaderDaysFromEntity(t);
      if (i && e.some((n) => n && !i.some((s) => C(s) === C(n))))
        return "Die Datenquelle liefert diese Tage noch nicht. Bitte die Datenwoche auswählen oder die Suite aktualisieren.";
    }
    return "";
  }
  get hass() {
    return le(this, ot);
  }
  set hass(t) {
    de(this, ot, t);
    try {
      const e = this.config;
      if ((e?.source_type ?? "manual").toString() === "entity") {
        try {
          const l = (e?.view_mode ?? "week").toString(), d = Number(e?.days_ahead), g = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0;
          if (l === "rolling" && g === 0 && !this.hasTimetableView(e)) {
            const u = ((e?.week_offset_entity ?? "") + "").toString().trim();
            if (u && t?.states?.[u]) {
              const h = Number(t.states[u].state);
              Number.isFinite(h) && h !== 0 && (t.callService("number", "set_value", { entity_id: u, value: 0 }).catch?.(() => {
              }), window.setTimeout(() => {
                try {
                  const p = ((e?.source_entity_integration ?? e?.source_entity ?? "") + "").toString().trim();
                  p && this.hass?.callService("homeassistant", "update_entity", { entity_id: p });
                } catch {
                }
              }, 400));
            }
          }
        } catch {
        }
        const n = ((e?.source_entity_integration ?? e?.source_entity ?? "") + "").toString().trim(), s = t, a = (n ? s?.states?.[n] : void 0)?.attributes ?? {}, o = a?.no_plan === !0 || Array.isArray(a?.rows_table_json) && a.rows_table_json.length === 0 || Array.isArray(a?.rows_json) && a.rows_json.length === 0;
        if (n && o && !this.hasTimetableView(e)) {
          let l = ((e?.week_offset_entity ?? "") + "").toString().trim();
          l || (l = n.replace(/^sensor\./, "number.") + "_offset");
          const d = l && s?.states && l in s.states, g = n + "|" + l;
          if (d && this.__autokickSig !== g) {
            this.__autokickSig = g;
            const u = s.states[l]?.state, h = Number(u), p = Number.isFinite(h) ? h : 0;
            s.callService("number", "set_value", { entity_id: l, value: p }).catch?.(() => {
            }), window.setTimeout(() => {
              try {
                this.hass?.callService("homeassistant", "update_entity", { entity_id: n });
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
    return le(this, lt);
  }
  set config(t) {
    de(this, lt, t);
  }
  get _rowsCache() {
    return le(this, ct);
  }
  set _rowsCache(t) {
    de(this, ct, t);
  }
  get _noData() {
    return le(this, dt);
  }
  set _noData(t) {
    de(this, dt, t);
  }
  get _noDataMsg() {
    return le(this, ut);
  }
  set _noDataMsg(t) {
    de(this, ut, t);
  }
  get _jsonRows() {
    return le(this, ht);
  }
  set _jsonRows(t) {
    de(this, ht, t);
  }
  get _jsonStatus() {
    return le(this, pt);
  }
  set _jsonStatus(t) {
    de(this, pt, t);
  }
  get _jsonError() {
    return le(this, gt);
  }
  set _jsonError(t) {
    de(this, gt, t);
  }
  getWatchedEntities(t) {
    const e = /* @__PURE__ */ new Set(), i = (n) => {
      const s = (n ?? "").toString().trim();
      s && e.add(s);
    };
    return t.source_type === "family" ? (t.family_members.forEach((n) => i(n.entity)), Array.from(e)) : (i(t.dated_entries_entity), i(t.week_offset_entity), i(t.source_entity), i(t.source_entity_integration), i(t.source_entity_legacy), i(t.source_entity_a), i(t.source_entity_b), i(t.week_map_entity), Array.from(e));
  }
  getEntitySig(t) {
    const e = this.hass?.states?.[t];
    if (!e) return `${t}:<missing>`;
    const i = e.last_updated ?? "", n = e.last_changed ?? "", s = e.state ?? "", r = e.attributes ?? {}, a = r.plan ?? r.rows ?? r.rows_table ?? r.rows_json ?? r.rows_ha, o = Array.isArray(a) || typeof a == "string" ? a.length : 0;
    return `${t}|${i}|${n}|${s}|rowsLen=${o}`;
  }
  computeWatchSig(t) {
    const e = this.getWatchedEntities(t).map((s) => this.getEntitySig(s)), i = t.week_mode !== "off" ? this.getActiveWeek(t) : "off", n = this.getWeekOffsetValue(t);
    return `week=${i}|off=${n ?? "null"}::` + e.join("::");
  }
  recomputeRowsIfWatchedChanged() {
    if (!this.config) return;
    const t = this.computeWatchSig(this.config);
    t !== this._lastWatchSig && (this._lastWatchSig = t, this.recomputeRows());
  }
  getWeekOffsetValue(t) {
    if (t.source_type === "family") return this._familyOffset ?? 0;
    const e = (t.week_offset_entity ?? "").trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const i = this.hass.states[e], n = (t.week_offset_attribute ?? "").trim(), s = n ? i.attributes?.[n] : i.state, r = Number(s);
    return Number.isFinite(r) ? r : null;
  }
  async setWeekOffset(t, e) {
    if (t.source_type === "family") {
      this._familyOffset = Math.max(-1, Math.min(1, e)), this.requestUpdate();
      return;
    }
    const i = (t.week_offset_entity ?? "").trim();
    if (!i) return;
    const n = this.hass?.states?.[i], s = n?.attributes?.min, r = n?.attributes?.max, a = Number.isFinite(Number(s)) ? Number(s) : -52, o = Number.isFinite(Number(r)) ? Number(r) : 52;
    let l = e;
    l = Math.max(a, l), l = Math.min(o, l), await this.hass.callService("number", "set_value", { entity_id: i, value: l });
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
    const e = Ue.getStubConfig(), i = ((t?.type ?? e.type) + "").toString();
    if (!(i === "custom:stundenplan-card" || i === "stundenplan-card")) {
      this.config = this.normalizeConfig(e), this.recomputeRows();
      return;
    }
    this.config = this.normalizeConfig({ ...e, ...t, type: i }), this.recomputeRows(), this._lastWatchSig = null;
  }
  getCardSize() {
    const t = this.config?.rows?.length ?? 3;
    return Math.max(3, t);
  }
  normalizeTapAction(t) {
    const e = typeof t == "object" && t ? t : {}, i = ((e.action ?? "none") + "").toString().trim();
    return {
      action: i === "toggle_view" || i === "popup_week" || i === "navigate" || i === "url" || i === "more-info" ? i : "none",
      navigation_path: (e.navigation_path ?? "").toString(),
      url_path: (e.url_path ?? "").toString(),
      entity: (e.entity ?? "").toString(),
      target: (e.target ?? "").toString()
    };
  }
  normalizeConfig(t) {
    const e = Ue.getStubConfig(), i = Array.isArray(t.days) && t.days.length ? t.days.map((f) => (f ?? "").toString()) : ["Mo", "Di", "Mi", "Do", "Fr"], n = Ei(t.rows, i), s = Ei(t.rows_b, i), r = ((t.view_mode ?? "week") + "").toString().trim(), a = r === "rolling" ? "rolling" : "week", o = ((t.display_mode ?? "default") + "").toString().trim(), l = o === "compact" ? "compact" : "default", d = Number(t.days_ahead), g = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0, u = ((t.rolling_switch_mode ?? e.rolling_switch_mode ?? "midnight") + "").toString().trim(), h = u === "after_last_lesson" || u === "fixed_time" ? u : "midnight", p = ((t.rolling_switch_time ?? e.rolling_switch_time ?? "") + "").toString().trim(), m = ((t.week_mode ?? e.week_mode) + "").toString().trim(), A = m === "kw_parity" || m === "week_map" || m === "off" ? m : "off", x = (() => {
      const f = ((t.source_type ?? "") + "").toString().trim();
      if (f === "manual" || f === "entity" || f === "json" || f === "sensor" || f === "family") return f;
      const y = ((t.source_entity ?? e.source_entity) + "").toString().trim();
      if (y) {
        const $ = ((t.source_attribute ?? "") + "").toString().trim(), S = ((t.source_time_key ?? "") + "").toString().trim();
        return !(/_woche$/i.test(y) && ($ === "" || $ === "rows_table") && (S === "" || S === "time")) && ($ || S) ? "legacy" : "entity";
      }
      return "manual";
    })(), v = (t.source_entity ?? e.source_entity).toString().trim(), w = (t.source_entity_integration ?? "").toString().trim(), D = (t.source_entity_legacy ?? "").toString().trim(), F = x === "sensor" ? D || v : x === "entity" && w || v, P = (t.week_offset_entity ?? "").toString().trim() || sn(F);
    return {
      type: (t.type ?? e.type).toString(),
      title: (t.title ?? e.title).toString(),
      show_title: t.show_title ?? e.show_title,
      title_font_size: Number.isFinite(Number(t.title_font_size)) ? Math.max(0, Math.min(40, Number(t.title_font_size))) : e.title_font_size,
      title_font_family: (t.title_font_family ?? e.title_font_family ?? "").toString(),
      ...Nt(t),
      ...Ot(t),
      ...rn(t),
      show_header_date: t.show_header_date ?? e.show_header_date,
      show_time_column: t.show_time_column ?? e.show_time_column,
      show_week_navigation: t.show_week_navigation ?? e.show_week_navigation,
      trim_empty_rows: t.trim_empty_rows ?? e.trim_empty_rows,
      hidden_subjects: mt(t.hidden_subjects),
      subject_aliases: Ki(t.subject_aliases),
      show_subject_label: G(t.show_subject_label, !1),
      strike_cancelled_subject: G(t.strike_cancelled_subject, !1),
      subject_colors: Pi(t.subject_colors),
      dated_entries: Array.isArray(t.dated_entries) ? t.dated_entries : [],
      show_upcoming_notes: G(t.show_upcoming_notes, !1),
      dated_entries_entity: typeof t.dated_entries_entity == "string" ? t.dated_entries_entity.trim() : "",
      calendar_entity: typeof t.calendar_entity == "string" ? t.calendar_entity.trim() : "",
      holiday_calendar_entity: typeof t.holiday_calendar_entity == "string" ? t.holiday_calendar_entity.trim() : "",
      holiday_extra_titles: Ze(t.holiday_extra_titles),
      dated_entries_attribute: typeof t.dated_entries_attribute == "string" && t.dated_entries_attribute.trim() || "entries",
      merge_double_lessons: t.merge_double_lessons ?? e.merge_double_lessons,
      equal_column_widths: t.equal_column_widths ?? e.equal_column_widths,
      days: i,
      view_mode: a,
      display_mode: l,
      days_ahead: g,
      rolling_switch_mode: h,
      rolling_week_only: t.rolling_week_only === !0,
      weekend_switch: ["saturday", "sunday"].includes(t.weekend_switch) ? t.weekend_switch : "off",
      rolling_switch_time: p,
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
      source_entity: F,
      source_entity_integration: w || "",
      source_entity_legacy: D || "",
      source_attribute: x === "entity" ? "rows_table" : ((t.source_attribute ?? e.source_attribute ?? "plan") + "").toString(),
      source_time_key: x === "entity" ? "time" : ((t.source_time_key ?? e.source_time_key ?? "Stunde") + "").toString(),
      source_type: x,
      ...x === "family" || Array.isArray(t.family_members) ? { family_members: Ui(t.family_members) } : {},
      json_url: (t.json_url ?? "").toString(),
      week_offset_entity: P,
      week_offset_attribute: (t.week_offset_attribute ?? "").toString(),
      week_mode: A,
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
      rows: n,
      rows_b: s
    };
  }
  getTodayIndex(t, e) {
    const i = /* @__PURE__ */ new Date(), n = `${i.getFullYear()}${String(i.getMonth() + 1).padStart(2, "0")}${String(i.getDate()).padStart(2, "0")}`;
    if (Array.isArray(e) && e.length) {
      const l = e.map((d) => {
        if (d instanceof Date && !Number.isNaN(d.getTime()))
          return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
        const g = (d ?? "").toString().trim(), u = g.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return u ? `${u[1]}${u[2]}${u[3]}` : g;
      }).indexOf(n);
      return l >= 0 ? l : -1;
    }
    const s = i.getDay(), r = new Set(ds(s).map(Pt));
    if (!r.size) return -1;
    const a = (t ?? []).map((o) => Pt(o));
    for (let o = 0; o < a.length; o++) if (r.has(a[o])) return o;
    return -1;
  }
  toMinutes(t) {
    if (!t) return null;
    const [e, i] = t.split(":").map((n) => Number(n));
    return [e, i].some((n) => Number.isNaN(n)) ? null : e * 60 + i;
  }
  isNowBetween(t, e) {
    const i = this.toMinutes(t), n = this.toMinutes(e);
    if (i == null || n == null) return !1;
    const s = /* @__PURE__ */ new Date(), r = s.getHours() * 60 + s.getMinutes();
    return r >= i && r < n;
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
    const i = (t ?? "").toString().trim();
    if (!i || !this.hass?.states?.[i]) return null;
    const n = this.hass.states[i], s = (e ?? "").toString().trim(), r = s ? n.attributes?.[s] : n.state;
    return this.parseAnyJson(r);
  }
  buildRowsFromArray(t, e) {
    if (!Array.isArray(e)) return null;
    const i = t.days ?? [], n = (t.source_time_key ?? "time").toString().trim(), s = "Stunde", r = "time", a = e.map((o) => {
      if (o?.break === !0)
        return {
          break: !0,
          time: (o?.time ?? o?.[n] ?? o?.[s] ?? o?.[r] ?? "").toString(),
          label: (o.label ?? "Pause").toString()
        };
      const l = (o?.time ?? o?.[n] ?? o?.[s] ?? o?.[r] ?? "").toString(), d = ze(l), g = Array.isArray(o?.cells) ? Array.from({ length: i.length }, (v, w) => (o?.cells?.[w] ?? "").toString()) : Array.from({ length: i.length }, (v, w) => {
        const D = (i[w] ?? "").toString();
        return (o?.[D] ?? "").toString();
      }), u = Array.isArray(o?.cell_styles) ? Array.from({ length: i.length }, (v, w) => Zt(o?.cell_styles?.[w])) : [], h = Array.isArray(o?.cell_times) ? Array.from({ length: i.length }, (v, w) => en(o.cell_times[w])) : [], p = (o?.start ?? "").toString().trim() || d.start, m = (o?.end ?? "").toString().trim() || d.end, A = { time: l, start: p || void 0, end: m || void 0, cells: g };
      A.subject_changes = nn(o?.subject_changes);
      const x = Fn(o?.cell_details);
      return Object.keys(x).length && (A.cell_details = x), u.some((v) => !!v) && (A.cell_styles = u), h.some((v) => !!v) && (A.cell_times = h), A;
    });
    return a.length ? a : null;
  }
  getRowsFromEntity(t, e, i) {
    let n = this.readEntityJson(e, i);
    if (n == null && i && (i + "").toString().trim() && (i + "").toString().trim() !== "plan" && (n = this.readEntityJson(e, "plan")), n == null && (n = this.readEntityJson(e, "rows_ha")), n == null && (n = this.readEntityJson(e, "rows")), n == null && (n = this.readEntityJson(e, "rows_table")), n == null && (n = this.readEntityJson(e, "rows_json")), n && typeof n == "object" && !Array.isArray(n)) {
      const s = n.plan, r = n.rows;
      Array.isArray(s) ? n = s : Array.isArray(r) && (n = r);
    }
    return Array.isArray(n) ? this.buildRowsFromArray(t, n) : null;
  }
  async loadJsonRows(t, e) {
    const i = (e ?? "").toString().trim();
    if (!i) {
      this._jsonRows = null, this._jsonStatus = "idle", this._jsonError = "";
      return;
    }
    this._jsonStatus = "loading", this._jsonError = "";
    try {
      const n = await fetch(i, { cache: "no-store" });
      if (!n.ok) throw new Error(`HTTP ${n.status}`);
      const s = await n.json(), r = Array.isArray(s) ? s : Array.isArray(s?.rows) ? s.rows : null, a = r ? this.buildRowsFromArray(t, r) : null;
      this._jsonRows = a ?? [], this._jsonStatus = "ok";
    } catch (n) {
      this._jsonRows = [], this._jsonStatus = "error", this._jsonError = (n?.message ?? "JSON konnte nicht geladen werden").toString();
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
    const { isoWeek: i } = ji(e), n = i % 2 === 0, s = !!t.week_a_is_even_kw;
    return n === s ? "A" : "B";
  }
  weekFromMap(t) {
    const e = (t.week_map_entity ?? "").toString().trim();
    if (!e) return null;
    const i = (t.week_map_attribute ?? "").toString().trim(), n = this.readEntityJson(e, i);
    if (!n || typeof n != "object") return null;
    const { isoWeek: s, isoYear: r } = ji(this.getBaseDate(t)), a = String(s), o = String(r);
    if (n?.[o] && typeof n[o] == "object") {
      const d = Mi(n[o][a]);
      if (d) return d;
    }
    return Mi(n?.[a]) || null;
  }
  getActiveWeek(t) {
    return t.week_mode === "week_map" ? this.weekFromMap(t) ?? this.weekFromParity(t) : t.week_mode === "kw_parity" ? this.weekFromParity(t) : "A";
  }
  filterCellText(t, e) {
    return us((t ?? "").toString().trim(), e.hidden_subjects);
  }
  getDatedCell(t, e, i, n, s) {
    this.timetableEntity(t) && (e = this.getManualRowForDate(t, e, -1, n));
    const r = this.filterCellText(e?.cells?.[i], t);
    if (!s?.length || z(e)) return { text: r, notes: [] };
    const a = /* @__PURE__ */ new Map(), o = [];
    nt("", e, i, n, s).notes.forEach((l) => a.set(JSON.stringify(l), l));
    for (const l of r.split(/\r?\n\s*\r?\n/)) {
      const d = nt(l, e, i, n, s), g = this.filterCellText(d.text, t);
      g && (o.push(g), d.notes.forEach((u) => a.set(JSON.stringify(u), u)));
    }
    return { text: o.join(`

`), notes: [...a.values()] };
  }
  getTitleStyle(t) {
    const e = [], i = Number(t.title_font_size);
    Number.isFinite(i) && i > 0 && e.push(`font-size:${Math.max(10, Math.min(40, i))}px`);
    const n = (t.title_font_family ?? "").toString().trim();
    return n && e.push(`font-family:${n}`), e.join(";");
  }
  getDatedCellDetails(t, e, i, n, s) {
    const r = e?.cell_details?.[t.source_type === "family" ? i : t.days[i]] ?? [];
    return s?.length ? r.map((a) => {
      const o = nt(a.text, e, i, n, s).text, l = o.split(`
`)[0];
      return { ...a, text: o, subject: l, ...l !== a.subject ? { subject_label: "" } : {} };
    }) : r;
  }
  getTypographyStyle(t) {
    const e = Nt(t);
    return je.filter(({ key: i }) => e[i] != null).map(({ key: i, variable: n }) => `${n}:${e[i]}px`).join(";");
  }
  getAppearanceStyle(t) {
    const e = Ot(t);
    return Jt.filter(({ key: i }) => e[i] != null).map(({ key: i, variable: n }) => `${n}:${e[i]}`).join(";");
  }
  fmtYMD(t) {
    return `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}`;
  }
  findConfiguredDayIndexForDate(t, e) {
    const i = t.getDay() === 0 ? 7 : t.getDay();
    return (e ?? []).findIndex((n) => Rt(n) === i);
  }
  isConfiguredSchoolday(t, e) {
    return this.findConfiguredDayIndexForDate(t, e) >= 0;
  }
  nextConfiguredSchoolday(t, e) {
    const i = new Date(t);
    for (let n = 0; n < 14; n++)
      if (i.setDate(i.getDate() + 1), this.isConfiguredSchoolday(i, e)) return i;
    return i;
  }
  getLastLessonEnd(t = this.config, e = /* @__PURE__ */ new Date()) {
    if (t?.source_type === "family") {
      const { rows: n, columns: s } = this.familyTable(t, [e]);
      if (s.some((a) => !a.loaded)) return "";
      let r = "";
      for (const a of n)
        if (!(z(a) || !a.cells.some((o) => !Q(this.filterCellText(o, t))))) {
          if (!/^\d\d:\d\d$/.test(a.end)) return "";
          a.end > r && (r = a.end);
        }
      return r;
    }
    if (this.hasTimetableView(t)) {
      const n = this._timetable?.data, s = this.findConfiguredDayIndexForDate(e, t.days);
      if (s < 0 || !n?.loaded_days.includes(C(e))) return "";
      let r = "";
      for (const a of this.buildRowsFromArray(t, n.weeks[rt(e)] ?? []) ?? []) {
        if (z(a) || Q(this.filterCellText(a.cells?.[s], t))) continue;
        const o = a.cell_times?.[s]?.end || a.end;
        if (!/^\d{2}:\d{2}$/.test(o ?? "")) return "";
        o > r && (r = o);
      }
      return r;
    }
    const i = this._rowsCache ?? [];
    if (t?.hidden_subjects?.length) {
      const n = this.collectDatedEntries(t).entries, s = this.findConfiguredDayIndexForDate(e, t.days);
      if (s < 0) return "";
      let r = "";
      for (let a = 0; a < i.length; a++) {
        const o = this.getManualRowForDate(t, i[a], a, e);
        if (z(o) || Q(this.getDatedCell(t, o, s, e, n).text)) continue;
        const l = o?.cell_times?.[s]?.end || o?.end;
        if (!/^\d{1,2}:\d{2}$/.test(l ?? "")) return "";
        const [d, g] = l.split(":").map(Number);
        if (d > 23 || g > 59) return "";
        const u = `${String(d).padStart(2, "0")}:${String(g).padStart(2, "0")}`;
        u > r && (r = u);
      }
      return r;
    }
    for (let n = i.length - 1; n >= 0; n--) {
      const s = i[n];
      if (!z(s) && s?.end) return (s.end + "").toString().trim();
    }
    return "";
  }
  shouldAdvanceRollingDay(t, e) {
    if (!this.isConfiguredSchoolday(e, t.days ?? [])) return !0;
    const i = ((t.rolling_switch_mode ?? "midnight") + "").toString();
    if (i === "after_last_lesson") {
      const n = this.getLastLessonEnd(t, e);
      if (!n) return !1;
      const [s, r] = n.split(":").map(Number);
      return Number.isFinite(s) && Number.isFinite(r) ? e.getHours() > s || e.getHours() === s && e.getMinutes() >= r : !1;
    }
    if (i === "fixed_time") {
      const n = ((t.rolling_switch_time ?? "") + "").toString().trim(), [s, r] = n.split(":").map(Number);
      return Number.isFinite(s) && Number.isFinite(r) ? e.getHours() > s || e.getHours() === s && e.getMinutes() >= r : !1;
    }
    return !1;
  }
  getRollingVisibleSlots(t, e, i = /* @__PURE__ */ new Date()) {
    const n = t.days ?? [];
    if (!n.length) return [];
    const s = i;
    let r = new Date(s.getFullYear(), s.getMonth(), s.getDate(), 12, 0, 0, 0);
    this.isConfiguredSchoolday(r, n) ? this.shouldAdvanceRollingDay(t, s) && (r = this.nextConfiguredSchoolday(r, n)) : r = this.nextConfiguredSchoolday(r, n);
    const a = [], o = Math.max(0, Math.min(6, e));
    let l = new Date(r);
    const d = new Date(r);
    d.setDate(r.getDate() + (7 - (r.getDay() || 7))), d.setHours(23, 59, 59, 999);
    for (let g = 0; g <= o && !(t.rolling_week_only && l > d); g++) {
      const u = this.findConfiguredDayIndexForDate(l, n);
      u >= 0 && a.push({ orig: u, date: new Date(l) }), l = this.nextConfiguredSchoolday(l, n);
    }
    return a;
  }
  async handleCardAction(t, e) {
    if (!e || e.defaultPrevented || N(this) || (e.composedPath?.() ?? []).some((s) => s instanceof HTMLElement && (s.closest?.(".offsetInline") || s.closest?.(".btnMini")))) return;
    const n = this.normalizeTapAction(t.tap_action);
    if (!(!n || n.action === "none")) {
      if (n.action === "toggle_view") {
        const s = ((this._uiViewMode ?? t.view_mode ?? "week") + "").toString();
        this._uiViewMode = s === "rolling" ? "week" : "rolling", this.hasTimetableView(t) && this.recomputeRows(), this.requestUpdate();
        return;
      }
      if (n.action === "popup_week") {
        this._uiPopupOpen = !0, this.hasTimetableView(t) && this.recomputeRows(), this.requestUpdate();
        return;
      }
      if (n.action === "navigate") {
        const s = (n.navigation_path ?? "").toString().trim();
        if (!s) return;
        history.pushState(null, "", s), ft(window, "location-changed", { replace: !1 });
        return;
      }
      if (n.action === "url") {
        const s = (n.url_path ?? "").toString().trim();
        if (!s) return;
        window.open(s, n.target || "_blank");
        return;
      }
      if (n.action === "more-info") {
        const s = (n.entity ?? t.source_entity ?? t.source_entity_integration ?? "").toString().trim();
        if (!s) return;
        ft(this, "hass-more-info", { entityId: s });
      }
    }
  }
  closeWeekPopup(t) {
    t?.stopPropagation?.(), this._uiPopupOpen = !1, this.requestUpdate();
  }
  handlePreviewNote(t, e, i, n, s, r) {
    N(this) && (e.stopPropagation(), this.dispatchEvent(new CustomEvent("stundenplan-add-note", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: {
        config: this.config,
        date: C(s),
        period: pe(i?.cell_times?.[n]?.time || i?.time),
        note: r,
        sourceText: i?.cells?.[n] ?? ""
      }
    })));
  }
  updatePreviewTooltip(t, e) {
    if (t.source_type === "family" || !N(this)) return;
    const i = { config: this.config, text: t.source_type === "manual" ? "Fach bearbeiten" : "Termin oder Hinweis hinzufügen" };
    this.dispatchEvent(new CustomEvent("stundenplan-preview-tooltip", { bubbles: !0, composed: !0, detail: i })), e.currentTarget.title = i.text;
  }
  handlePreviewCell(t, e, i, n, s, r = 1) {
    if (t.source_type === "family" || !N(this)) return;
    e.stopPropagation();
    let a = e.currentTarget.parentElement;
    for (let p = 1; p < r && (a = a?.nextElementSibling, a && e.clientY >= a.getBoundingClientRect().top); p++)
      i++;
    const o = this.getManualRowForDate(t, this._rowsCache[i], i, s), l = pe(o?.cell_times?.[n]?.time || o?.time);
    if (n >= 0 && o && !z(o) && l && C(s)) {
      const p = new CustomEvent("stundenplan-add-note", {
        bubbles: !0,
        composed: !0,
        cancelable: !0,
        detail: { config: this.config, date: C(s), period: l }
      });
      if (!this.dispatchEvent(p)) return;
    }
    if (t.source_type !== "manual") return;
    let d = t.week_mode === "kw_parity" ? s instanceof Date ? this.weekFromParityAtDate(t, s) : this.getActiveWeek(t) : "A";
    d === "B" && !t.rows_b?.length && (d = "A");
    const g = d === "B" ? t.rows_b : t.rows, u = this.getManualRowForDate(t, this._rowsCache[i], i, s), h = g.indexOf(u);
    h < 0 || ft(this, "stundenplan-edit-cell", { config: this.config, rowIndex: h, dayIndex: n, week: d });
  }
  getBaseDate(t) {
    const e = (this.getWeekOffsetValue(t) ?? 0) || this.autoWeekend(t), i = /* @__PURE__ */ new Date();
    return i.setHours(12, 0, 0, 0), i.setDate(i.getDate() + e * 7), i;
  }
  mondayOfWeek(t) {
    const e = new Date(t), i = e.getDay() === 0 ? 7 : e.getDay();
    return e.setDate(e.getDate() - (i - 1)), e.setHours(12, 0, 0, 0), e;
  }
  fmtDDMMYYYY(t) {
    const e = String(t.getDate()).padStart(2, "0"), i = String(t.getMonth() + 1).padStart(2, "0"), n = String(t.getFullYear());
    return `${e}.${i}.${n}`;
  }
  // Prefer meta.days from source_entity for header dates (YYYYMMDD)
  getHeaderDaysFromEntity(t) {
    if (t.source_type === "family") return null;
    const e = ((t.source_type ?? "manual") === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : (t.source_type ?? "manual") === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const i = this.hass.states[e].attributes ?? {}, n = i?.meta_ha?.days ?? i?.meta?.days ?? i?.days ?? (typeof i?.meta_json == "string" ? this.parseAnyJson(i.meta_json)?.days : null) ?? null;
    if (!Array.isArray(n) || n.length < 3) return null;
    const s = [];
    for (const r of n) {
      const a = (r ?? "").toString().trim().match(/^(\d{4})(\d{2})(\d{2})$/);
      if (!a) continue;
      const o = Number(a[1]), l = Number(a[2]), d = Number(a[3]), g = new Date(o, l - 1, d, 12, 0, 0, 0);
      Number.isNaN(g.getTime()) || s.push(g);
    }
    return s.length ? s : null;
  }
  // Extract "aktualisiert" timestamps from Stundenplan24 integration (wplan HTML),
  // exposed via sensor attributes meta / meta_ha / meta_json.
  // Returns either one value per day (Mo..Fr) or null.
  getHeaderUpdatedFromEntity(t) {
    const e = ((t.source_type ?? "manual") + "").toString().trim();
    if (e !== "entity" && e !== "sensor") return null;
    const i = (e === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : e === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (!i || !this.hass?.states?.[i]) return null;
    const n = this.hass.states[i].attributes ?? {}, s = n?.meta_ha ?? n?.meta ?? (typeof n?.meta_json == "string" ? this.parseAnyJson(n.meta_json) : null) ?? null;
    if (!s) return null;
    const r = (t.days?.length ?? 0) || 5, a = s?.updated_days;
    if (Array.isArray(a) && a.length) {
      const l = (a[0] ?? "").toString().trim();
      return Array.from({ length: r }, (g, u) => (a[u] ?? l ?? "").toString().trim());
    }
    const o = (s?.updated_raw ?? s?.updated ?? "").toString().trim();
    return o ? Array.from({ length: r }, () => o) : null;
  }
  getRowsResolved(t) {
    if (t.source_type === "family") return [];
    if (this.hasTimetableView(t)) return this.timetableRows(t);
    const e = t.source_type ?? "manual", i = (e === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : e === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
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
      const d = i;
      return d ? this.getRowsFromEntity(t, d, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
    }
    const n = i;
    return n ? this.getRowsFromEntity(t, n, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
  }
  getManualRowForDate(t, e, i, n) {
    if (n instanceof Date && this.hasTimetableView(t)) {
      const l = this._timetable?.data;
      return (l?.loaded_days?.includes(C(n)) ? this.buildRowsFromArray(t, l.weeks[rt(n)] ?? []) ?? [] : []).find((g) => jt(g) === jt(e)) ?? { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if (n instanceof Date && this.timetableEntity(t)) {
      const l = this.getHeaderDaysFromEntity(t);
      if (l && !l.some((d) => C(d) === C(n)))
        return { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if ((t.source_type ?? "manual") !== "manual" || t.week_mode !== "kw_parity" || !(n instanceof Date)) return e;
    const s = this.weekFromParityAtDate(t, n), r = s === "B" && Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [], a = (e?.time ?? "").toString();
    return r.find((l) => z(l) === z(e) && (l?.time ?? "").toString() === a) ?? r[i] ?? e;
  }
  emptyTimetableMessage(t) {
    const e = this.getHolidayDates(t).filter(Boolean), i = this.viewWarning(t, e);
    return i || (e.length ? (this._uiViewMode ?? t.view_mode) === "rolling" ? "Kein Unterricht im angezeigten Zeitraum." : "Kein Unterricht in dieser Woche." : "Keine Unterrichtseinträge für diese Ansicht verfügbar.");
  }
  recomputeRows() {
    if (!this.config) {
      this._rowsCache = [], this._noData = !1, this._noDataMsg = "";
      return;
    }
    const t = this.config, e = t.source_type ?? "manual", i = this.getRowsResolved(t);
    if (this._rowsCache = i, e === "manual" || e === "family") {
      this._noData = !1, this._noDataMsg = "";
      return;
    }
    const n = this.hasTimetableView(t) ? this.emptyTimetableMessage(t) : "Keine Daten für diesen Zeitraum (Ferien/Feiertag).";
    !i || i.length === 0 ? (this._noData = !0, e === "json" && this._jsonStatus === "error" ? this._noDataMsg = `JSON: ${this._jsonError || n}` : e === "json" && this._jsonStatus === "loading" ? this._noDataMsg = "JSON wird geladen…" : this._noDataMsg = n) : (this._noData = !1, this._noDataMsg = "");
  }
  // Parse to Fach (bold) + Raum + Lehrer + Info/Notes
  parseCellTriplet(t) {
    const e = (t ?? "").toString().replace(/\r/g, "").trim();
    if (!e) return null;
    const i = e.split(`
`).map((h) => h.trim()).filter((h) => h.length > 0);
    if (!i.length) return null;
    const n = i.join(" ").trim();
    if (/^(—|\-|–|---|\s)+$/.test(n)) return null;
    const s = i[0];
    if (/^(—|\-|–|---)$/.test(s)) return null;
    const r = (h) => {
      const p = (h ?? "").toString().trim();
      return /^[🟠🔴🟡🟢⚪️🟣🟤]/.test(p) || /\bfällt\s+aus\b/i.test(p) || /\bverlegt\b/i.test(p) || /\bentfällt\b/i.test(p) || /\bvertretung\b/i.test(p) || /\bstatt\b/i.test(p) || /\bgehalten\b/i.test(p) || /\bAufgaben\b/i.test(p) || /^für\b/i.test(p);
    }, a = (h) => {
      const p = (h ?? "").toString().trim();
      return /^\d{1,4}$/.test(p) || /^[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}$/i.test(p) || /^[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}$/i.test(p) || /^\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12}$/i.test(p);
    }, o = i.slice(1);
    let l = -1;
    for (let h = 0; h < o.length; h++)
      if (!r(o[h]) && a(o[h])) {
        l = h;
        break;
      }
    if (l < 0) {
      for (let h = o.length - 1; h >= 0; h--)
        if (a(o[h])) {
          l = h;
          break;
        }
    }
    if (l < 0) return null;
    const d = o[l];
    let g;
    for (let h = l + 1; h < o.length; h++) {
      const p = o[h];
      if (!r(p) && !a(p)) {
        g = p;
        break;
      }
    }
    if (!g) {
      const h = o.filter((p) => !r(p) && !a(p));
      g = h.length ? h[h.length - 1] : void 0;
    }
    const u = i.slice(1).filter((h) => r(h));
    return { fach: s, raum: d, lehrer: g, notes: u.length ? u : void 0 };
  }
  renderCell(t, e, i = !1, n = "", s = [], r = [], a = {}) {
    const o = (t ?? "").toString(), l = this.filterCellText(o, e);
    if (Q(l)) return c``;
    const d = (() => {
      let f = l.replace(/\r/g, "").split(`
`).map(($) => ($ ?? "").toString().trim());
      for (; f.length && /^(—|–|-)$/.test(f[0]); ) f.shift();
      const y = [];
      for (const $ of f) {
        const S = $.length === 0;
        if (!/^(—|–|-)$/.test($)) {
          if (S) {
            if (y.length === 0 || y[y.length - 1] === "") continue;
            y.push("");
            continue;
          }
          y.push($);
        }
      }
      for (; y.length && y[y.length - 1] === ""; ) y.pop();
      return y.join(`
`);
    })();
    if (Q(d)) return c``;
    const g = d.split(/\n\s*\n/).map((f) => f.trim()).filter(Boolean), u = (f) => {
      if (f.startsWith("🔴")) return "note noteRed";
      if (f.startsWith("🟠")) return "note noteOrange";
      if (f.startsWith("🟡")) return "note noteYellow";
      const y = f;
      return /\bfällt\s+aus\b/i.test(y) || /\bverlegt\b/i.test(y) || /\bstatt\b/i.test(y) || /\bgehalten\b/i.test(y) || /\bentfällt\b/i.test(y) ? "note noteRed" : "note";
    }, h = (f) => (f ?? "").toString().replace(/^\p{Extended_Pictographic}+\s*/u, "").replace(/^[�]+\s*/, "").trim(), p = (f, y = "") => {
      const $ = Bn(f, e.subject_aliases, y), S = e.strike_cancelled_subject ? an($) : null;
      return S ? c`${S[1]}<s class="cancelledSubject">${S[2]}</s>` : $;
    }, m = (f, y = null) => {
      const $ = (f ?? "").toString().trim();
      if (!$) return c``;
      const S = y ?? Mt($, r);
      if (S) return c`<div class="cellWrap">
        <div class="fach">${p(S.subject, e.show_subject_label ? S.subject_label : "")}</div>
        ${S.teachers.map((E) => c`<div class="lehrer">${E}</div>`)}
        ${S.rooms.map((E) => c`<div class="raum">${E}</div>`)}
        ${S.notes.length ? c`<div class="notes">${S.notes.map((E) => c`<div class=${u(E)}><span class="txt">${h(E) || E}</span></div>`)}</div>` : c``}
      </div>`;
      const M = this.parseCellTriplet($);
      if (M?.fach && M?.raum && M?.lehrer)
        return M.notes = $.split(`
`).slice(1).map((E) => E.trim()).filter((E) => E && E !== M.raum && E !== M.lehrer), c`
          <div class="cellWrap">
            <div class="fach">${p(M.fach)}</div>
            <div class="lehrer">${M.lehrer}</div>
            <div class="raum">${M.raum}</div>

            ${M.notes?.length ? c`
                  <div class="notes">
                    ${M.notes.map((E) => {
          const Y = u(E), X = h(E) || E;
          return c`<div class=${Y}><span class="txt">${X}</span></div>`;
        })}
                  </div>
                ` : c``}
          </div>
        `;
      const se = $.split(`
`).map((E) => E.trim()).filter(Boolean), re = (se[0] ?? "").trim(), K = se.slice(1);
      return re && K.length ? c`
          <div class="cellWrap">
            <div class="fach">${p(re)}</div>
            <div class="notes">
              ${K.map((E) => {
        const Y = u(E), X = h(E) || E;
        return c`<div class=${Y}><span class="txt">${X}</span></div>`;
      })}
            </div>
          </div>
        ` : c`<span class="cellText">${p($)}</span>`;
    }, A = (f) => {
      const y = s.filter((S) => xe(S.current) === xe(f));
      if (y.length !== 1) return m(f);
      const $ = Mt(f, r)?.original;
      return c`<div class="subjectChange" role="group" aria-label="Fachwechsel">
        <div class="subjectChangeOriginal"><div class="subjectChangeLabel">Bisher</div>${m(y[0].original, $?.text === y[0].original ? $ : null)}</div>
        <div><div class="subjectChangeLabel">Jetzt</div>${m(f)}</div>
      </div>`;
    }, x = (f) => {
      const y = Object.keys(a).length ? a[on(f, s)] : "", $ = A(f);
      return y ? c`<div style=${`color:${y};`}>${$}</div>` : $;
    }, v = (f) => {
      const y = i ? "" : gi(f, e.subject_colors);
      return y ? c`<div class="subjectColorBlock" style=${y + (n ? `color:${n};` : "")}>${x(f)}</div>` : x(f);
    };
    if (g.length > 1) {
      const f = c`<div class="cellMulti">${g.map(v)}</div>`;
      if (e.source_type !== "family" || e.display_mode !== "compact" || g.length < 3) return f;
      const y = g.filter((S) => /^Entfällt:/iu.test(S) || /^---\s/.test(S) && /fällt aus/iu.test(S)).length, $ = g.length;
      return c`<details class="familyCourses" @click=${(S) => S.stopPropagation()}>
        <summary>${$} ${y === $ ? "Ausfälle" : "Einträge"}${y && y < $ ? c`<small>${y} ${y === 1 ? "Ausfall" : "Ausfälle"}</small>` : b}</summary>
        ${f}
      </details>`;
    }
    if (Mt(d, r) || s.some((f) => xe(f.current) === xe(d)))
      return x(d);
    const w = (d ?? "").split(`
`).map((f) => f.trim()).filter(Boolean), D = /^(?:\d{1,4}|[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}|[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}|\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12})$/i, F = /^[A-Za-zÄÖÜäöüß]{2,12}$/i, P = (f) => {
      const y = (f ?? "").trim();
      if (!y || D.test(y)) return !1;
      const $ = y.toLowerCase();
      return $.startsWith("statt ") || $.includes("fällt aus") || $.includes("verlegt") || $.includes("gehalten") || /^[🔴🟠🟡🟢🟣🟤🟦🟥🟧🟨🟩🟪🟫]/.test(y) ? !1 : /[a-z0-9äöü]/i.test(y);
    };
    if (w.length >= 6 && w.length % 3 === 0) {
      const f = [];
      for (let y = 0; y < w.length; y += 3) {
        const $ = w[y] ?? "", S = w[y + 1] ?? "", M = w[y + 2] ?? "";
        if (!P($) || !D.test(S) || !F.test(M)) {
          f.length = 0;
          break;
        }
        f.push([$, S, M].join(`
`));
      }
      if (f.length >= 2)
        return c`<div class="cellMulti">${f.map((y) => x(y))}</div>`;
    }
    return x(d);
  }
  renderCardLayout(t, e = null, i = !1) {
    const n = t.source_type === "family", s = this.getHeaderDaysFromEntity(t), r = this.getTodayIndex(t.days ?? [], s), a = ((e ?? this._uiViewMode ?? t.view_mode ?? "week") + "").toString(), o = Number(t.days_ahead), l = Number.isFinite(o) ? Math.max(0, Math.min(6, Math.floor(o))) : 0, d = "1px solid var(--stundenplan-divider-color, var(--divider-color))", g = Ti(t.highlight_today_color ?? "", 0.12), u = Ti(t.highlight_current_color ?? "", 0.18), h = (t.highlight_current_text_color ?? "").toString().trim(), p = (t.highlight_current_time_text_color ?? "").toString().trim(), m = !n && t.week_mode !== "off", A = m ? this.getActiveWeek(t) : null, x = this.getWeekOffsetValue(t), v = (t.source_type ?? "manual").toString(), w = t.show_time_column !== !1, D = !i && (n || (t.week_offset_entity ?? "").trim().length > 0), F = D && (n || v === "entity" || v === "sensor" && (t.week_mode ?? "off") !== "off"), P = F && t.show_week_navigation !== !1, f = s && s.length >= (t.days?.length ?? 0) ? s : null, y = n ? null : this.getHeaderUpdatedFromEntity(t), $ = this.getBaseDate(t), S = this.mondayOfWeek($), M = this.normalizeTapAction(t.tap_action), se = i ? "default" : t.display_mode ?? "default", re = `${se === "compact" ? "compact" : ""}${!i && M.action !== "none" ? " tappable" : ""}${i ? " popupCard" : ""}${t.header_table_gap != null ? " customHeaderGap" : ""}`, K = t.show_title !== !1 && (t.title ?? "").toString().trim().length > 0, E = this.getTitleStyle(t), Y = K || m || P, X = a === "rolling" && (i || !F || (x ?? 0) === 0), H = X ? this.getRollingVisibleSlots(t, l) : [], J = H.length ? H.map((_) => _.orig) : Array.from({ length: t.days?.length ?? 0 }, (_, k) => k), Ye = J.map((_) => t.days[_]), Xe = H.length ? H.map((_) => _.date) : null, ee = n ? { entries: [], warnings: [] } : this.collectDatedEntries(t), q = this.getColumnDates(t, Xe), I = n ? this.familyTable(t, q) : null, $t = I?.rows ?? this._rowsCache, Be = n ? t.family_members.length : 1, be = I ? I.columns.map((_, k) => k) : J, _e = I ? I.columns.map((_) => _.date) : q, V = (_) => _e[_] ?? null, cn = t.holiday_calendar_entity ? this._holidays?.entries ?? [] : [], xt = q.map((_) => An(cn, _)), qt = [...new Set(xt.flat())], et = H.length ? 0 : Math.max(0, J.indexOf(r)), Ae = I ? et * Be : J[et] ?? 0, tt = q?.[et] ?? null, Qt = tt instanceof Date ? this.fmtYMD(tt) === this.fmtYMD(/* @__PURE__ */ new Date()) : Ae === r, De = t.trim_empty_rows || t.hidden_subjects?.length ? hs($t, be, (_, k, T, O) => {
      const L = this.getManualRowForDate(t, _, k, _e?.[O]), W = this.getDatedCell(t, L ?? _, T, V(O), ee.entries);
      return W.text + W.notes.map((ae) => ae.text).join(" ");
    }) : $t, Gt = /* @__PURE__ */ new Set(), Yt = n || !t.show_upcoming_notes ? [] : (this._noData || De.forEach((_, k) => {
      z(_) || J.forEach((T, O) => {
        const L = this.getManualRowForDate(t, _, k, V(O)) ?? _;
        Gt.add(`${C(V(O))}/${pe(L.cell_times?.[T]?.time || L.time)}`);
      });
    }), wn(ee.entries, Gt)), Xt = (() => {
      const _ = /* @__PURE__ */ new Map();
      return !f || !y || f.forEach((k, T) => {
        const O = y[T];
        k instanceof Date && O && _.set(this.fmtYMD(k), O);
      }), _;
    })();
    return c`
      <ha-card class=${re} style=${[this.getTypographyStyle(t), this.getAppearanceStyle(t)].filter(Boolean).join(";")} @click=${i ? (_) => this.closeWeekPopup(_) : (_) => this.handleCardAction(t, _)}>
        ${Y ? c`<div class="headerRow">
          ${K ? c`<div class="title" style=${E}>${t.title ?? ""}</div>` : c`<div class="titleSpacer"></div>`}

          <div class="headRight">
            ${m ? c`<div class="weekBadgeInline">Woche <b>${A}</b></div>` : c``}

            ${P ? c`
                  <div class="offsetInline">
                    <button class="btnMini" ?disabled=${n && x <= -1} @click=${(_) => {
      _.stopPropagation(), x != null && this.setWeekOffset(t, x - 1);
    }}>&lt;</button>
                    <div class="offsetVal">${x ?? "?"}</div>
                    <button class="btnMini" ?disabled=${n && x >= 1} @click=${(_) => {
      _.stopPropagation(), x != null && this.setWeekOffset(t, x + 1);
    }}>&gt;</button>
                  </div>
                ` : c``}
          </div>
        </div>` : c``}

        <div class="card">
          ${qt.length ? c`<div class="holidayBanner" role="note" aria-label="Ferien im angezeigten Zeitraum">
            ${qt.map((_) => c`<div><strong>${_.title}</strong><span>${Dn(_)}</span></div>`)}
          </div>` : b}
          <table class=${n ? "familyTable" : t.equal_column_widths ? "equalColumns" : ""} style=${n ? `--family-width:${be.length * 74 + (w ? 96 : 0)}px` : b}>
            <thead>
              <tr>
                ${w ? c`<th class="time" rowspan=${n ? 2 : 1}>Stunde</th>` : c``}
                ${Ye.map((_, k) => {
      const T = J[k], O = t.highlight_today && q[k] && this.fmtYMD(q[k]) === this.fmtYMD(/* @__PURE__ */ new Date()) ? "today" : "";
      let L = "";
      if (q?.[k] instanceof Date)
        L = this.fmtDDMMYYYY(q[k]);
      else if (f)
        L = this.fmtDDMMYYYY(f[T]);
      else {
        const W = Rt(_);
        if (W) {
          const ae = new Date(S);
          ae.setDate(S.getDate() + (W - 1)), L = this.fmtDDMMYYYY(ae);
        }
      }
      return c`
                    <th colspan=${Be} scope=${n ? "colgroup" : "col"} class=${O} style=${`--sp-hl:${g};`}>
                      <div>${_}</div>
                      ${t.show_header_date !== !1 ? c`<div class="thDate">${L}</div>` : c``}
                      ${xt[k]?.length ? c`<div class="holidayDay" title=${xt[k].map((W) => W.title).join(", ")}>Ferien</div>` : b}
                      ${Xe?.[k] ? Xt.get(this.fmtYMD(Xe[k])) ? c`<div class="thUpdated">(aktualisiert: ${Xt.get(this.fmtYMD(Xe[k]))})</div>` : c`` : y?.[T] ? c`<div class="thUpdated">(aktualisiert: ${y[T]})</div>` : c``}
                    </th>
                  `;
    })}
              </tr>
              ${I ? c`<tr class="childNames">
                ${I.columns.map((_, k) => c`<th scope="col" ?data-day-start=${k > 0 && k % Be === 0}
                  class=${t.highlight_today && C(_.date) === C(/* @__PURE__ */ new Date()) ? "today" : ""} style=${`--sp-hl:${g};`}>
                  ${_.label}${_.loaded ? b : c`<small>Kein Plan</small>`}
                </th>`)}
              </tr>` : b}
            </thead>

            <tbody>
              ${I && !De.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>${I.columns.every((_) => _.loaded) ? "Kein sichtbarer Unterricht im angezeigten Zeitraum." : "Kein gemeinsamer Plan verfügbar."}</td></tr>` : this._noData ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>${this._noDataMsg}</td></tr>` : t.hidden_subjects?.length && $t.length && !De.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>Keine Einträge nach Filterung.</td></tr>` : De.map((_, k) => {
      if (z(_)) {
        const j = ze(_.time), R = !!j.start && !!j.end && this.isNowBetween(j.start, j.end), U = !!t.highlight_breaks && R;
        let Pe = `--sp-hl:${u};`, Ce = "";
        return U && (Pe += "box-shadow: inset 0 0 0 9999px var(--sp-hl);", Ce += `--sp-hl:${u}; box-shadow: inset 0 0 0 9999px var(--sp-hl);`), U && t.highlight_current_time_text && p && (Pe += `color:${p};`), c`
                    <tr class="break">
                      ${w ? c`<td class="time" style=${Pe}>${Object.values(fi(_.time)).filter(Boolean).join(" ")}</td>` : c``}
                      <td colspan=${be.length} style=${Ce} @click=${(it) => this.handlePreviewCell(t, it, k, -1, tt)}>${_.label ?? ""}</td>
                    </tr>
                  `;
      }
      const T = _, O = T.cells ?? [], L = T.cell_styles ?? [], W = this.getManualRowForDate(t, T, k, tt), ae = (W?.cell_times ?? T.cell_times)?.[Ae] ?? null, ei = ae?.time || W?.time || T.time, kt = ae?.start || W?.start || T.start, St = ae?.end || W?.end || T.end, At = Qt && !!kt && !!St && this.isNowBetween(kt, St), dn = r >= 0 ? O[r] ?? "" : "", un = ee.entries.length ? this.getDatedCell(t, W ?? T, Ae, V(et), ee.entries).text : r >= 0 ? this.filterCellText(dn, t) : "", hn = n ? O.slice(Ae, Ae + Be).every((j) => Q(this.filterCellText(j, t))) : r >= 0 ? Q(un) : !1, Dt = !(t.free_only_column_highlight && hn);
      ze(ei);
      const ti = fi(ei, kt, St), ii = ti.range;
      let Ct = `--sp-hl:${u};`;
      return Dt && t.highlight_current && At && (Ct += "box-shadow: inset 0 0 0 9999px var(--sp-hl);"), Dt && At && t.highlight_current_time_text && p && (Ct += `color:${p};`), c`
                  <tr>
                    ${w ? c`<td class="time" style=${Ct}>
                      <div class="timeWrap">
                        <div class="timeSt">${ti.label}</div>
                        ${ii ? c`<div class="timeHm">${ii}</div>` : c``}
                      </div>
                    </td>` : c``}

                    ${be.map((j, R) => {
        const U = this.getManualRowForDate(t, T, k, _e?.[R]);
        U?.cells;
        const Pe = U?.cell_styles ?? L, Ce = _e[R] && this.fmtYMD(_e[R]) === this.fmtYMD(/* @__PURE__ */ new Date()), it = this.getDatedCell(t, U ?? T, j, V(R), ee.entries), Oe = it.text, ni = Pe[j] ?? null, pn = t.highlight_today && Ce ? "today" : "", Ne = t.merge_double_lessons ? gs(De, k, (B, Z) => {
          const oe = this.getManualRowForDate(t, B, Z, _e?.[R]), We = this.getDatedCell(t, oe ?? B, j, V(R), ee.entries);
          return {
            text: We.text,
            notes: We.notes,
            style: (oe?.cell_styles ?? B?.cell_styles ?? [])[j] ?? null,
            subjectChanges: (oe ?? B)?.subject_changes?.[n ? j : t.days[j]] ?? [],
            cellDetails: this.getDatedCellDetails(t, oe ?? B, j, V(R), ee.entries)
          };
        }) : { covered: !1, span: 1 };
        if (Ne.covered) return b;
        const si = (U ?? T)?.subject_changes?.[n ? j : t.days[j]] ?? [], ri = ms(Oe, si, ni, t), gn = /\n\s*\n/.test(Oe) ? "" : gi(Oe, t.subject_colors);
        let ai = `--sp-hl:${g};` + gn + cs(ri.style, d);
        const mn = !Q(Oe), fn = (() => {
          if (!Ce || !Qt || !n && j !== Ae || Ne.span <= 1) return !1;
          const B = (U?.cell_times ?? T.cell_times)?.[j] ?? null, Z = k + Ne.span - 1, oe = De[Z], We = this.getManualRowForDate(t, oe, Z, _e?.[R]), bn = (We?.cell_times ?? oe?.cell_times)?.[j] ?? null, oi = B?.start || U?.start || T.start, li = bn?.end || We?.end || oe?.end;
          return !!oi && !!li && this.isNowBetween(oi, li);
        })(), Et = Dt && mn && (Ce && (At || fn)) && t.highlight_current_text && h && (n || r >= 0 && j === r) ? h : "";
        return Et && (ai += `color:${Et};`), c`<td ?data-day-start=${n && R > 0 && R % Be === 0} class=${pn} style=${ai} rowspan=${Ne.span} @mouseenter=${(B) => this.updatePreviewTooltip(t, B)} @click=${(B) => this.handlePreviewCell(t, B, k, j, V(R), Ne.span)}>${this.renderCell(Oe, t, !!ni, Et, si, this.getDatedCellDetails(t, U ?? T, j, V(R), ee.entries), ri.colors)}${it.notes.map((B) => c`<div class="datedNote" style=${zi(B)}
          title=${N(this) ? "Hinweis bearbeiten" : b}
          role=${N(this) ? "button" : b} tabindex=${N(this) ? "0" : b}
          @click=${(Z) => this.handlePreviewNote(t, Z, U ?? T, j, V(R), B)}
          @keydown=${(Z) => {
          N(this) && (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), this.handlePreviewNote(t, Z, U ?? T, j, V(R), B));
        }}>${B.text}</div>`)}</td>`;
      })}
                  </tr>
                `;
    })}
            </tbody>
          </table>
          ${Yt.length ? c`<div class="upcomingNotes"><strong>Anstehende Termine</strong>
            ${Yt.map((_) => c`<div class="datedNote" style=${zi(_)}
              title=${N(this) ? "Hinweis bearbeiten" : b}
              role=${N(this) ? "button" : b} tabindex=${N(this) ? "0" : b}
              @click=${(k) => this.handlePreviewNote(t, k, { time: _.periods[0] }, 0, /* @__PURE__ */ new Date(`${_.date}T12:00:00`), _)}
              @keydown=${(k) => {
      N(this) && (k.key === "Enter" || k.key === " ") && (k.preventDefault(), this.handlePreviewNote(t, k, { time: _.periods[0] }, 0, /* @__PURE__ */ new Date(`${_.date}T12:00:00`), _));
    }}><strong>${_.text}</strong><br>${Fi(_).detail}</div>`)}
          </div>` : b}
          ${I?.warnings.map((_) => c`<div class="datedWarning" role="status">${_}</div>`)}
          ${ee.warnings.map((_) => c`<div class="datedWarning" role="status">${_}</div>`)}
          ${this.viewWarning(t, q) ? c`<div class="datedWarning" role="status">${this.viewWarning(t, q)}</div>` : b}
          ${t.holiday_calendar_entity ? (this._holidays?.displayWarnings(!0) ?? []).map((_) => c`<div class="datedWarning" role="status">${_}</div>`) : b}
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
}, Ue.styles = Vi`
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
    tbody tr:not(.break):not(.nodata) {
      height: var(--stundenplan-row-height, auto);
    }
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
`, Ue);
ot = /* @__PURE__ */ new WeakMap();
lt = /* @__PURE__ */ new WeakMap();
ct = /* @__PURE__ */ new WeakMap();
dt = /* @__PURE__ */ new WeakMap();
ut = /* @__PURE__ */ new WeakMap();
ht = /* @__PURE__ */ new WeakMap();
pt = /* @__PURE__ */ new WeakMap();
gt = /* @__PURE__ */ new WeakMap();
ie([
  Qi({ attribute: !1 })
], ne.prototype, "hass", 1);
ie([
  fe()
], ne.prototype, "config", 1);
ie([
  fe()
], ne.prototype, "_rowsCache", 1);
ie([
  fe()
], ne.prototype, "_noData", 1);
ie([
  fe()
], ne.prototype, "_noDataMsg", 1);
ie([
  fe()
], ne.prototype, "_jsonRows", 1);
ie([
  fe()
], ne.prototype, "_jsonStatus", 1);
ie([
  fe()
], ne.prototype, "_jsonError", 1);
let Te = ne;
function N(t) {
  for (let e = t; e; e = e.parentNode ?? e.host)
    if (e.localName === "hui-dialog-edit-card") return e;
  return null;
}
function ft(t, e, i) {
  t.dispatchEvent(
    new CustomEvent(e, {
      detail: i,
      bubbles: !0,
      composed: !0
    })
  );
}
function G(t, e = !1) {
  if (typeof t == "boolean") return t;
  if (t == null) return e;
  const i = String(t).trim().toLowerCase();
  return ["1", "true", "yes", "on"].includes(i) ? !0 : ["0", "false", "no", "off"].includes(i) ? !1 : e;
}
function fs(t) {
  return (t ?? "").split(",").map((e) => e.trim()).filter((e) => e.length > 0);
}
function bs(t) {
  return (t ?? []).map((e) => (e ?? "").toString().trim()).filter(Boolean).join(", ");
}
const Wt = class extends Me {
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
    }, this._datedToday = C(/* @__PURE__ */ new Date());
  }
  connectedCallback() {
    super.connectedCallback(), this._previewDialog = N(this), this._previewDialog?.addEventListener("stundenplan-edit-cell", this._onPreviewCell), this._previewDialog?.addEventListener("stundenplan-add-note", this._onPreviewNote), this._previewDialog?.addEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip), this.ensureUiLoaded(), this.ensureEntitySubscription(), this.refreshDatedDay(), this._datedDayTimer = window.setInterval(() => this.refreshDatedDay(), 6e4);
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
    const e = C(/* @__PURE__ */ new Date());
    e !== this._datedToday && (this._datedToday = e, this.requestUpdate());
  }
  async openPreviewNote(e) {
    const { config: i, date: n, period: s, note: r, sourceText: a } = e.detail ?? {};
    if (!(!this._config || JSON.stringify(i) !== JSON.stringify(this._config) || !me(n) || !s) && !(!r && this._config.source_type === "manual" && !this._open.dates)) {
      if (e.preventDefault(), e.stopPropagation(), this._open = { ...this._open, dates: !0 }, this._datedReadOnly = !1, r) {
        const o = /* @__PURE__ */ new Date(`${n}T12:00:00`), l = (this._config.dated_entries ?? []).findIndex((h) => {
          const p = Bt({ dated_entries: [h] }).entries;
          return nt(a, { time: s }, 0, o, p).notes.some((m) => m.text === r.text && (m.color || "") === (r.color || "") && (m.background || "") === (r.background || ""));
        });
        if (l < 0) {
          this._datedReadOnly = !0, this.requestUpdate();
          return;
        }
        this._datedOpen = l, this.requestUpdate(), await this.updateComplete;
        const d = this.shadowRoot.querySelector(`[data-entry-index="${l}"]`), g = d?.closest(".pastDatedEntries");
        g && (g.open = !0);
        const u = d?.querySelector("input[data-note-text]");
        u?.scrollIntoView({ block: "nearest" }), u?.focus({ preventScroll: !0 });
        return;
      }
      await this.addDatedNote(n, s);
    }
  }
  async addDatedNote(e, i) {
    this._datedDraftEntry ?? (this._datedDraftEntry = { action: "note", match: "period", text: "", dates: [], periods: [] }), this._datedOpen = -1, this.updateDatedEntry(-1, { ...e ? { dates: [e] } : {}, ...i ? { periods: [i] } : {} }), await this.updateComplete;
    const n = this.shadowRoot.querySelector(`[data-entry-index="${this._datedOpen}"] input[data-note-text]`);
    n?.scrollIntoView({ block: "nearest" }), n?.focus({ preventScroll: !0 });
  }
  async openPreviewCell(e) {
    const { config: i, rowIndex: n, dayIndex: s, week: r } = e.detail ?? {};
    if (!this._config || this._config.source_type !== "manual" || JSON.stringify(i) !== JSON.stringify(this._config)) return;
    const o = (r === "B" ? this._config.rows_b : this._config.rows)?.[n];
    if (!o || !Number.isInteger(n) || !z(o) && (!Number.isInteger(s) || s < 0 || s >= this._config.days.length) || (e.stopPropagation(), this._manualWeek = r === "B" ? "B" : "A", this._open = { ...this._open, manual: !0 }, this._rowOpen = { [n]: !0 }, this.requestUpdate(), await this.updateComplete, !this.isConnected)) return;
    const l = this.shadowRoot.querySelectorAll(".rowPanel")[n], d = z(o) ? l?.querySelector('ha-input[label="Pausentext"]') : l?.querySelectorAll(".lessonArea")[s];
    d?.scrollIntoView({ block: "nearest", inline: "nearest" }), d?.focus({ preventScroll: !0 });
  }
  async ensureEntitySubscription() {
    if (this._didSubEntities) return;
    const e = this.hass;
    if (!(!e || !e.connection))
      try {
        const i = e.connection.subscribeEntities;
        typeof i == "function" && (this._didSubEntities = !0, this._unsubEntities = await i(() => {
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
    const i = ((e?.type ?? "") + "").toString();
    if (i !== "custom:stundenplan-card" && i !== "stundenplan-card")
      throw new Error(`Unsupported editor type: ${i}`);
    this._config = this.normalizeConfig(this.clone(e));
  }
  normalizeConfig(e) {
    return new Te().normalizeConfig(e);
  }
  clone(e) {
    try {
      return structuredClone(e);
    } catch {
      return JSON.parse(JSON.stringify(e));
    }
  }
  emit(e) {
    this._config = e, ft(this, "config-changed", { config: e });
  }
  setValue(e, i) {
    this._config && this.emit({ ...this._config, [e]: i });
  }
  toggleOpen(e) {
    this._open = { ...this._open, [e]: !this._open[e] };
  }
  findBestRowsAttribute(e) {
    const i = this.hass?.states?.[e]?.attributes ?? {};
    return i.rows_ha != null ? { attr: "rows_ha", timeKey: "time" } : i.rows != null ? { attr: "rows", timeKey: "time" } : i.rows_table != null ? { attr: "rows_table", timeKey: "time" } : i.rows_json != null ? { attr: "rows_json", timeKey: "time" } : { attr: "rows_ha", timeKey: "time" };
  }
  setSourceType(e) {
    if (!this._config) return;
    const i = e === "entity" || e === "json" || e === "manual" || e === "sensor" || e === "family" ? e : "manual", n = { ...this._config, source_type: i };
    if (i === "family" && !n.family_members) {
      const s = this._config.source_type === "entity" ? n.source_entity_integration || n.source_entity : "";
      n.family_members = Ui([{ entity: s }]);
    }
    i === "json" && n.json_url == null && (n.json_url = ""), i === "entity" && (n.source_entity == null && (n.source_entity = ""), n.source_attribute = "rows_table", n.source_time_key = "time"), i === "sensor" && (n.source_entity == null && (n.source_entity = ""), n.source_entity_integration = "", n.source_attribute = (n.source_attribute ?? "").toString().trim() || "plan", n.source_time_key = (n.source_time_key ?? "").toString().trim() || "Stunde"), this.emit(n);
  }
  setSourceEntity(e) {
    if (!this._config) return;
    const i = (e ?? "").toString().trim(), n = (this._config.source_type ?? "manual").toString();
    if (n === "sensor") {
      this.emit({
        ...this._config,
        source_type: "sensor",
        source_entity: i,
        source_entity_legacy: i
      });
      return;
    }
    if (n === "entity") {
      const s = (i ?? "").toString().trim();
      let r = "";
      s && (r = this.hass?.states?.[s]?.attributes?.week_offset_entity || sn(s)), this.emit({
        ...this._config,
        source_type: "entity",
        source_entity: i,
        source_entity_integration: i,
        source_attribute: "rows_table",
        source_time_key: "time",
        week_offset_entity: r
      });
      return;
    }
    this.emit({
      ...this._config,
      source_entity: i
    });
  }
  setJsonUrl(e) {
    this._config && this.emit({
      ...this._config,
      source_type: "json",
      json_url: (e ?? "").toString()
    });
  }
  renderSection(e, i, n) {
    const s = !!this._open[i], r = {
      general: ["Titel, Schultage und die grundlegende Ansicht.", "M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M10 17v4"],
      sources: ["Woher dein Stundenplan kommt.", "M4 4h16v5H4zM4 15h16v5H4zM8 9v6M16 9v6"],
      manual: ["Fächer, Zeiten und Pausen selbst eintragen.", "M4 4h16v16H4zM4 9h16M9 4v16M9 14h11"],
      filters: ["Fächer/Angebote gezielt ausblenden.", "M3 4h18l-7 8v7l-4 2v-9z"],
      dates: ["Klassenarbeiten und Erinnerungen nach Datum und Stunde.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15h8M12 12v6"],
      holidays: ["Ferien aus einem Kalender im Stundenplan kennzeichnen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15l3 3 5-5"],
      replacements: [this._config.source_type === "family" ? "Fächer für alle Kinder umbenennen." : "Fächer dauerhaft umbenennen oder an einzelnen Tagen ersetzen.", "M4 7h14l-3-3M20 17H6l3 3M18 7l-3 3M6 17l3-3"],
      rolling: ["Ganze Woche oder ab heute: Ansicht und Zeitraum wählen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M9 15h6M13 13l2 2-2 2"],
      typography: ["Textgrößen und Abstände deiner Karte.", "M3 5h12M9 5v15M6 20h6M15 12h6M18 12v8"],
      highlights: ["Heute, aktuellen Unterricht und Pausen hervorheben.", "M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"],
      colors: ["Farben und Transparenz der Hervorhebungen.", "M12 3C8 8 5 11 5 15a7 7 0 0 0 14 0c0-4-3-7-7-12zM8 15a4 4 0 0 0 4 4"],
      appearance: ["Kartenflächen, Tabellenlinien und Transparenz.", "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11"]
    }, [a, o] = r[i] ?? ["", "M4 4h16v16H4z"];
    return c`
      <div class="section" data-section=${i}>
        <button type="button" class="sectionHead" aria-expanded=${String(s)} aria-controls=${`section-${i}`} @click=${() => this.toggleOpen(i)}>
          <svg class="sectionIcon" viewBox="0 0 24 24" aria-hidden="true"><path d=${o}></path></svg>
          <span class="sectionLabels"><span class="sectionTitle">${e}</span><span class="sectionDescription">${a}</span></span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d=${s ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}></path></svg>
        </button>
        ${s ? c`<div class="sectionBody" id=${`section-${i}`}>${n}</div>` : c``}
      </div>
    `;
  }
  getFilterSubjects() {
    const e = this._config;
    let i = [];
    if ((e.source_type ?? "manual") === "manual")
      i = [...e.rows ?? [], ...e.week_mode === "kw_parity" ? e.rows_b ?? [] : []];
    else if (e.source_type !== "json") {
      const s = new Te();
      s.hass = this.hass, i = e.source_type === "family" ? e.family_members.flatMap((r) => s.getRowsFromEntity({ ...e, source_time_key: "time" }, r.entity, "rows_table") ?? []) : s.getRowsResolved(e);
    }
    const n = [...e.hidden_subjects ?? []];
    for (const s of i ?? [])
      if (!z(s))
        for (const r of s.cells ?? [])
          for (const a of String(r).split(/\r?\n\s*\r?\n/)) {
            const o = tn(a);
            o && !/^[\s—–-]+$/.test(o) && n.push(o);
          }
    return mt(n).sort((s, r) => s.localeCompare(r, "de"));
  }
  renderSubjectAliases() {
    const e = this._config.subject_aliases ?? [], i = this._aliasDraft, n = (this._config.source_type ?? "manual") !== "manual" || this._config.show_subject_label;
    let s = !1;
    if (n) {
      const a = new Te();
      a.hass = this.hass;
      const o = Wi(this.hass, this._config, a.getActiveWeek(this._config));
      s = o?.view_service === 1 && o.provider === "schulmanager" && !o.loading && !o.meta?.source_interface;
    }
    const r = async (a) => {
      this._aliasDraft = { original: a?.subject, subject: a?.subject ?? "", name: a?.name ?? "" }, this.requestUpdate(), await this.updateComplete, this.shadowRoot.querySelector(".aliasForm input")?.focus();
    };
    return c`<div class="datedFields">
      ${n ? c`
        ${this.renderToggle("show_subject_label", "Kursbezeichnung anzeigen")}
        ${s ? c`<div class="infoBox" data-legacy-course-label-source>
          <strong>Die bisherige Schulmanager-Anbindung liefert keine Kursbezeichnungen.</strong>
          <div>Öffne in der <a href="/config/integrations/integration/stundenplan24_week" target="_blank" rel="noopener">Stundenplan Suite</a> beim verwendeten Eintrag <strong>Konfigurieren</strong> und wähle <strong>Neue Schulmanager-Schnittstelle verwenden</strong>. Der Schalter hier stellt die Datenquelle nicht um.</div>
        </div>` : b}
        <div class="hint">Die Anzeige ändert sich nur, wenn die Schule eine andere Kursbezeichnung liefert. Voraussetzung: Suite ab v0.5.0 mit neuer Schulmanager-Schnittstelle und Schulmanager Online ab v0.14.0. Eigene Umbenennungen haben Vorrang; Filter und Fachfarben bleiben unverändert.</div><hr>` : b}
      <strong>Dauerhaft umbenennen</strong>
      <div class="hint">In jeder Woche einen anderen Namen anzeigen, z. B. BSS → Sport. Filter und Fachfarben verwenden weiterhin das ursprüngliche Kürzel.</div>
      ${e.map((a) => c`<div class="aliasRule"><button type="button" class="spBtn" aria-label=${"Umbenennung bearbeiten: " + a.subject} @click=${() => r(a)}>${a.subject} → ${a.name}</button>
        <button type="button" class="datedRemove" aria-label=${"Umbenennung entfernen: " + a.subject}
          @click=${() => {
      i?.original === a.subject && (this._aliasDraft = null), this.setValue("subject_aliases", e.filter((o) => o !== a));
    }}>×</button></div>`)}
      ${i ? c`<form class="datedFields aliasForm" @submit=${(a) => {
      a.preventDefault();
      const o = a.currentTarget, l = o.elements.subject.value.trim(), d = o.elements.alias.value.trim();
      !l || !d || (this._aliasDraft = null, this.setValue("subject_aliases", Ki([...e.filter((g) => g.subject !== i.original), { subject: l, name: d }])));
    }}>
        <datalist id="alias-subjects">${this.getFilterSubjects().map((a) => c`<option value=${a}></option>`)}</datalist>
        <label>Fach / Kürzel<input required name="subject" list="alias-subjects" placeholder="z. B. BSS" .value=${i.subject} @input=${(a) => i.subject = a.target.value}></label>
        <label>Anzeigen als<input required name="alias" placeholder="z. B. Sport" .value=${i.name} @input=${(a) => i.name = a.target.value}></label>
        <button type="submit" class="spBtn">Zuordnung übernehmen</button>
        <button type="button" class="spBtn" @click=${() => {
      this._aliasDraft = null, this.requestUpdate();
    }}>Abbrechen</button>
      </form>` : c`<button type="button" class="spBtn" @click=${() => r(null)}>+ Umbenennung hinzufügen</button>`}
    </div>`;
  }
  renderFilterSettings() {
    if (!this._open.filters) return this.renderSection("Inhalte filtern", "filters", b);
    const e = this._config.hidden_subjects ?? [], i = this.getFilterSubjects(), n = new Te();
    n.hass = this.hass;
    const s = Tn(this.hass, this._config, n.getActiveWeek(this._config)), r = this.renderCardSubjectFilters(e, i, !!s);
    return this.renderSection("Inhalte filtern", "filters", c`
      ${s ? c`<div class="infoBox suiteFilters" data-suite-filters>
        <strong>Bereits durch die Suite ausgeblendet</strong>
        ${s.courses === null ? c`<p>Diese Suite-Version übermittelt noch keine Liste der ausgeblendeten Kurse.</p>` : s.courses.length ? c`<ul style="margin:8px 0;padding-left:20px;overflow-wrap:anywhere">
            ${s.courses.map((a) => c`<li>${a.label}</li>`)}
          </ul>` : c`<p>In der Suite sind keine Kurse ausgeblendet.</p>`}
        <div>Die Kursauswahl verwaltest du in den Einstellungen der Stundenplan Suite. Sie gilt für alle Karten mit dieser Quelle.</div>
      </div>
      <details class="additionalCardFilters">
        <summary>Zusätzliche Filter nur für diese Karte${e.length ? c`<span class="hint">${e.length} Fächer/Angebote zusätzlich ausgeblendet</span>` : b}</summary>
        ${r}
      </details>` : r}
    `);
  }
  renderCardSubjectFilters(e, i, n) {
    return c`
      <div class="hint">Wähle die Fächer/Angebote aus, an denen dein Kind nicht teilnimmt. Nur diese Karte wird gefiltert; die Quelldaten bleiben unverändert.</div>
      ${i.length ? c`<div class="subjectChoices" role="group" aria-label="Zum Ausblenden auswählen">
        ${i.map((s) => c`<label class="subjectChoice">
          <input type="checkbox" .checked=${e.some((r) => $e(r) === $e(s))}
            @change=${(r) => this.setValue("hidden_subjects", r.target.checked ? mt([...e, s]) : e.filter((a) => $e(a) !== $e(s)))}>
          <span>${s}</span>
        </label>`)}
      </div>` : c`<div class="hint">Keine Fächer/Angebote in der aktuellen Quelle gefunden. Du kannst sie unten selbst ergänzen.</div>`}
      <form class="subjectAdd" @submit=${(s) => {
      s.preventDefault();
      const r = s.currentTarget.elements.namedItem("subject");
      r.value.trim() && (this.setValue("hidden_subjects", mt([...e, r.value])), r.value = "");
    }}>
        <label>Fächer/Angebote ergänzen<input name="subject" type="text" placeholder="z. B. Ess/Spi GT" autocomplete="off"></label>
        <button type="submit" class="spBtn">Hinzufügen</button>
      </form>
      <div class="hint">Verglichen wird der vollständige Fachname in der ersten Zeile, nicht Raum, Lehrkraft oder Hinweise. Groß-/Kleinschreibung spielt keine Rolle. Neue Namen werden nicht automatisch ausgewählt.</div>
      ${e.length ? c`<div class="infoBox slim">${e.length} Fächer/Angebote ausgeblendet. Vollständig leere Endzeilen werden gekürzt. „Nach der letzten Stunde“ berücksichtigt nur die verbleibenden Einträge des jeweiligen Tages.</div>
        <button type="button" class="spBtn" @click=${() => this.setValue("hidden_subjects", [])}>${n ? "Kartenfilter zurücksetzen" : "Alle Einträge wieder anzeigen"}</button>` : b}
    `;
  }
  updateDatedEntry(e, i) {
    if (e === -1 || e === -2) {
      const s = e === -1 ? "_datedDraftEntry" : "_datedReplacementDraft";
      if (!this[s]) return;
      if (this[s] = { ...this[s], ...i }, bt({ ...this[s], enabled: !0 })) {
        this.requestUpdate();
        return;
      }
      const r = this._config.dated_entries ?? [], a = this[s];
      this[s] = null, this._datedOpen = r.length, this.setValue("dated_entries", [...r, a]);
      return;
    }
    const n = [...this._config.dated_entries ?? []];
    n[e] = { ...n[e], ...i }, this.setValue("dated_entries", n);
  }
  renderDatedSettings(e = "note") {
    const i = e === "replace", n = i ? "replacements" : "dates", s = i ? "Fachnamen & Abweichungen" : "Termine und Hinweise eintragen";
    if (!this._open[n]) return this.renderSection(s, n, b);
    const r = this._config, a = r.dated_entries ?? [], o = a.map((h, p) => ({ raw: h, index: p })).filter(({ raw: h }) => h?.action === "replace" === i), l = o.filter(({ raw: h }) => !hi(h, this._datedToday));
    !i && this._datedDraftEntry && l.push({ raw: this._datedDraftEntry, index: -1 }), i && this._datedReplacementDraft && l.push({ raw: this._datedReplacementDraft, index: -2 });
    const d = o.filter(({ raw: h }) => hi(h, this._datedToday)), g = (h) => Array.isArray(h) ? h.join(", ") : typeof h == "string" ? h : "", u = ({ raw: h, index: p }) => {
      const m = h && typeof h == "object" ? h : {}, A = bt(h), x = ke(m), v = Fi(m, this._datedToday);
      return c`<details class="datedEntry" data-entry-index=${p} .open=${this._datedOpen === p}>
          <summary><span class="datedTitle">${i ? `${m.subject || "Fach"} → ${m.text || "Neuer Fachname"}` : v.title}</span><span class="datedMeta">${p < 0 ? "Entwurf · " : ""}${v.detail}</span>
            <button type="button" class="datedRemove" aria-label=${p < 0 ? "Entwurf verwerfen" : "Eintrag entfernen"}
              title=${p < 0 ? "Entwurf verwerfen" : `${v.title} entfernen`} @click=${(w) => {
        if (w.preventDefault(), w.stopPropagation(), this._datedOpen = -1, p < 0) {
          this[p === -1 ? "_datedDraftEntry" : "_datedReplacementDraft"] = null, this.requestUpdate();
          return;
        }
        this.setValue("dated_entries", a.filter((D, F) => F !== p));
      }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          </summary>
          <div class="datedFields">
            ${p < 0 ? c`<div class="hint">${i ? "Noch nicht übernommen. Erst mit ursprünglichem Fach, neuem Fachnamen und Datum wird daraus eine Abweichung." : "Noch nicht übernommen. Erst mit Text, Datum und Stunde wird daraus ein Termin. Weitere Fachklicks ändern nur diesen Entwurf."}</div>` : b}
            <label class="subjectChoice"><input type="checkbox" .checked=${m.enabled !== !1}
              @change=${(w) => this.updateDatedEntry(p, { enabled: w.target.checked })}><span>Aktiv</span></label>
            ${i ? c`<label>Ursprüngliches Fach<input type="text" .value=${m.subject ?? ""} placeholder="z. B. Sport oder Mathe"
              @change=${(w) => this.updateDatedEntry(p, { subject: w.target.value })}></label>` : x ? b : c`<details class="legacyAssignment"><summary>Bisherige Fachzuordnung: ${m.subject || "nicht angegeben"}</summary>
              <div class="datedFields"><div class="hint">Dieser ältere Eintrag gilt weiterhin nur beim gewählten Fach. Für die Umstellung Unterrichtsstunden angeben; danach gilt er dort unabhängig vom Fachnamen.</div>
              <label>Fach für bisherigen Eintrag<input type="text" .value=${m.subject ?? ""} @change=${(w) => this.updateDatedEntry(p, { subject: w.target.value })}></label>
              <button type="button" class="spBtn" ?disabled=${!g(m.periods).trim()} @click=${() => {
        const w = { ...m, match: "period" };
        delete w.subject;
        const D = [...a];
        D[p] = w, this.setValue("dated_entries", D);
      }}>Auf Datum und Stunde umstellen</button></div>
            </details>`}
            <label>${m.action === "replace" ? "Neuer Fachname" : "Termin / Hinweis"}<input type="text" data-note-text .value=${m.text ?? ""}
              placeholder=${m.action === "replace" ? "z. B. Schwimmen" : "z. B. Schulaufgabe"}
              @change=${(w) => this.updateDatedEntry(p, { text: w.target.value })}></label>
            <label>${x ? "Unterrichtsstunden" : "Stunden (optional)"}<input type="text" .value=${g(m.periods)} placeholder="z. B. 1, 2"
              @change=${(w) => this.updateDatedEntry(p, { periods: w.target.value })}></label>
            <div class="hint">${x ? "Nummern der Unterrichtsstunden, z. B. 1 oder 1, 2. Der Termin gilt dort unabhängig vom Fachnamen." : "Leer lassen = alle Stunden des gewählten Fachs. Für einzelne Unterrichtsstunden z. B. 1, 2 eintragen."}</div>
            <div class="dateAdd"><label>Datum auswählen<input type="date" aria-label="Datum auswählen"></label>
              <button type="button" class="spBtn" @click=${(w) => {
        const D = w.currentTarget.parentElement.querySelector("input");
        if (!D.value || !D.checkValidity()) {
          D.reportValidity();
          return;
        }
        const F = g(m.dates ?? m.date).split(/[,;\n]/).map((P) => P.trim()).filter(Boolean);
        this.updateDatedEntry(p, { dates: [.../* @__PURE__ */ new Set([...F, D.value])] });
      }}>Datum hinzufügen</button>
            </div>
            <label>Termine (JJJJ-MM-TT, mit Komma getrennt)<textarea rows="2" .value=${g(m.dates ?? m.date)}
              @change=${(w) => this.updateDatedEntry(p, { dates: w.target.value })}></textarea></label>
            ${m.action !== "replace" ? c`<details class="datedColors"><summary>Hinweisfarben (optional)</summary>
              <div class="datedFields">
                <div class="hint">Färbt nur den Hinweis, nicht die Fachzelle. Ohne Auswahl bleibt die bisherige Darstellung erhalten.</div>
                ${this.renderColorPicker("Hinweis: Text", te(m.color), (w) => this.updateDatedEntry(p, { color: te(w) }), "#ffffff")}
                ${this.renderColorPicker("Hinweis: Hintergrund", te(m.background), (w) => this.updateDatedEntry(p, { background: te(w) }), "#ffeb3b", 0.25)}
              </div>
            </details>` : b}
            ${A ? c`<div class="hint" role="status">${A} Dieser Eintrag wird noch nicht angewendet.</div>` : b}
          </div>
        </details>`;
    };
    return this.renderSection(s, n, c`
      ${i ? c`${this.renderSubjectAliases()}<hr><strong>An bestimmten Tagen ersetzen</strong>` : b}
      ${i ? b : c`<div class="datedFields">
        ${this.isHaEntityPickerAvailable() ? c`<ha-entity-picker
          .hass=${this.hass} .value=${r.calendar_entity ?? ""} .includeDomains=${["calendar"]}
          .label=${"Kalender für Termine (optional)"} .allowCustomEntity=${!1}
          @value-changed=${(h) => {
      h.stopPropagation(), this.setValue("calendar_entity", h.detail?.value ?? "");
    }}
        ></ha-entity-picker>` : c`<label>Kalender für Termine (optional)<select aria-label="Kalender für Termine (optional)"
          .value=${r.calendar_entity ?? ""} @change=${(h) => this.setValue("calendar_entity", h.target.value)}>
          <option value="">Kein Kalender</option>
          ${Object.keys(this.hass?.states ?? {}).filter((h) => h.startsWith("calendar.")).sort().map((h) => c`<option value=${h} ?selected=${r.calendar_entity === h}>${this.hass.states[h].attributes?.friendly_name ?? h}</option>`)}
        </select></label>`}
        <div class="hint">Ganztägige Einzeltermine im Kalender anlegen, z. B. „Mathearbeit [3,4]“ oder „Pasta [Essen]“. Andere Termine bleiben im Kalender. Nur die Editorvorschau zeigt, wie viele übersprungen wurden. Die Karte prüft die nächsten 60 Tage alle 5 Minuten.</div>
      </div>`}
      ${i ? b : c`${this.renderToggle("show_upcoming_notes", "Anstehende Termine unter der Tabelle anzeigen")}
        <div class="hint">Standardmäßig aus. Hinweise in den Unterrichtsstunden bleiben sichtbar; gespeicherte Termine werden nicht gelöscht.</div>`}
      <div class="hint">${i ? "Gib das ursprüngliche Fach und den neuen Fachnamen ein, z. B. Schwimmen → Sport. Wähle die Tage, an denen die Änderung gelten soll. Die Quelldaten bleiben unverändert; kein automatischer Zweiwochenwechsel." : "Klicke auf „+ Termin hinzufügen“ oder auf ein Fach in der Vorschau, um einen Termin oder Hinweis anzulegen. Zukünftige Termine sind auch ohne geladenen Stundenplan über die Datumseingabe möglich. Vorhandene Hinweise kannst du zum Bearbeiten anklicken."}</div>
      ${!i && this._datedReadOnly ? c`<div class="hint" role="status">Dieser Hinweis gehört zu keinem lokalen Termin. Hinweise aus einem Kalender oder einer Sensorquelle bitte dort bearbeiten.</div>` : b}
      ${!i && r.source_type === "manual" ? c`<div class="hint">Solange dieser Bereich geöffnet ist, legt ein Vorschauklick einen Termin an. Zum Bearbeiten der Fächer diesen Bereich schließen.</div>` : b}
      ${l.length ? b : c`<div class="infoBox slim">${i ? "Keine aktuellen oder zukünftigen Abweichungen." : r.calendar_entity || r.dated_entries_entity ? "Keine aktuellen oder zukünftigen manuell eingetragenen Hinweise." : "Keine aktuellen oder zukünftigen Hinweise."}</div>`}
      ${l.map(u)}
      <button type="button" class="spBtn" @click=${async () => {
      if (!i) {
        await this.addDatedNote();
        return;
      }
      this._datedReplacementDraft ?? (this._datedReplacementDraft = { action: e, subject: "", text: "", dates: [] }), this._datedOpen = -2, this.requestUpdate(), await this.updateComplete;
      const h = this.shadowRoot.querySelector('[data-entry-index="-2"] input[type="text"]');
      h?.focus(), h?.scrollIntoView({ block: "nearest" });
    }}>${i ? "+ Abweichung hinzufügen" : "+ Termin hinzufügen"}</button>
      ${d.length ? c`<details class="pastDatedEntries">
        <summary>Vergangene Termine (${d.length})</summary>
        <div class="hint">Alle Termine dieser Einträge liegen vor heute. Sie bleiben bearbeitbar und im früheren Stundenplan sichtbar. Ein neuer zukünftiger Termin macht einen Eintrag wieder aktuell.</div>
        ${d.map(u)}
      </details>` : b}
      ${i ? c`<div class="hint">Erkennbare Ausfall- und Vertretungshinweise werden nicht ersetzt. Bei widersprüchlichen Abweichungen bleibt das Original stehen.</div>` : b}
      ${Bt(r, this.hass).warnings.map((h) => c`<div class="hint" role="status">${h}</div>`)}
    `);
  }
  renderHolidaySettings() {
    const e = this._config;
    return this._open.holidays ? this.renderSection("Ferien", "holidays", c`<div class="datedFields">
      ${this.isHaEntityPickerAvailable() ? c`<ha-entity-picker
        .hass=${this.hass} .value=${e.holiday_calendar_entity ?? ""} .includeDomains=${["calendar"]}
        .label=${"Ferienkalender (optional)"} .allowCustomEntity=${!1}
        @value-changed=${(i) => {
      i.stopPropagation(), this.setValue("holiday_calendar_entity", i.detail?.value ?? "");
    }}
      ></ha-entity-picker>` : c`<label>Ferienkalender (optional)<select aria-label="Ferienkalender (optional)"
        .value=${e.holiday_calendar_entity ?? ""} @change=${(i) => this.setValue("holiday_calendar_entity", i.target.value)}>
        <option value="">Kein Ferienkalender</option>
        ${Object.keys(this.hass?.states ?? {}).filter((i) => i.startsWith("calendar.")).sort().map((i) => c`<option value=${i} ?selected=${e.holiday_calendar_entity === i}>${this.hass.states[i].attributes?.friendly_name ?? i}</option>`)}
      </select></label>`}
      <div class="hint">Wähle z. B. den Schulmanager-Kalender. Ganztägige Ferieneinträge erscheinen über der Tabelle und an den passenden Tagen, auch wenn sie mehrere Tage dauern. Unterricht und Termine bleiben unverändert.</div>
      <details><summary>Welche Einträge zählen als Ferien?</summary>
        <div class="hint">Nur diese vollständigen Namen werden erkannt (Groß-/Kleinschreibung egal): ${Bi.join(", ")}. Elternabende, Ferienbetreuung und andere Schultermine zählen nicht dazu. Der Kalender wird alle 5 Minuten für den angezeigten Zeitraum geprüft.</div>
        <label>Zusätzliche Ferienbezeichnungen<textarea rows="2" aria-label="Zusätzliche Ferienbezeichnungen"
          placeholder="Ein vollständiger Terminname pro Zeile"
          .value=${Ze(e.holiday_extra_titles).join(`
`)}
          @change=${(i) => this.setValue("holiday_extra_titles", Ze(i.target.value))}></textarea></label>
        <div class="hint">Nur eindeutige Bezeichnungen für schulfreie Tage ergänzen. Keine Teilwörter oder allgemeinen Schultermine.</div>
      </details>
    </div>`) : this.renderSection("Ferien", "holidays", b);
  }
  onToggle(e, i) {
    const n = !!e?.target?.checked;
    this.setValue(i, n);
  }
  onText(e, i) {
    if (!this._config) return;
    const n = e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value ?? e?.target?.checked ?? "";
    this.emit({
      ...this._config,
      [i]: n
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
    const i = this.getManualRowsKey();
    this.emit({ ...this._config, [i]: e });
  }
  async scrollToManualRow(e, i) {
    if (await this.updateComplete, !this.isConnected || this._config?.source_type !== "manual" || this.getManualRowsKey() !== i || !this._open.manual) return;
    const n = this.shadowRoot?.querySelectorAll(".rowPanel")[e];
    if (!n?.open) return;
    const s = n.querySelector("summary");
    s?.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" }), s?.focus({ preventScroll: !0 });
  }
  addManualRow() {
    if (!this._config) return;
    const e = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], i = this.getManualRows(), n = { time: `${i.length + 1}.`, cells: Array.from({ length: e.length }, () => "") };
    this._rowOpen = { ...this._rowOpen, [i.length]: !0 }, i.push(n), this.emitManualRows(i), this.scrollToManualRow(i.length - 1, this.getManualRowsKey());
  }
  insertManualRowBelow(e) {
    if (!this._config) return;
    const i = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], n = this.getManualRows(), s = { time: `${e + 2}.`, start: "", end: "", cells: Array.from({ length: i.length }, () => "") };
    n.splice(e + 1, 0, s), this.emitManualRows(n);
  }
  insertManualBreakBelow(e) {
    if (!this._config) return;
    const i = this.getManualRows();
    i.splice(e + 1, 0, { break: !0, time: "", label: "Pause" }), this.emitManualRows(i);
  }
  removeManualRow(e) {
    if (!this._config) return;
    const i = this.getManualRows();
    i.splice(e, 1), this.emitManualRows(i);
  }
  updateManualRow(e, i) {
    if (!this._config) return;
    const n = this.getManualRows(), s = n[e];
    n[e] = { ...s, ...i }, this.emitManualRows(n);
  }
  updateManualCell(e, i, n) {
    if (!this._config) return;
    const s = this.getManualRows(), r = s[e];
    if (!r || z(r)) return;
    const a = r, o = Array.isArray(a.cells) ? a.cells.slice() : [];
    o[i] = n, s[e] = { ...a, cells: o }, this.emitManualRows(s);
  }
  addLessonRow() {
    this.addManualRow();
  }
  addBreakRow() {
    if (!this._config) return;
    const e = this.getManualRows();
    this._rowOpen = { ...this._rowOpen, [e.length]: !0 }, e.push({ break: !0, time: "", label: "Pause" }), this.emitManualRows(e), this.scrollToManualRow(e.length - 1, this.getManualRowsKey());
  }
  toggleManualBreak(e, i) {
    if (!this._config) return;
    const n = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], s = this.getManualRows(), r = s[e];
    if (r) {
      if (i) {
        const a = (r.time ?? "").toString(), o = (r.label ?? "Pause").toString();
        s[e] = { break: !0, time: a, label: o };
      } else {
        const a = (r.time ?? "").toString();
        s[e] = { time: a, start: "", end: "", cells: Array.from({ length: n.length }, () => "") };
      }
      this.emitManualRows(s);
    }
  }
  updateManualCellStyle(e, i, n) {
    if (!this._config) return;
    const s = this.getManualRows(), r = s[e];
    if (!r || z(r)) return;
    const a = r, o = Array.isArray(a.cell_styles) ? a.cell_styles.slice() : [], l = o[i] ?? {};
    o[i] = { ...l, ...n }, s[e] = { ...a, cell_styles: o }, this.emitManualRows(s);
  }
  renderManualRows() {
    if (!this._config) return c``;
    const e = this._config, i = e.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], n = e.week_mode === "kw_parity", s = n && this._manualWeek === "B" ? "B" : "A", r = s === "B" && Array.isArray(e.rows_b) ? e.rows_b : Array.isArray(e.rows) ? e.rows : [];
    return c`
      <div class="manualWeekBox">
        <div class="optRow">
          <div>
            <div class="optTitle">Wechselwochen A/B</div>
            <div class="sub">Zwei manuelle Pläne automatisch nach Kalenderwoche wechseln.</div>
          </div>
          <ha-switch
            .checked=${n}
            @change=${(a) => {
      const o = !!a?.target?.checked, l = Array.isArray(e.rows_b) && e.rows_b.length ? e.rows_b : this.clone(e.rows ?? []);
      this._manualWeek = "A", this._rowOpen = {}, this.emit({ ...e, week_mode: o ? "kw_parity" : "off", rows_b: l });
    }}
          ></ha-switch>
        </div>

        ${n ? c`
          <ha-form
            .hass=${this.hass}
            .data=${{ week_a_is_even_kw: G(e.week_a_is_even_kw, !0) }}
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
        <div class="rowsTitle">Stundenplan${n ? ` · Woche ${s}` : ""}</div>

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
        <div class="rowsTitle">${n ? `Woche ${s}: Noch keine Einträge` : "Noch keine Stunden angelegt"}</div>
        <div class="hint">Lege zuerst eine Stunde an, um Zeiten und Fächer einzutragen. Die Eingabefelder öffnen sich automatisch.</div>
        <div class="btnBar">
          <button type="button" class="spBtn manualAdd manualAddPrimary" @click=${this.addLessonRow}>Erste Stunde hinzufügen</button>
          <button type="button" class="spBtn manualAdd" @click=${this.addBreakRow}>+ Pause</button>
        </div>
      </div>`}

      ${r.map((a, o) => {
      const l = z(a), d = l ? `Pause · ${(a.time ?? "").toString()}` : `Stunde · ${(a.time ?? "").toString()}`, g = a, u = (g.start ?? "").toString(), h = (g.end ?? "").toString(), p = (a.label ?? "Pause").toString();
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
                <div class="rowHeadMeta">${l ? p : `${u || "Start?"} – ${h || "Ende?"}`}</div>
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
                      .value=${p}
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
                        .value=${h}
                        @input=${(m) => this.updateManualRow(o, { end: m?.target?.value ?? "" })}
                      ></ha-input>
                    </div>

                    <div class="cellsGrid">
                      ${i.map((m, A) => {
        const x = (g.cells?.[A] ?? "").toString(), v = (Array.isArray(g.cell_styles) ? g.cell_styles?.[A] : void 0) ?? {}, w = typeof v?.bg_alpha == "number" && !Number.isNaN(v.bg_alpha) ? v.bg_alpha : 0.18;
        return c`
                          <div class="cellEditor">
                            <div class="cellEditorHead">${m}</div>

                            <textarea
                              class="lessonArea" rows="2"
                              .value=${x}
                              @input=${(D) => this.updateManualCell(o, A, D?.target?.value ?? "")}
                              placeholder="Fach&#10;Raum&#10;Lehrer + Info-Zeilen"
                            ></textarea>

                            <div class=${this._showCellStyles ? "cellStyles" : "cellStyles cellStyles--hidden"}>
                              ${this.renderColorPicker("Hintergrund", Xi(v) ?? "", (D) => {
          const F = Ft(D);
          this.updateManualCellStyle(o, A, D ? { bg: D, bg_alpha: F.alpha } : { bg: "", bg_alpha: 0.18 });
        }, "#2196f3", w)}
                              ${this.renderColorPicker("Text", v.color ?? "", (D) => this.updateManualCellStyle(o, A, { color: D }), "#ffffff")}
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
  renderToggle(e, i, n = !1) {
    return c`<label class="toggleRow"><span>${i}</span><ha-switch
      .checked=${G(this._config[e], n)}
      @change=${(s) => this.onToggle(s, e)}></ha-switch></label>`;
  }
  renderColorPicker(e, i, n, s = "#2196f3", r = 1, a = !1) {
    const o = Ft(i, s, r), l = a && o.alpha === 0 ? r : o.alpha, d = [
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
    ], g = (u, h) => {
      const p = Lt(u);
      p && n(`rgba(${p.r}, ${p.g}, ${p.b}, ${Math.round(h * 100) / 100})`);
    };
    return c`<fieldset class="colorPicker">
      <legend>${e}</legend>
      <div class="palette">
        ${d.map(([u, h]) => c`<button type="button" class="swatch"
          style=${`--swatch:${u}`} title=${h} aria-label=${`${e}: ${h}`}
          aria-pressed=${o.hex.toLowerCase() === u}
          @click=${() => g(u, l)}></button>`)}
        <input type="color" class="customColor" aria-label=${`${e}: eigene Farbe`}
          title="Eigene Farbe" .value=${o.hex} @input=${(u) => g(u.target.value, l)} />
      </div>
      <label class="opacityControl"><span>Transparenz</span>
        <input type="range" min="0" max="100" aria-label=${`${e}: Transparenz`}
          .value=${String(Math.round((1 - o.alpha) * 100))}
          @input=${(u) => g(o.hex, 1 - Number(u.target.value) / 100)} />
        <output>${Math.round((1 - o.alpha) * 100)}%</output>
      </label>
      <div class="colorFooter"><span class="colorPreview" style=${`background:${i || s}`}></span>
        ${a ? c`<button type="button" class="resetColor" aria-label=${`${e}: Kein Hintergrund`}
          aria-pressed=${i === "transparent"} @click=${() => n("transparent")}>Kein Hintergrund</button>` : b}
        <button type="button" class="resetColor" @click=${() => n("")}>Zurücksetzen</button>
        <details class="colorAdvanced"><summary>Farbcode</summary>
          <input aria-label=${`${e}: Farbcode`} .value=${i ?? ""}
            @change=${(u) => n(u.target.value)} />
        </details>
      </div>
    </fieldset>`;
  }
  renderConfigColor(e, i, n, s = 1) {
    return this.renderColorPicker(e, this._config[i], (r) => {
      this.setValue(i, r || Te.getStubConfig()[i]);
    }, n, s);
  }
  renderLessonStatusColors() {
    const e = (i, n, s, r = 1, a = !1) => this.renderColorPicker(i, this._config[n] ?? "", (o) => {
      const l = { ...this._config }, d = rn({ [n]: o })[n];
      d ? l[n] = d : delete l[n], this.emit(l);
    }, s, r, a);
    return c`<details class="subjectColors" data-lesson-status-colors>
      <summary>Ausfall & Änderungen</summary>
      <div class="hint">Gilt nur für diese Karte. Keine eigene Farbe bedeutet: Farben der Datenquelle verwenden. Bei Ausfall und Änderung in derselben Zelle hat der Ausfall beim Hintergrund Vorrang.</div>
      ${this.renderToggle("strike_cancelled_subject", "Ausgefallenes Fach durchstreichen")}
      <div class="stack">
        ${Object.values(Le).map((i) => c`
          ${e(`${i.label}: Hintergrund`, i.background, i.bg, i.alpha, !0)}
          ${e(`${i.label}: Text`, i.color, i.fg)}`)}
      </div>
    </details>`;
  }
  updateSubjectColor(e, i) {
    const n = [...this._config.subject_colors];
    n[e] = { ...n[e], ...i }, this.setValue("subject_colors", Pi(n));
  }
  renderSubjectColors() {
    const e = this._config.subject_colors ?? [];
    return c`<details class="subjectColors">
      <summary>Farben pro Fach</summary>
      <div class="hint">Wähle ein Fach oder trage sein Kürzel wie im Stundenplan ein. Die Farben gelten für alle Datenquellen und bleiben beim Wochenwechsel erhalten. Eigene Zellfarben und Highlights haben Vorrang.</div>
      <datalist id="subject-color-options">${this.getFilterSubjects().map((i) => c`<option value=${i}></option>`)}</datalist>
      <div class="stack">
        ${e.map((i, n) => c`<details class="subjectColorRule" open>
          <summary>${i.subject || "Neues Fach"}</summary>
          <label>Fach / Kürzel<input class="subjectColorName" list="subject-color-options" aria-label="Fach für Farbe" placeholder="z. B. M oder Mathe" .value=${i.subject}
            @change=${(s) => this.updateSubjectColor(n, { subject: s.target.value })}></label>
          ${this.renderColorPicker("Hintergrund", i.background, (s) => this.updateSubjectColor(n, { background: s }), "#03a9f4", 0.25)}
          ${this.renderColorPicker("Text", i.color, (s) => this.updateSubjectColor(n, { color: s }), "#ffffff")}
          <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", e.filter((s, r) => r !== n))}>Fachfarbe entfernen</button>
        </details>`)}
        <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", [...e, { subject: "", background: "", color: "" }])}>+ Fachfarbe hinzufügen</button>
      </div>
    </details>`;
  }
  renderAppearanceColor(e) {
    const i = getComputedStyle(this).getPropertyValue(e.theme).trim(), n = Ft(i, e.fallback).hex;
    return this.renderColorPicker(e.label, this._config[e.key] ?? "", (s) => {
      const r = { ...this._config }, a = Ot({ [e.key]: s })[e.key];
      a ? r[e.key] = a : delete r[e.key], this.emit(r);
    }, n);
  }
  renderTypographyInput(e) {
    return c`<ha-input
      label=${e.label} type="number" min=${e.min} max=${e.max} step="1"
      placeholder="Standard" .value=${String(this._config[e.key] ?? "")}
      @change=${(i) => {
      const n = Nt({ [e.key]: i.target.value })[e.key], s = { ...this._config };
      n == null ? delete s[e.key] : s[e.key] = n, this.emit(s);
    }}
    ></ha-input>`;
  }
  resetTypography() {
    const e = { ...this._config, title_font_size: 20 };
    for (const { key: i } of je) delete e[i];
    this.emit(e);
  }
  renderFamilySources() {
    const e = this._config.family_members, i = this.hass?.states ?? {}, n = Object.keys(i).filter((r) => r.startsWith("sensor.") && i[r]?.attributes?.view_service === 1).sort(), s = (r, a) => this.setValue(
      "family_members",
      this._config.family_members.map((o, l) => l === r ? { ...o, ...a } : o)
    );
    return c`<div class="hint">Wähle für jedes Kind einen eigenen Suite-Wochensensor mit denselben Stundenzeiten. Für kleine Bildschirme empfehlen wir „Ab heute“ mit einem weiteren Schultag.</div>
      ${e.map((r, a) => c`<div class="datedFields familyMember">
        <div class="aliasRule"><strong>Kind ${a + 1}</strong>
          ${e.length > 2 ? c`<button type="button" class="datedRemove" aria-label=${`Kind ${a + 1} entfernen`}
            @click=${() => this.setValue("family_members", e.filter((o, l) => l !== a))}>×</button>` : b}
        </div>
        <label>Anzeigename<input type="text" placeholder=${`Kind ${a + 1}`} .value=${r.name}
          @input=${(o) => s(a, { name: o.target.value })}></label>
        <label>Wochensensor<select @change=${(o) => s(a, { entity: o.target.value })}>
          <option value="" .selected=${!r.entity}>Sensor auswählen</option>
          ${r.entity && !n.includes(r.entity) ? c`<option value=${r.entity} selected>${r.entity} (nicht verfügbar)</option>` : b}
          ${n.map((o) => c`<option value=${o} .selected=${r.entity === o}
            ?disabled=${e.some((l, d) => d !== a && l.entity === o)}>
            ${i[o].attributes.friendly_name || o} (${o})</option>`)}
        </select></label>
      </div>`)}
      <button type="button" class="spBtn" @click=${() => this.setValue("family_members", [...e, { name: "", entity: "" }])}>+ Kind hinzufügen</button>
      <div class="hint">Im kompakten Layout lassen sich drei oder mehr parallele Einträge aufklappen. Filter, Fachnamen und Farben gelten für alle Kinder. Persönliche Termine und einzelne Fachabweichungen bleiben nur in der Einzelansicht sichtbar.</div>`;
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
                ...(e.source_type ?? "manual") === "json" ? [{ value: "json", label: "JSON-Datei (deprecated)" }] : [],
                { value: "sensor", label: "Beliebiger Sensor (JSON)" }
              ]
            }
          }
        }
      ]}
                .computeLabel=${(i) => i?.name === "source_type" ? "Quelle" : i?.name}
                @value-changed=${(i) => {
        try {
          i?.stopPropagation?.();
          const n = (i?.detail?.value ?? {}).source_type ?? e.source_type ?? "manual";
          n !== (e.source_type ?? "manual") && this.setSourceType(n);
        } catch (n) {
          console.error("stundenplan-card editor: ha-form value-changed failed", n);
        }
      }}
              ></ha-form>
            </div>

            ${e.source_type === "family" ? this.renderFamilySources() : b}
            ${(e.source_type ?? "manual") === "entity" ? c`
                  <div class="hint">Stundenplan Suite: Wochensensor für Stundenplan24 oder Schulmanager auswählen.</div>

                  ${this.isHaEntityPickerAvailable() ? c`
                    ${(() => {
        const i = Object.keys(this.hass?.states ?? {}), n = i.filter((s) => /^sensor\./.test(s) && (/_woche$/i.test(s) || this.hass?.states?.[s]?.attributes?.rows_table != null));
        return i.length < 5 || n.length === 0 ? c`<div class="hint">Keine <code>*_woche</code>-Sensoren gefunden – Integration noch nicht geladen?</div>` : c``;
      })()}

                    <ha-entity-picker
                      .hass=${this.hass}
                      .value=${e.source_entity_integration ?? e.source_entity ?? ""}
                      .includeDomains=${["sensor"]}
                      .entityFilter=${(i) => {
        const s = ((typeof i == "string" ? i : i && typeof i == "object" && "entity_id" in i ? i.entity_id : "") ?? "").toString();
        return !s || /_woche$/i.test(s) || this.hass?.states?.[s]?.attributes?.rows_table != null;
      }}
                      .label=${"Stundenplan Suite Sensor"}
                      @value-changed=${(i) => {
        try {
          const n = i.detail?.value ?? i.target?.value, s = typeof n == "string" ? n : n && typeof n == "object" ? n.entity_id : void 0;
          this.setSourceEntity(s);
        } catch (n) {
          console.error("stundenplan-card editor: setSourceEntity failed", n);
        }
      }}
                    ></ha-entity-picker>
                  ` : c``}

                  ${this.isHaEntityPickerAvailable() ? b : c`<ha-input
                    label="Stundenplan Suite Entity-ID"
                    .value=${e.source_entity_integration ?? e.source_entity ?? ""}
                    @input=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)} @change=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)} @value-changed=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)}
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
                      .entityFilter=${(i) => {
        const s = ((typeof i == "string" ? i : i && typeof i == "object" && "entity_id" in i ? i.entity_id : "") ?? "").toString();
        return !s || /^sensor\./.test(s);
      }}
                      .label=${"Sensor (JSON)"}
                      @value-changed=${(i) => {
        try {
          const n = i.detail?.value ?? i.target?.value, s = typeof n == "string" ? n : n && typeof n == "object" ? n.entity_id : void 0;
          this.setSourceEntity(s);
        } catch (n) {
          console.error("stundenplan-card editor: setSourceEntity failed", n);
        }
      }}
                    ></ha-entity-picker>
                  ` : c``}

                  ${this.isHaEntityPickerAvailable() ? b : c`<ha-input
                    label="Sensor Entity-ID (manuell)"
                    .value=${e.source_entity ?? ""}
                    @input=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)} @change=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)} @value-changed=${(i) => this.setSourceEntity(i?.detail?.value ?? i?.target?.value ?? i?.currentTarget?.value)}
placeholder="sensor.stundenplan"
                  ></ha-input>`}

                  <div class="grid2">
                    <ha-input label="Attribut" .value=${e.source_attribute ?? ""} @input=${(i) => this.onText(i, "source_attribute")} @change=${(i) => this.onText(i, "source_attribute")} @value-changed=${(i) => this.onText(i, "source_attribute")} placeholder="plan"></ha-input>
                    <ha-input label="Time-Key" .value=${e.source_time_key ?? ""} @input=${(i) => this.onText(i, "source_time_key")} @change=${(i) => this.onText(i, "source_time_key")} @value-changed=${(i) => this.onText(i, "source_time_key")} placeholder="Stunde"></ha-input>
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
        week_a_is_even_kw: G(e.week_a_is_even_kw, !0)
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
                      .computeLabel=${(i) => i?.name === "week_mode" ? "Wechselwochen (A/B)" : i?.name === "week_a_is_even_kw" ? "Woche A" : i?.name}
                      @value-changed=${(i) => {
        try {
          i?.stopPropagation?.();
          const n = i?.detail?.value ?? {}, s = n.week_mode ?? e.week_mode ?? "off";
          s !== (e.week_mode ?? "off") && this.setValue("week_mode", s);
          const r = n.week_a_is_even_kw;
          typeof r == "boolean" && r !== G(e.week_a_is_even_kw, !0) && this.setValue("week_a_is_even_kw", r);
        } catch (n) {
          console.error("stundenplan-card editor: week settings change failed", n);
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
        @value-changed=${(i) => {
      i.stopPropagation(), this.setValue("view_mode", i.detail?.value?.view_mode ?? "week");
    }}
      ></ha-form>
      ${(e.view_mode ?? "week") === "rolling" ? c`
      <div class="grid2">
        <div class="gridFull">${this.renderToggle("rolling_week_only", "Auf Kalenderwoche begrenzen")}</div>
        ${e.rolling_week_only ? c`<div class="hint gridFull">Endet am Sonntag der Startwoche. Am Wochenende beginnt die Ansicht beim nächsten Schultag; auch „Nach der letzten Stunde“ bleibt wirksam.</div>` : b}
        <ha-input
          label="Zusätzliche Tage im Voraus"
          type="number"
          .value=${String(e.days_ahead ?? 0)}
          @input=${(i) => {
      const n = Number(i.target.value);
      this.setValue("days_ahead", Number.isFinite(n) ? Math.max(0, Math.min(6, Math.floor(n))) : 0);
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
          .computeLabel=${(i) => i?.name === "rolling_switch_mode" ? "Auf nächsten Tag springen" : i?.name}
          @value-changed=${(i) => {
      try {
        i?.stopPropagation?.();
        const n = (i?.detail?.value ?? {}).rolling_switch_mode ?? "midnight";
        this.setValue("rolling_switch_mode", n);
      } catch (n) {
        console.error("stundenplan-card editor: rolling_switch_mode change failed", n);
      }
    }}
        ></ha-form>
        ${(e.rolling_switch_mode ?? "midnight") === "fixed_time" ? c`
          <ha-input class="gridFull"
            label="Umschaltzeit (HH:MM)"
            .value=${e.rolling_switch_time ?? ""}
            @input=${(i) => this.onText(i, "rolling_switch_time")}
            hint="Beispiel: 15:00"
          ></ha-input>
        ` : c`<div class="infoBox slim gridFull">${(e.rolling_switch_mode ?? "midnight") === "after_last_lesson" ? "Der Sprung auf den nächsten Schultag folgt nach der letzten Endzeit aus deinem Plan." : "Der Sprung auf den nächsten Schultag folgt direkt ab Mitternacht."}</div>`}
      </div>
      <div class="hint">Ab dem Starttag werden die nächsten passenden Schultage angezeigt. Beim Blättern in andere Wochen beginnt die Ansicht am Montag.</div>
      ` : b}
      ${(e.view_mode ?? "week") === "week" ? c`
        <ha-form .hass=${this.hass}
          .data=${{ weekend_switch: e.weekend_switch ?? "off" }}
          .schema=${[{ name: "weekend_switch", selector: { select: { mode: "dropdown", options: [
      { value: "off", label: "Erst am Montag" },
      { value: "saturday", label: "Ab Samstag" },
      { value: "sunday", label: "Ab Sonntag" }
    ] } } }]}
          .computeLabel=${() => "Automatisch zur nächsten Woche"}
          @value-changed=${(i) => {
      i.stopPropagation(), this.setValue("weekend_switch", i.detail?.value?.weekend_switch ?? "off");
    }}
        ></ha-form>
        <div class="hint">Gilt in der Grundansicht (Wochenwahl 0). Manuelles Blättern hat Vorrang. Für datumsgenaue Suite-Daten wird Suite ab v0.4.0b3 benötigt. Fehlende Unterrichtsdaten bleiben leer.</div>
      ` : b}
    `);
  }
  render() {
    if (!this._config) return c``;
    const e = this._config;
    return c`
      <div class="wrap">
        <div class="editorBrand"><img src=${Rn} alt="" width="32" height="32"><span>Stundenplan Card</span></div>
        ${this.renderSection(
      "Allgemein",
      "general",
      c`
<div class="generalDivider first">Grunddaten</div>
            <div class="grid2">
              <ha-input label="Titel der Karte" .value=${e.title ?? ""} @input=${(i) => this.onText(i, "title")}></ha-input>

              <ha-input
                label="Schultage (CSV)"
                .value=${bs(e.days ?? [])}
                @input=${(i) => this.setValue("days", fs(i.target.value))}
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
                .computeLabel=${(i) => i?.name === "display_mode" ? "Ansichtsdichte" : i?.name}
                @value-changed=${(i) => {
        try {
          i?.stopPropagation?.();
          const n = (i?.detail?.value ?? {}).display_mode ?? "default";
          this.setValue("display_mode", n);
        } catch (n) {
          console.error("stundenplan-card editor: display_mode change failed", n);
        }
      }}
              ></ha-form>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Leere Endstunden ausblenden</div>
                  <div class="sub">Nur bis zur letzten belegten Stunde anzeigen.</div>
                </div>
                <ha-switch .checked=${G(e.trim_empty_rows, !1)} @change=${(i) => this.onToggle(i, "trim_empty_rows")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleiche Folgestunden verbinden</div>
                  <div class="sub">Identische Fächer ohne Pausenzeile zusammenfassen.</div>
                </div>
                <ha-switch .checked=${G(e.merge_double_lessons, !1)} @change=${(i) => this.onToggle(i, "merge_double_lessons")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleichmäßige Spaltenbreiten</div>
                  <div class="sub">Für mehrere gleich breite Karten untereinander.</div>
                </div>
                <ha-switch .checked=${G(e.equal_column_widths, !1)} @change=${(i) => this.onToggle(i, "equal_column_widths")}></ha-switch>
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
                .computeLabel=${(i) => i?.name === "tap_action_action" ? "Tap-Aktion" : i?.name}
                @value-changed=${(i) => {
        try {
          i?.stopPropagation?.();
          const n = (i?.detail?.value ?? {}).tap_action_action ?? "none";
          this.setValue("tap_action", { ...e.tap_action ?? {}, action: n });
        } catch (n) {
          console.error("stundenplan-card editor: tap_action change failed", n);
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
        ${(e.source_type ?? "manual") === "manual" ? this.renderSection("Manueller Stundenplan", "manual", this.renderManualRows()) : b}
        ${this.renderFilterSettings()}
        ${e.source_type === "family" ? this.renderSection("Fachnamen", "replacements", this._open.replacements ? this.renderSubjectAliases() : b) : this.renderDatedSettings("replace")}
        ${e.source_type === "family" ? b : this.renderDatedSettings()}
        ${this.renderHolidaySettings()}

        ${this.renderSection("Schrift & Abstände", "typography", c`
          <div class="hint">Alle Größen in Pixeln. Leere Felder verwenden die bisherigen Vorgaben der normalen oder kompakten Ansicht.</div>
          ${e.show_title !== !1 ? c`
            <div class="generalDivider first">Kartentitel</div>
            <div class="grid2">
              <ha-input label="Titelgröße normal (px)" type="number" min="10" max="40" step="1"
                placeholder="Standard: 20" .value=${String(e.title_font_size ?? 20)}
                @change=${(i) => {
      const n = i.target.value, s = n === "" ? 20 : Number(n);
      this.setValue("title_font_size", Number.isFinite(s) ? Math.max(10, Math.min(40, s)) : 20);
    }}></ha-input>
              ${this.renderTypographyInput(je.find(({ key: i }) => i === "font_size_title_compact"))}
              <ha-input class="gridFull" label="Titel-Schriftfamilie (optional)"
                .value=${e.title_font_family ?? ""}
                @input=${(i) => this.onText(i, "title_font_family")}></ha-input>
            </div>
          ` : b}
          <div class=${e.show_title !== !1 ? "generalDivider" : "generalDivider first"}>Kopfzeile & Tabelle</div>
          <div class="grid2">
            ${["header_table_gap", "font_size_header"].map((i) => this.renderTypographyInput(je.find((n) => n.key === i)))}
            <div class="hint gridFull">Der Abstand gilt unterhalb von Titel und Navigation: leer = bisheriger Abstand, 0 = kein zusätzlicher Abstand.</div>
          </div>
          <div class="generalDivider">Stunden & Inhalte</div>
          <div class="grid2">
            ${["font_size_time", "font_size_subject", "font_size_details", "row_height"].map((i) => this.renderTypographyInput(je.find((n) => n.key === i)))}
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
              ${e.show_time_column !== !1 ? this.renderToggle("highlight_current_time_text", "Aktuelle Zeit farbig anzeigen") : b}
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
              ${e.highlight_current_text ? this.renderConfigColor("Aktuelles Fach: Text", "highlight_current_text_color", "#ff1744") : b}
              ${e.highlight_current_time_text && e.show_time_column !== !1 ? this.renderConfigColor("Aktuelle Zeit: Text", "highlight_current_time_text_color", "#ff9100") : b}
            </div>
          `
    )}
        ${this.renderSection(
      "Hintergründe & Linien",
      "appearance",
      c`
        <div class="hint">Optional für transparente Dashboards. Zurücksetzen verwendet wieder Theme oder CSS-Vorgaben. Eigene Fachfarben und Highlights bleiben erhalten.</div>
        <div class="stack">
          ${Jt.map((i) => this.renderAppearanceColor(i))}
        </div>
      `
    )}
      </div>
    `;
  }
};
Wt.properties = {
  hass: {},
  _config: { state: !0 }
}, Wt.styles = Vi`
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
let ln = Wt;
ie([
  fe()
], ln.prototype, "_open", 2);
customElements.get("stundenplan-card") || customElements.define("stundenplan-card", Te);
customElements.get("stundenplan-card-editor") || customElements.define("stundenplan-card-editor", ln);
window.__STUNDENPLAN_CARD_VERSION = "v3.14.0";
console.info("Stundenplan Card loaded:", window.__STUNDENPLAN_CARD_VERSION);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "stundenplan-card",
  name: "Stundenplan Card",
  description: "Stundenplan Card v3.14.0 (marker: STUNDENPLAN_CARD_v3.14.0)",
  preview: !0
});
export {
  Te as StundenplanCard,
  ln as StundenplanCardEditor
};
