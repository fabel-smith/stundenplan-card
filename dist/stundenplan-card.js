var xi = Object.defineProperty;
var Si = (t, e, n) => e in t ? xi(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n;
var mn = (t, e, n) => Si(t, typeof e != "symbol" ? e + "" : e, n);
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
function D(t) {
  return !(t instanceof Date) || !Number.isFinite(t.getTime()) ? "" : `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
}
function ie(t) {
  if (typeof t != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return !1;
  const [e, n, i] = t.split("-").map(Number);
  return e >= 1900 && D(new Date(e, n - 1, i, 12)) === t;
}
function fn(t) {
  if (typeof t == "string")
    try {
      t = JSON.parse(t);
    } catch {
      return null;
    }
  return Array.isArray(t) ? t : null;
}
const Jt = (t) => String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de"), zt = (t) => typeof t == "string" && t.trim() && !/[\r\n]/.test(t), _n = (t) => typeof t == "string" && !/[;{}]/.test(t) ? t.trim() : "", ge = (t) => Array.isArray(t) ? t : typeof t == "string" ? t.split(/[,;\n]/).map((e) => e.trim()).filter(Boolean) : [], me = (t) => {
  const e = Jt(t), n = e.match(/^(\d+)\.\s*\d{1,2}:\d{2}(?::\d{2})?\s*[-\u2013\u2014]\s*\d{1,2}:\d{2}(?::\d{2})?$/);
  return n ? n[1] : e.replace(/\.$/, "");
}, Ae = (t) => (t?.action ?? "note") === "note" && t?.match === "period";
function Wn(t, e = D(/* @__PURE__ */ new Date())) {
  const n = [...new Set(ge(t?.dates ?? t?.date).filter(ie))].sort(), i = (o) => o.split("-").reverse().join("."), s = n.find((o) => o >= e), r = ge(t?.periods).map(me), a = n.length ? n.length === 1 ? i(n[0]) : `${n.length} Termine · ${s ? `nächster: ${i(s)} · ` : ""}letzter: ${i(n.at(-1))}` : "Datum noch auswählen";
  return {
    title: typeof t?.text == "string" && t.text.trim() || "Neuer Termin",
    detail: `${a}${r.length ? ` · ${r.join(", ")}${r.length === 1 ? ". Stunde" : ". Stunden"}` : ""}${t?.enabled === !1 ? " · inaktiv" : ""}`
  };
}
function Ai(t, e, n = D(/* @__PURE__ */ new Date())) {
  const i = /* @__PURE__ */ new Map();
  for (const s of t.filter(Ae)) for (const r of s.dates) {
    if (r < n) continue;
    const a = s.periods.filter((l) => !e.has(`${r}/${l}`));
    if (!a.length) continue;
    const o = { date: r, periods: a, text: s.text, color: s.color, background: s.background };
    i.set(JSON.stringify(o), o);
  }
  return [...i.values()].sort((s, r) => s.date.localeCompare(r.date) || s.periods[0].localeCompare(r.periods[0], "de", { numeric: !0 }));
}
function wt(t) {
  if (!t || typeof t != "object" || Array.isArray(t)) return "Eintrag muss ein Objekt sein.";
  if (t.enabled === !1) return "";
  const e = ge(t.dates ?? t.date);
  return !e.length || !e.every(ie) ? "Bitte gültige Termine als JJJJ-MM-TT angeben." : t.match != null && !["period", "subject"].includes(t.match) ? "Unbekannte Terminzuordnung." : !Ae(t) && !zt(t.subject) ? "Bitte das Fach für die Zuordnung angeben (eine Zeile)." : ["note", "replace"].includes(t.action ?? "note") ? zt(t.text) ? t.periods != null && !Array.isArray(t.periods) && typeof t.periods != "string" ? "Stunden bitte als Liste angeben." : ge(t.periods).every((n) => (typeof n == "string" || typeof n == "number") && zt(String(n))) ? Ae(t) && !ge(t.periods).length ? "Bitte mindestens eine Unterrichtsstunde angeben, z. B. 1 oder 2." : "" : "Ungültige Stundenbezeichnung." : "Bitte einen Hinweis oder neuen Fachnamen angeben (eine Zeile)." : "Unbekannte Aktion.";
}
function Pt(t, e) {
  const n = fn(t.dated_entries) ?? [], i = [];
  let s = [];
  if (t.dated_entries_entity) {
    const o = e?.states?.[t.dated_entries_entity];
    if (!o || ["unavailable", "unknown"].includes(o.state))
      i.push("Terminquelle nicht verfügbar; externe Termine werden nicht angewendet.");
    else {
      const l = fn(o.attributes?.[t.dated_entries_attribute || "entries"]);
      l ? s = l : i.push("Terminquelle enthält keine gültige Liste im gewählten Attribut.");
    }
  }
  let r = 0;
  const a = [...n, ...s].flatMap((o) => wt(o) ? (r++, []) : o.enabled === !1 ? [] : [{
    dates: ge(o.dates ?? o.date),
    subject: Jt(o.subject),
    periods: [...new Set(ge(o.periods).map(me))],
    match: Ae(o) ? "period" : "subject",
    action: o.action ?? "note",
    text: o.text.trim(),
    color: _n(o.color),
    background: _n(o.background)
  }]);
  return r && i.push(`${r} unvollständige oder ungültige Termine werden nicht angewendet.`), { entries: a, warnings: i };
}
function bn(t, e = D(/* @__PURE__ */ new Date())) {
  if (!ie(e) || wt({ ...t, enabled: !0 })) return !1;
  const n = ge(t?.dates ?? t?.date);
  return n.length > 0 && n.every((i) => i < e);
}
function ot(t, e, n, i, s) {
  const r = { text: String(t ?? ""), notes: [] }, a = D(i);
  if (!a || e?.break || !s.length) return r;
  const o = me(e?.cell_times?.[n]?.time || e?.time), l = /* @__PURE__ */ new Map(), d = (u) => l.set(JSON.stringify(u), u), p = (u) => ({
    text: u.text,
    ...u.color ? { color: u.color } : {},
    ...u.background ? { background: u.background } : {}
  });
  for (const u of s) Ae(u) && u.dates.includes(a) && u.periods.includes(o) && d(p(u));
  return r.text = r.text.split(/\r?\n\s*\r?\n/).map((u) => {
    const h = u.split(/\r?\n/), g = Jt(h[0]);
    if (!g || /^[-\u2013\u2014]+$/.test(g)) return u;
    const m = s.filter((v) => !Ae(v) && v.dates.includes(a) && v.subject === g && (!v.periods.length || v.periods.includes(o)));
    if (!m.length) return u;
    const x = /entfällt|fällt\s+aus|ausfall|abgesagt|cancel(?:led|ed)|vertretung|ersatz|verlegt|\bstatt\b|geändert/i.test(u), $ = [...new Set(m.filter((v) => v.action === "replace").map((v) => v.text))];
    !x && $.length === 1 && (h[0] = $[0]), !x && $.length > 1 && d({ text: "Widersprüchliche Fachwechsel: Original bleibt." });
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
function Di(t) {
  const e = t.split(",").map((n) => n.trim());
  return e.every((n) => /^[1-9][0-9]?$/.test(n) || /^[\p{L}][\p{L}\p{M}\p{N} _./&()+-]{0,63}$/u.test(n)) ? [...new Set(e.map(me))].sort((n, i) => n.localeCompare(i, "de", { numeric: !0 })) : null;
}
function Ci(t = /* @__PURE__ */ new Date()) {
  const e = new Date(t.getFullYear(), t.getMonth(), t.getDate()), n = new Date(e);
  return n.setDate(n.getDate() + 60), { start: e.toISOString(), end: n.toISOString(), first: D(e), last: D(n) };
}
function ji(t, e) {
  if (!Array.isArray(t)) throw new Error("Invalid calendar response");
  const n = /* @__PURE__ */ new Map();
  let i = 0;
  for (const s of t) {
    const r = s?.start?.date, a = s?.end?.date, o = typeof s?.summary == "string" ? s.summary.trim() : "", l = /^([^\r\n]+?)[ \t]*\[([^\[\]\r\n]+)\]$/.exec(o), d = l ? Di(l[2]) : null;
    if (!ie(r) || !ie(a) || s.start.dateTime || s.end.dateTime || Date.parse(a) - Date.parse(r) !== 864e5 || !l || !d || !l[1].trim()) {
      i++;
      continue;
    }
    if (r < e.first || r >= e.last) continue;
    const p = {
      date: r,
      match: "period",
      action: "note",
      text: l[1].trim(),
      periods: d
    };
    n.set(JSON.stringify(p), p);
  }
  return { entries: [...n.values()].sort((s, r) => s.date.localeCompare(r.date)), ignored: i };
}
class Hn {
  constructor(e, n = {}) {
    this.changed = e, this.parse = n.parse ?? ji, this.messages = n.messages ?? {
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
  async update(e, n, i = /* @__PURE__ */ new Date(), s = Ci(i)) {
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
      const p = new URLSearchParams({ start: s.start, end: s.end }), u = await Promise.race([
        e.callApi("GET", `calendars/${encodeURIComponent(n)}?${p}`),
        new Promise((g, m) => {
          d = setTimeout(() => m(new Error("Calendar timeout")), 2e4);
        })
      ]);
      if (l !== this.generation) return;
      const h = this.parse(u, s);
      this.entries = h.entries, this.ignored = h.ignored, this.warnings = [], this.next = i.getTime() + 5 * 6e4;
    } catch {
      if (l !== this.generation) return;
      this.entries = [], this.ignored = 0, this.warnings = [this.messages.failed], this.next = i.getTime() + 6e4;
    } finally {
      clearTimeout(d), l === this.generation && (this.pending = !1, this.changed());
    }
  }
}
const Un = [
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
], lt = (t) => t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
function Qe(t) {
  const e = Array.isArray(t) ? t : typeof t == "string" ? t.split(`
`) : [];
  return [...new Set(e.filter((n) => typeof n == "string" && n.trim() && n.length <= 200 && !/[\r\n]/.test(n.trim())).map(lt))].sort();
}
function Ei(t, e = /* @__PURE__ */ new Date()) {
  const n = t.map(D).filter(Boolean).sort(), i = n[0] || D(e), s = n.at(-1) || i, r = /* @__PURE__ */ new Date(`${i}T00:00:00`), a = /* @__PURE__ */ new Date(`${s}T00:00:00`);
  return a.setDate(a.getDate() + 1), { start: r.toISOString(), end: a.toISOString(), first: i, last: D(a) };
}
function Ti(t, e, n = []) {
  if (!Array.isArray(t)) throw new Error("Invalid holiday calendar response");
  const i = /* @__PURE__ */ new Set([...Un.map(lt), ...Qe(n)]), s = /* @__PURE__ */ new Map();
  let r = 0;
  for (const a of t) {
    const o = typeof a?.summary == "string" ? a.summary.trim() : "";
    if (!i.has(lt(o))) continue;
    const l = a?.start?.date, d = a?.end?.date;
    if (!ie(l) || !ie(d) || l >= d || a.start.dateTime || a.end.dateTime) {
      r++;
      continue;
    }
    if (l >= e.last || d <= e.first) continue;
    const p = { title: o, start: l, end: d };
    s.set(`${lt(o)}|${l}|${d}`, p);
  }
  return { entries: [...s.values()].sort((a, o) => a.start.localeCompare(o.start) || a.title.localeCompare(o.title)), ignored: r };
}
function Mi(t, e) {
  const n = D(e);
  return n ? t.filter((i) => i.start <= n && n < i.end) : [];
}
function zi(t) {
  const e = /* @__PURE__ */ new Date(`${t.end}T12:00:00`);
  e.setDate(e.getDate() - 1);
  const n = (s) => s.split("-").reverse().join("."), i = D(e);
  return t.start === i ? n(i) : `${n(t.start)} – ${n(i)}`;
}
class Fi extends Hn {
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
    return o !== this.titlesKey && (this.reset(), this.titlesKey = o), this.parse = (l, d) => Ti(l, d, a), super.update(e, n, r, Ei(i, r));
  }
}
function ve(t) {
  return String(t ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function yn(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}<>]/.test(e) && !/url\s*\(/i.test(e) && globalThis.CSS?.supports("color", e) ? e : "";
}
function Kn(t) {
  return Array.isArray(t) ? t.filter((e) => e && typeof e == "object").map((e) => ({
    subject: typeof e.subject == "string" ? e.subject.trim() : "",
    background: yn(e.background),
    color: yn(e.color)
  })) : [];
}
function Ri(t, e) {
  const n = String(t ?? "").trim().split(/\r?\n/, 1)[0], i = n.replace(/(?:\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)+$/u, "").trim();
  return e?.find((r) => r.subject && ve(r.subject) === ve(n)) ?? e?.find((r) => r.subject && ve(r.subject) === ve(i)) ?? null;
}
function wn(t, e) {
  const n = Ri(t, e);
  return (n?.background ? `background:${n.background};` : "") + (n?.color ? `color:${n.color};` : "");
}
const In = /(?<![\d:])((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?\s*[-\u2013\u2014]\s*((?:[01]?\d|2[0-3]):[0-5]\d)(?::[0-5]\d)?(?![\d:])/, vn = (t) => String(t ?? "").trim().replace(/^((?:[01]?\d|2[0-3]):[0-5]\d):[0-5]\d$/, "$1");
function Vn(t) {
  const e = String(t ?? "").match(In);
  return e ? { start: e[1], end: e[2] } : {};
}
function Wt(t, e, n) {
  const i = String(t ?? "").trim(), s = i.match(In);
  if (s) {
    const r = (i.slice(0, s.index) + i.slice(s.index + s[0].length)).trim(), a = `${s[1]}–${s[2]}`;
    return r ? { label: r, range: a } : { label: /\d:\d{2}:\d{2}/.test(s[0]) ? a : i, range: "" };
  }
  return { label: i, range: e && n ? `${vn(e)}–${vn(n)}` : "" };
}
function Jn(t, e, n) {
  const i = e?.source_type;
  if (i !== "entity" && i !== "sensor") return null;
  let s = i === "entity" ? e.source_entity_integration || e.source_entity : e.source_entity_legacy || e.source_entity;
  e.week_mode && e.week_mode !== "off" && (s = (n === "A" ? e.source_entity_a : n === "B" ? e.source_entity_b : null) || s);
  const r = t?.states?.[String(s ?? "").trim()];
  return !r || ["unavailable", "unknown"].includes(r.state) ? null : r.attributes ?? null;
}
function Bi(t, e, n) {
  const i = Jn(t, e, n), s = i?.meta;
  if (i?.provider !== "schulmanager" || s?.source_interface !== "get_schedule") return null;
  if (!Array.isArray(s.excluded_courses)) return { courses: null };
  const r = /* @__PURE__ */ new Set();
  return { courses: s.excluded_courses.flatMap((a) => !a || typeof a.id != "string" || !a.id.trim() || r.has(a.id) ? [] : (r.add(a.id), [{ id: a.id, label: typeof a.label == "string" && a.label.trim() ? a.label.trim() : `Kurs ${a.id}` }])) };
}
function Se(t) {
  const e = new Date(t);
  return e.setDate(e.getDate() - ((e.getDay() || 7) - 1)), D(e);
}
function Oi(t, e = /* @__PURE__ */ new Date()) {
  const n = e.getDay() || 7;
  return t === "saturday" && n >= 6 || t === "sunday" && n === 7 ? 1 : 0;
}
function Ft(t) {
  return JSON.stringify([!!t.break, t.time ?? "", t.start ?? "", t.end ?? ""]);
}
class Ln {
  constructor(e) {
    this.changed = e, this.reset();
  }
  reset() {
    this.generation = (this.generation ?? 0) + 1, this.key = "", this.pending = !1, this.next = 0, this.data = null, this.error = "";
  }
  async update(e, n, i, s = /* @__PURE__ */ new Date()) {
    const r = e?.states?.[n], a = [...new Set(i.filter(Boolean).map(D))].sort(), o = `${n}|${a.join(",")}|${r?.last_updated ?? ""}`;
    if (o !== this.key && (this.reset(), this.key = o, this.changed()), !r || ["unknown", "unavailable"].includes(r.state) || e.connected === !1) {
      (this.data || this.pending) && (this.reset(), this.key = o, this.changed());
      return;
    }
    if (!a.length || this.pending || s.getTime() < this.next) return;
    const l = this.generation;
    this.pending = !0;
    let d;
    try {
      const p = await Promise.race([
        e.callWS({
          type: "call_service",
          domain: "stundenplan24_week",
          service: "get_view",
          service_data: { entity_id: n, dates: a },
          return_response: !0
        }),
        new Promise((h, g) => {
          d = setTimeout(() => g(new Error("Timeout")), 15e3);
        })
      ]);
      if (l !== this.generation) return;
      const u = p?.response;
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
const at = (t) => typeof t == "string" ? t.trim() : "";
function ze(t, e) {
  return {
    attribute: at(e?.attribute) || at(t?.attribute) || "plan",
    time_key: at(e?.time_key) || at(t?.time_key) || "Stunde"
  };
}
function Zn(t) {
  if (typeof t != "string") return t;
  try {
    return JSON.parse(t);
  } catch {
    return null;
  }
}
function $n(t) {
  const e = String(t).trim().replace(/^(\d{4})(\d\d)(\d\d)$/, "$1-$2-$3");
  return ie(e) ? e : null;
}
function Ni(t, e, n, i) {
  const s = n?.meta ?? e.meta_ha ?? e.meta ?? Zn(e.meta_json) ?? {};
  if (s.no_plan === !0 || e.no_plan === !0) return { error: "Kein Wochenplan verfügbar." };
  const r = s.loaded_days ?? n?.loaded_days ?? e.loaded_days ?? s.days ?? n?.days ?? e.days, a = Array.isArray(r) ? r.map($n) : null;
  if (r != null && (!a || a.includes(null))) return { error: "Ungültige Datumsangaben im Wochenplan." };
  const o = String(t).trim().match(/^(?:KW\s*\d{1,2}\s*\((\d{4}-\d\d-\d\d)\)|(\d{4}-\d\d-\d\d))$/i), l = s.week_start ?? n?.week_start ?? e.week_start ?? o?.[1] ?? o?.[2], d = l != null ? $n(l) : a?.[0];
  if (l != null && !d || !d && /^KW\s*\d/i.test(t))
    return { error: "Wochenbeginn nicht eindeutig." };
  const p = Se(d ? /* @__PURE__ */ new Date(d + "T12:00:00") : i);
  if (a?.some((h) => Se(/* @__PURE__ */ new Date(h + "T12:00:00")) !== p))
    return { error: "Die Datumsangaben gehören nicht zur selben Woche." };
  const u = a ?? Array.from({ length: 7 }, (h, g) => {
    const m = /* @__PURE__ */ new Date(p + "T12:00:00");
    return m.setDate(m.getDate() + g), D(m);
  });
  return { week: p, loaded: u, warning: d ? "" : "Ohne Wochenangabe nur für die aktuelle Woche angezeigt." };
}
function Pi(t, e, n, i = /* @__PURE__ */ new Date()) {
  const s = t?.states?.[n.entity];
  if (!n.entity.startsWith("sensor.") || !s || ["unknown", "unavailable"].includes(s.state) || t?.connected === !1)
    return { error: "JSON-Sensor nicht verfügbar." };
  const r = s.attributes ?? {}, { attribute: a, time_key: o } = ze(e.family_json, n), l = Zn(r[a]), d = Array.isArray(l) ? l : l?.plan ?? l?.rows ?? l?.rows_table;
  if (!Array.isArray(d)) return { error: `Kein gültiger Plan im Attribut „${a}“.` };
  const { week: p, loaded: u, error: h, warning: g } = Ni(s.state, r, l, i);
  if (h) return { error: h };
  const m = [];
  for (const x of d) {
    if (!x || typeof x != "object" || Array.isArray(x))
      return { error: "Ungültige Zeile im Wochenplan." };
    const $ = x?.[o] ?? (x?.break === !0 ? x.time : null);
    if (!["string", "number"].includes(typeof $) || !String($).trim())
      return { error: `Zeitfeld „${o}“ fehlt oder ist leer.` };
    m.push({ ...x, time: String($).trim() });
  }
  return { data: { weeks: { [p]: m }, loaded_days: u }, warning: g };
}
const M = (t) => t === "family" || t === "family_json";
function Ht(t) {
  const e = Array.isArray(t) ? [...t] : [];
  for (; e.length < 2; ) e.push({});
  return e.map((n) => ({
    name: typeof n?.name == "string" ? n.name : "",
    entity: typeof n?.entity == "string" ? n.entity.trim() : "",
    ...typeof n?.attribute == "string" ? { attribute: n.attribute } : {},
    ...typeof n?.time_key == "string" ? { time_key: n.time_key } : {}
  }));
}
class Wi {
  constructor(e) {
    mn(this, "views", /* @__PURE__ */ new Map());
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
      this.views.has(r) || this.views.set(r, new Ln(this.changed)), this.views.get(r).update(e, r, i);
  }
}
const kn = (t) => String(t ?? "").trim().replace(/^(\d{1,2}:\d\d):\d\d$/, "$1").replace(/^(\d):/, "0$1:");
function qn(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const i of e.family_members)
    n.has(i.entity) || n.set(i.entity, Pi(t, e, i));
  return n;
}
function Hi(t, e, n, i) {
  const s = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = [], l = /* @__PURE__ */ new Set(), d = t.map(({ entity: u, name: h }, g) => {
    const m = h.trim() || "Kind " + (g + 1), x = n?.get(u), $ = l.has(u);
    l.add(u);
    const v = u ? $ ? "Wochensensor doppelt ausgewählt." : x ? x.error || (x.data ? "" : x.pending ? "Plan wird geladen." : "Keine Daten verfügbar.") : "Kein verfügbarer Suite-Wochensensor." : "Wochensensor auswählen.";
    return v ? a.add(m + ": " + v) : x.warning && a.add(m + ": " + x.warning), { label: m, data: v ? null : x.data, weeks: /* @__PURE__ */ new Map() };
  });
  for (const u of e) {
    const h = D(u), g = h ? u.getDay() || 7 : 0, m = g ? Se(u) : "", x = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"][g - 1];
    for (const $ of d) {
      const { label: v, data: w, weeks: C } = $, R = !!(h && w?.loaded_days.includes(h) && Array.isArray(w.weeks[m])), N = o.length;
      if (o.push({ label: v, date: u, loaded: R }), !R) {
        w && a.add(v + ": Für einzelne Tage fehlt der Plan.");
        continue;
      }
      C.has(m) || C.set(m, i(w.weeks[m]) ?? []);
      for (const _ of C.get(m)) {
        const y = g - 1, k = _.cell_times?.[y], A = k?.time || _.time, z = Vn(A), ae = kn(k?.start || z.start || _.start), oe = kn(k?.end || z.end || _.end), I = _.break ? "break" : me(Wt(A).label), j = ae + "-" + oe, X = JSON.stringify([I, j]), ee = _.cells?.[y] ?? "";
        if (ee && !_.break && /^\d+$/.test(I) && (r.has(I) && r.get(I) !== j && a.add("Abweichende Stundenzeiten werden in getrennten Zeilen angezeigt."), r.set(I, j)), s.has(X) || s.set(X, _.break ? { break: !0, time: A, start: ae, end: oe, label: _.label } : { time: A, start: ae, end: oe, cells: [], cell_styles: [], cell_details: {}, subject_changes: {} }), _.break || !ee) continue;
        const U = s.get(X);
        U.cells[N] = [U.cells[N], ee].filter(Boolean).join(`

`), U.cell_styles[N] = _.cell_styles?.[y] ?? U.cell_styles[N];
        for (const q of ["cell_details", "subject_changes"]) {
          const tt = _[q]?.[x];
          tt && (U[q][N] = [...U[q][N] ?? [], ...tt]);
        }
      }
    }
  }
  return { rows: [...s.values()].sort((u, h) => u.start.localeCompare(h.start) || u.time.localeCompare(h.time, "de", { numeric: !0 })), columns: o, warnings: [...a] };
}
function Ui(t) {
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
function Rt(t, e) {
  const n = (s) => s.replace(/\r/g, "").split(`
`).map((r) => r.trim()).filter(Boolean).join(`
`), i = e.filter((s) => n(s.text) === n(t));
  return i.length !== 1 ? null : i[0];
}
const Ki = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAABIcSURBVHhe7VtJcFzHeR5QMikRlIRZZFdycMpmypITH1yu8ikX2/Ill7gqp+SQQyLFcWkxRWKbGQwI7pscuXKwKZWocsUEKZKirEqUikkCmDdYZjADEAAlEtwXR9wJkgI5G4AZ/C/1/728v/u9AZXIpzhT9dXr9e/+v/d399/db0Kh///5f9Huse8+uz6XCCcze8IJpzecyPRGEMnBfZEuxJB4Jgf3R1KD+ymeHBL5mEbxwf0tGE8N9YryEpiP6d0qDetI2YnM/kin47Xlx34sT/1JDffqtvGZNNqgMi1xlDn0TjiVa4/15L5j6+n7PdN29Nvh7tzRaM+oG9t6wo1unnSjmybc6OYJN4bhLZNuTCK6ddKNKaj0rVMC28QTy0e3yDSCqmPFNytgO9ie2ZYBao/LnHKfle1pmaqPUlZsywk32p1zI+tHPwq3Hv2WrTf9wh39fxNZn69gw5HUoBvpykAUkRLPSGoQKA3jMqziXnjQQ/egqCPhybHK8fzUIMS6B712WZ5uQ7WD5Sw5Hrzyqk4kNSRe6oZ8qaWz70eG8tFE+oVoT8GN9Iy6kaTjVdIdUZ32Os8bUMqLsKyvOmLVM+UxoELdkgA7T8EmOQhdVt8kGSo9ujHvRnvy9XAi/Rek/FdajzZHEpnfRTeO+5T3CEDhJiE63yKKExKoqKHMEvmIIDIkUY3iZp+8NIVw0oHYlgm08HOhHueJUEs883Js2ycuvjnM9BNgCtad5orbZXmHWbqAV8dMN4eVnccR6x7yKf55wIkQOg/9fSicyDg48VBG0ivACTDGsRZoh+U8waHk+DqjlPTmBFWGt9sIOExoqNgEBKUxGASgzonMkVA47tyJ9mQDCdAVbUF23CKNxp1vOChIxYOIDmg7yFIIQcoGpUlErLkhuj7nhhODV0PhhFOOdA8bBIhZ06+oB9UpvyKBShj1GhFgppPiqi8N5TGFeT4OEZ9VcYvMQLR7xA3HndlQOJGuaAJ0gYCGlDBmtrxzQTDrSgWXIIHqMKXtMnZfNDhRbGjyYahk6XlsaQI4m54werIyIowTp5g8zXSLyABFeFx31keOJ9+nuFaUl/e370tHWd0jbgQJaEk6fgJkR4wJLaARXDUUsJPqDVO+XFF0g9QZqxMBb9mGku2X5Vkjf9NB/QwCEZDIzIbCkgBs6Eut/RB6/RiEXu+D0No+8aT4MRk/BqE1Mo7PNUc9GGWsdCVP5XO5FOZxVZ+307dollNhCbuvul3WX8xfcwweX9cP4SROgpKASDJTCaeG3eWt/fCjPSdge/9l2DlwGXb0BwPzvfglBpbed0lA1xHhnQNXSDaHSL8MO+36rB/b+xCeDKOt/wFQzl+/OwUrWvsAdW6JOw/QDyg/1ua48Y/Owx/KL/7v5+Gx9oywgKc60uU/3ph17zyco8zFeh0A6jBfq8Pcgo3akmnzC6IuyqjValIWQHW+BqXqApTn/ChJ8DCWxTrUn8U61Gt17BjGoDxf16jocA0qC166iRpUdb+EzJuzVfhKT9Z9qtOZDTW3p8vf3Flwi9UFaqBWr8N/XK7CrokSvHmiDG9OleDNqbIIU1w8fy7j/zwl8LOpMuyaLMG/XarCQr0uOr64CBuPXITntufgz3eNwrc+J/5sRw6+sS0HW45eIhkoq7xQX9x3rrq4Y0K09YbCpIjrtEkP1KeJEmAd7BfqhjreK83B6m2jbnNbeja0smOg8vzOgjtbnid2zt2fh9aRh9A1WoTufImQks/uAoNM50iOFmHtcBFO30UyASY+nYWmtX2won0AVsYdgc40PNmZpieiWabZWN42AMvW9cPUtQckq3BzHl4ffggp3geG9YixsngyYF5XvgTrRopw/r7QcebhHHx9W95d1Z6eDTV3pivP7xrTBJy4PQ/x0SJsGCvBRoVxFlZxO22sRHXas0UYvymGU//ZGfhS2wCEA5YhvZwpPyMgH4lzzt8lWUPX5qAjJ/sl296EUOHxMoU1WB7W6cgW4ZM7jICto5KAeLry/Bvj7mxFZH58Zx4So0Wfcj4oAlgjqqGJW0JW+vxdUsImgDwxToD2370yWOeJ9gEYvCAIGL4+B505r1+koIROU4oH5MVzRTg5I/qF893Xto66zYYFMAKwsGEBNpQFWMprAm4LWc6Fe/BEh0eA7TqbHp1pEbhWIwFDF+8FEtAIn4+AKnx9e95d1Zl+EGruSJef31UwCRgNECzZ1eEA5TcUTAKUBWillamrTRdTWO0PFBGY/0RbPwxeEAQMBRDAFQzsJysTz5UMAr6GcwCtAp1O+TkkgOaARTkEGgi2xpZBQIERoIbAOY8AscNUfn+QBZggApYYApwE2/SNMrKv+FJPsSGAk2BzOxGQrngEAJwgCxBDIGgY8LevCUDlx0rQUygSAcclATiBeXOAUMpWVJs+34ApAjoGYFAOgZHr80QA71Mjcw8CHwJiFSgwAtgyiCy1jhShR75R4w2zMCqLWK+QF1g79BCm1BxgDQFbSZOEBgTIITCIq0DWPwQepThig3wxaN2CgKqwADEEuAUsosMBe06VIZlDPwCVk+tpvgjdBYQM54uQyhfJX1CIZx/C7k/KUJReXN/ZGXhsXZ+1v7csga0KuIPUq0NXhjZnahnEzqN/gr4GtWe13TWKfkhJP7GceJagM1uEtpEiXJkV/on2AxQBnh+wSC5nrVaHW6U63FQos3DJypO4Qc8a1VVu6+W7ZYh1ORB69Qg5RE3rvF1h07p+AQyrNIbQa0fhj9Zn4Or9ivZQ+z+twtsnS7Bnumzg3ekKi2O4Au9Ml+EdelZg98kyjFyfI48SZZkWgH6ARQD+0DcvVuahhKjKZ1CchStzwsRgcRHqch8wcukevHL4zOIrh0/DqwofnIHXPjhDTxE/TfHX6HkaXnn/NGD50SufkQyUJfYVi18I9RpaJhKgJsH0bGhVZ7ryzTeUH7BIG4eXD5+Br27Kwp9u9bAan9tyJmQa5iG+unEIfnxoGkpzYiOkSPgiv3q9RsDNzJ1yjSZpHA70nFkQUHGWZ+OzSk1bJhFAfoCDBDhlIkBOgr89PQOhNf3ko69KOLAq7sBTCURGYxUC8xVkueZ4msz9w49viN4v1uHsvQU4cL4CB85X4eAFgUZhnoZ1zt6bF51eXITrxRpsHi/RSoCrFAKX62S+RJ6rAIZFHGd9BZzUd02W4X5VzE0zRSSgoAmoPMf2Au9N3oSm1gH/wShdRojT1kbAyS209hj869g1knW3XKPVpD1XlB21oTpuApVry4pVZaYszBb3ArjPoFmf+/wSm8fLBL4n0KvAWIlIUHsB8gOQgHhmNrQqnqnyvcChqZu0C/MRwGBcShjurQPL1vVB7/h1koW7r8Sj3GrWSR7GJRbf3oX7Yps+fF246NrxMeApjlai05k8tJyTM2oVQFcYLQAJSGTYHCAIeKx1wKe0D/w8Xi9xGZrB90oCLt6fp+UoiACugJ1HnS4UibyLnykChCfoV14RIMJIgCaB+QmCAM8RWr1jTFmAI3aDcggQAW2fgwADnIBj2gI0AQW/go8kYKwkCFAWcM0igLnBxlsPIAHlib2A5wcQAWQBOAn+zBoCrWwIBO7cGAwnR1hA73FFwEJjAgJM2SYAnZpL0gJwHce5wajDXWGLAJ6/cUwMp1PWEGjuSD+gZZDvBg8+kgAZNu7yvfN4TgB2Hr3FwCEQQISPgLxHAA4BmgPUW21AgJgITfn49O0FkABaBcgR8vYCxiRobFUD3r4Ev80hAtQQkAQohRoRwTvMsRQBthUos9cEGBZgEyA8QbEM4hzADkTQAtBFRZ/dVjTGrMDb4HhXWkQArgJqCDACbNhvLpiAokmAGgKyHleaP4PkGZNgcQ5WK0fIPhHSQ0AeYNgkEOxhwZZCJGCfJmC+IQGahAYdRuCGTE+CuAwiAayeUFas/48iwB4CNAl24IkQ7QY9R0hPgksRIK3AT4BjDIEL0g8gZQM6ZZPB42IL+5Bk4E9bgE2chHKEjAlQhlEe9kNNgtoR6nQeeEPAJiBo3Bt7em/c6yGRdOgebq/0BGerNTqXb88+1O4pubIMGOdpuHXFOB5jbz9eggfkvspVoKEf4H/7tnWh56mXQXSFcTNEFmBNgjQE2rgr7BHhXw1MJyicTJMrrCwA/fjbpRpkrs5B+uocONfUc56AYYF5SFOeSBuQuFXyNjBoAUiiZ+p+56cRATQEGAH6VLiTjsVxL2CtAnIvsPQQYCRoa8AhcEx7gr+f3aBHAA4BTsDm4xI2AVa84RyAl6OrEtITNBwhkwC93ltrvw2xDDILAIBfFa7D934xCT/YPQE/fGtSYDdigvDCLyfgBXyq+O4J+MEvJ+D7vzgOvWNKTjABWyzludI6LOeURM47FFV+gD4Vtl1hcwh4X2WZHzE2IsDbC5y6WYTlHWloWjcAy9vTsEICwx4G6BqMniyOJ0RPdgzAmVtFkqX8AFvZIPC5QU2qxhyAFkC7QSSA7gWsZVASoCY4wwq48na+RUDf2bvwOLsaU/XVkklpWoZHogKSoc4EDT+ggcJ2nK8sRIC8syQ/gPYCjZbBtrSwAD7rEwFKCevty+0xdhq/xFBDwHc1xu4ExKrBrsgUOZKglqRDddWpsN4L+JwgNvFZb99HAHOEaAjQKqD2Ag1XAf/9nUkC6zwdiHgWIAgQn6Twb3nMMwRmGZyAhAP41Qq/GMEhQD5Dozduk8EIEKuA0NG7GlOHotZ5gJoEuXKig1x5660xApQrLG6G+oUFsA2TOkOwCeCgu8GOdMO7wUe9dRX3CLAPRKQfgN8H0DJoE4Dn976OmeNema8ybVTUbwFiCBgyZP1AZ4vkBlyOyvMAToAKUzwgTe0YbQLID1DbYXsOODh1Q+wG7TfkGwJsE8QtgHmCeDu8Qt4Oa+WMydQPdXHiI0CdCFlv3SDAJoSlCT/AdIWb0RVeqQhQq8DkDZrJlybAfPP60lPtBqUFOOfxejwtiQpS1kzXRKohQLfDYg7ASdA7ETIPPrmiQUMCIS5HGQHaFcZJEO8G+TIYZAEadroiQKRxT9C7Hmf1JZHKYpQcERfAOBKwghGAQ2CpvYBWNijeYBUQBHSI7fADScD+iRu0lPlnak9hNYkpa9Bl8BpszTH4Vf4qyaK7Qbmz5Mrrt6/+n6AtQMkReY+v6wPn3AzJok9kssIRUkppc2dvWoMRgWXw8xr9iYw8D2huFwQUv8EsYOrqLJlt6Kf4taX4AlPc6+FdHoa9+zwRZ/d5Pz1KnR7/r1mSdWmmTJ+64j0fHpejZS1TZbVcmS6hZb16BGLJNPzubplknbk7T/cCOAz0/YHcQRoXIdalCALvGPBc4mZRXozQZoi+EPks1BJPX4lsGHXP3xYuJ/5+e/oO/PjgNOEnh6bhJ++f9nCIhd8/Df+E8UP4nIaXDpyCj07eIhlqI4Se3IsHpuHFA6fgHw+KMi8dmIaXKCzjKnxwmsr8w3un4MX3TkFGmj/JWqzD5O15OHyhAh9eRFThw0tV+I188vBvMH5RxD+4WIXDF6twjg5WRJ9O3ngIT68fdZ9JDJ4NxZKDv16WHHfxM1JqjC4Qv9hP3Ofh3eDvQVYNP5QU8oQC/3uol7LhyEVo6qJ/jOxGAr7zdCrnfrkn6yIz9MOPHOXlJgE7ERR+FKjzGBYXnF6Yl7HiNmp45d6ojJSry/J0s5y69cZvF6Pdw+7TyWE3nMiK/xDGEpldT27+xF29LefiBub/6u8/p+/An2wagZWbPnajifQm/tfBpmdTmd7mjSfclams+1d7pmDXwBV4O3cVdmc/hbeyV2H3yKeEt+STIPOwHD6pHKV55Shd5msZsiyVY2EtU5Vn8OR74SAIGWbZHf1X4C/fnoAnEyNuc8+UG00MvsuV179YamhtOJW9uTw55jYlEAW3KZF3Q/hMFsQT43FMy7uhZJ7Sl3VhXp7yCJjOwqGkqE9IFNxlWIfkybKUh+VHqQ7mYTmv3phXBp9dTJ4EyezCcgLLSIeC2xTPu03xgru8a8wNp0auRZNDL9t6G7+n4n3RaFf276Kp4X+JJJzeSDy9l5B0eluSzj78M3Uk0b8/khjojSSdfRqJ9P6WeHof1UFQelphLyLWRWUxr5fS6I/SKo7hAQlsV9anfNG+QkzU99rS7Tm9sa7MXi8tvTeSyPw63DXy83BX9m+fWeO02Pr+wf/+G2wTareFRB0eAAAAAElFTkSuQmCC";
function Qn(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of Array.isArray(t) ? t : []) {
    const i = typeof n?.subject == "string" ? n.subject.trim() : "", s = typeof n?.name == "string" ? n.name.trim() : "";
    i && s && !/[\r\n]/.test(i + s) && e.set(ve(i), { subject: i, name: s });
  }
  return [...e.values()];
}
function Ii(t, e, n = "") {
  if (!t) return t;
  const i = typeof n == "string" && !/[\r\n]/.test(n) ? n.trim() : "";
  if (!e?.length && !i) return t;
  const [, s, r, a] = /^(Entfällt:\s*)?(.+?)((?:\s*\(geändert\)|\s*[❌🔁🚪📝⚠✗↔]\uFE0F?)*)$/iu.exec(t) ?? [];
  if (!r) return t;
  const o = e?.find((d) => ve(d.subject) === ve(r)), l = o ? o.name : i;
  return l ? (s || "") + l + a : t;
}
const ct = globalThis, Lt = ct.ShadowRoot && (ct.ShadyCSS === void 0 || ct.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, Zt = /* @__PURE__ */ Symbol(), xn = /* @__PURE__ */ new WeakMap();
let Gn = class {
  constructor(t, e, n) {
    if (this._$cssResult$ = !0, n !== Zt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if (Lt && t === void 0) {
      const n = e !== void 0 && e.length === 1;
      n && (t = xn.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), n && xn.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const Vi = (t) => new Gn(typeof t == "string" ? t : t + "", void 0, Zt), Yn = (t, ...e) => {
  const n = t.length === 1 ? t[0] : e.reduce((i, s, r) => i + ((a) => {
    if (a._$cssResult$ === !0) return a.cssText;
    if (typeof a == "number") return a;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + a + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(s) + t[r + 1], t[0]);
  return new Gn(n, t, Zt);
}, Ji = (t, e) => {
  if (Lt) t.adoptedStyleSheets = e.map((n) => n instanceof CSSStyleSheet ? n : n.styleSheet);
  else for (const n of e) {
    const i = document.createElement("style"), s = ct.litNonce;
    s !== void 0 && i.setAttribute("nonce", s), i.textContent = n.cssText, t.appendChild(i);
  }
}, Sn = Lt ? (t) => t : (t) => t instanceof CSSStyleSheet ? ((e) => {
  let n = "";
  for (const i of e.cssRules) n += i.cssText;
  return Vi(n);
})(t) : t, { is: Li, defineProperty: Zi, getOwnPropertyDescriptor: qi, getOwnPropertyNames: Qi, getOwnPropertySymbols: Gi, getPrototypeOf: Yi } = Object, fe = globalThis, An = fe.trustedTypes, Xi = An ? An.emptyScript : "", es = fe.reactiveElementPolyfillSupport, Je = (t, e) => t, vt = { toAttribute(t, e) {
  switch (e) {
    case Boolean:
      t = t ? Xi : null;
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
} }, qt = (t, e) => !Li(t, e), Dn = { attribute: !0, type: String, converter: vt, reflect: !1, useDefault: !1, hasChanged: qt };
Symbol.metadata ?? (Symbol.metadata = /* @__PURE__ */ Symbol("metadata")), fe.litPropertyMetadata ?? (fe.litPropertyMetadata = /* @__PURE__ */ new WeakMap());
let Te = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ?? (this.l = [])).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Dn) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const n = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(t, n, e);
      i !== void 0 && Zi(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, n) {
    const { get: i, set: s } = qi(this.prototype, t) ?? { get() {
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
    return this.elementProperties.get(t) ?? Dn;
  }
  static _$Ei() {
    if (this.hasOwnProperty(Je("elementProperties"))) return;
    const t = Yi(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(Je("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(Je("properties"))) {
      const e = this.properties, n = [...Qi(e), ...Gi(e)];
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
      for (const i of n) e.unshift(Sn(i));
    } else t !== void 0 && e.push(Sn(t));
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
    return Ji(t, this.constructor.elementStyles), t;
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
      const s = (n.converter?.toAttribute !== void 0 ? n.converter : vt).toAttribute(e, n.type);
      this._$Em = t, s == null ? this.removeAttribute(i) : this.setAttribute(i, s), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const n = this.constructor, i = n._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const s = n.getPropertyOptions(i), r = typeof s.converter == "function" ? { fromAttribute: s.converter } : s.converter?.fromAttribute !== void 0 ? s.converter : vt;
      this._$Em = i;
      const a = r.fromAttribute(e, s.type);
      this[i] = a ?? this._$Ej?.get(i) ?? a, this._$Em = null;
    }
  }
  requestUpdate(t, e, n, i = !1, s) {
    if (t !== void 0) {
      const r = this.constructor;
      if (i === !1 && (s = this[t]), n ?? (n = r.getPropertyOptions(t)), !((n.hasChanged ?? qt)(s, e) || n.useDefault && n.reflect && s === this._$Ej?.get(t) && !this.hasAttribute(r._$Eu(t, n)))) return;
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
Te.elementStyles = [], Te.shadowRootOptions = { mode: "open" }, Te[Je("elementProperties")] = /* @__PURE__ */ new Map(), Te[Je("finalized")] = /* @__PURE__ */ new Map(), es?.({ ReactiveElement: Te }), (fe.reactiveElementVersions ?? (fe.reactiveElementVersions = [])).push("2.1.2");
const Le = globalThis, Cn = (t) => t, $t = Le.trustedTypes, jn = $t ? $t.createPolicy("lit-html", { createHTML: (t) => t }) : void 0, Xn = "$lit$", pe = `lit$${Math.random().toFixed(9).slice(2)}$`, ei = "?" + pe, ts = `<${ei}>`, De = document, Ge = () => De.createComment(""), Ye = (t) => t === null || typeof t != "object" && typeof t != "function", Qt = Array.isArray, ns = (t) => Qt(t) || typeof t?.[Symbol.iterator] == "function", Bt = `[ 	
\f\r]`, Ie = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, En = /-->/g, Tn = />/g, we = RegExp(`>|${Bt}(?:([^\\s"'>=/]+)(${Bt}*=${Bt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Mn = /'/g, zn = /"/g, ti = /^(?:script|style|textarea|title)$/i, is = (t) => (e, ...n) => ({ _$litType$: t, strings: e, values: n }), c = is(1), Oe = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Fn = /* @__PURE__ */ new WeakMap(), $e = De.createTreeWalker(De, 129);
function ni(t, e) {
  if (!Qt(t) || !t.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return jn !== void 0 ? jn.createHTML(e) : e;
}
const ss = (t, e) => {
  const n = t.length - 1, i = [];
  let s, r = e === 2 ? "<svg>" : e === 3 ? "<math>" : "", a = Ie;
  for (let o = 0; o < n; o++) {
    const l = t[o];
    let d, p, u = -1, h = 0;
    for (; h < l.length && (a.lastIndex = h, p = a.exec(l), p !== null); ) h = a.lastIndex, a === Ie ? p[1] === "!--" ? a = En : p[1] !== void 0 ? a = Tn : p[2] !== void 0 ? (ti.test(p[2]) && (s = RegExp("</" + p[2], "g")), a = we) : p[3] !== void 0 && (a = we) : a === we ? p[0] === ">" ? (a = s ?? Ie, u = -1) : p[1] === void 0 ? u = -2 : (u = a.lastIndex - p[2].length, d = p[1], a = p[3] === void 0 ? we : p[3] === '"' ? zn : Mn) : a === zn || a === Mn ? a = we : a === En || a === Tn ? a = Ie : (a = we, s = void 0);
    const g = a === we && t[o + 1].startsWith("/>") ? " " : "";
    r += a === Ie ? l + ts : u >= 0 ? (i.push(d), l.slice(0, u) + Xn + l.slice(u) + pe + g) : l + pe + (u === -2 ? o : g);
  }
  return [ni(t, r + (t[n] || "<?>") + (e === 2 ? "</svg>" : e === 3 ? "</math>" : "")), i];
};
class Xe {
  constructor({ strings: e, _$litType$: n }, i) {
    let s;
    this.parts = [];
    let r = 0, a = 0;
    const o = e.length - 1, l = this.parts, [d, p] = ss(e, n);
    if (this.el = Xe.createElement(d, i), $e.currentNode = this.el.content, n === 2 || n === 3) {
      const u = this.el.content.firstChild;
      u.replaceWith(...u.childNodes);
    }
    for (; (s = $e.nextNode()) !== null && l.length < o; ) {
      if (s.nodeType === 1) {
        if (s.hasAttributes()) for (const u of s.getAttributeNames()) if (u.endsWith(Xn)) {
          const h = p[a++], g = s.getAttribute(u).split(pe), m = /([.?@])?(.*)/.exec(h);
          l.push({ type: 1, index: r, name: m[2], strings: g, ctor: m[1] === "." ? as : m[1] === "?" ? os : m[1] === "@" ? ls : kt }), s.removeAttribute(u);
        } else u.startsWith(pe) && (l.push({ type: 6, index: r }), s.removeAttribute(u));
        if (ti.test(s.tagName)) {
          const u = s.textContent.split(pe), h = u.length - 1;
          if (h > 0) {
            s.textContent = $t ? $t.emptyScript : "";
            for (let g = 0; g < h; g++) s.append(u[g], Ge()), $e.nextNode(), l.push({ type: 2, index: ++r });
            s.append(u[h], Ge());
          }
        }
      } else if (s.nodeType === 8) if (s.data === ei) l.push({ type: 2, index: r });
      else {
        let u = -1;
        for (; (u = s.data.indexOf(pe, u + 1)) !== -1; ) l.push({ type: 7, index: r }), u += pe.length - 1;
      }
      r++;
    }
  }
  static createElement(e, n) {
    const i = De.createElement("template");
    return i.innerHTML = e, i;
  }
}
function Ne(t, e, n = t, i) {
  if (e === Oe) return e;
  let s = i !== void 0 ? n._$Co?.[i] : n._$Cl;
  const r = Ye(e) ? void 0 : e._$litDirective$;
  return s?.constructor !== r && (s?._$AO?.(!1), r === void 0 ? s = void 0 : (s = new r(t), s._$AT(t, n, i)), i !== void 0 ? (n._$Co ?? (n._$Co = []))[i] = s : n._$Cl = s), s !== void 0 && (e = Ne(t, s._$AS(t, e.values), s, i)), e;
}
class rs {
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
    $e.currentNode = s;
    let r = $e.nextNode(), a = 0, o = 0, l = i[0];
    for (; l !== void 0; ) {
      if (a === l.index) {
        let d;
        l.type === 2 ? d = new et(r, r.nextSibling, this, e) : l.type === 1 ? d = new l.ctor(r, l.name, l.strings, this, e) : l.type === 6 && (d = new cs(r, this, e)), this._$AV.push(d), l = i[++o];
      }
      a !== l?.index && (r = $e.nextNode(), a++);
    }
    return $e.currentNode = De, s;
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
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = e, this._$AB = n, this._$AM = i, this.options = s, this._$Cv = s?.isConnected ?? !0;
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
    e = Ne(this, e, n), Ye(e) ? e === f || e == null || e === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : e !== this._$AH && e !== Oe && this._(e) : e._$litType$ !== void 0 ? this.$(e) : e.nodeType !== void 0 ? this.T(e) : ns(e) ? this.k(e) : this._(e);
  }
  O(e) {
    return this._$AA.parentNode.insertBefore(e, this._$AB);
  }
  T(e) {
    this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
  }
  _(e) {
    this._$AH !== f && Ye(this._$AH) ? this._$AA.nextSibling.data = e : this.T(De.createTextNode(e)), this._$AH = e;
  }
  $(e) {
    const { values: n, _$litType$: i } = e, s = typeof i == "number" ? this._$AC(e) : (i.el === void 0 && (i.el = Xe.createElement(ni(i.h, i.h[0]), this.options)), i);
    if (this._$AH?._$AD === s) this._$AH.p(n);
    else {
      const r = new rs(s, this), a = r.u(this.options);
      r.p(n), this.T(a), this._$AH = r;
    }
  }
  _$AC(e) {
    let n = Fn.get(e.strings);
    return n === void 0 && Fn.set(e.strings, n = new Xe(e)), n;
  }
  k(e) {
    Qt(this._$AH) || (this._$AH = [], this._$AR());
    const n = this._$AH;
    let i, s = 0;
    for (const r of e) s === n.length ? n.push(i = new et(this.O(Ge()), this.O(Ge()), this, this.options)) : i = n[s], i._$AI(r), s++;
    s < n.length && (this._$AR(i && i._$AB.nextSibling, s), n.length = s);
  }
  _$AR(e = this._$AA.nextSibling, n) {
    for (this._$AP?.(!1, !0, n); e !== this._$AB; ) {
      const i = Cn(e).nextSibling;
      Cn(e).remove(), e = i;
    }
  }
  setConnected(e) {
    this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
  }
}
class kt {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(e, n, i, s, r) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = e, this.name = n, this._$AM = s, this.options = r, i.length > 2 || i[0] !== "" || i[1] !== "" ? (this._$AH = Array(i.length - 1).fill(new String()), this.strings = i) : this._$AH = f;
  }
  _$AI(e, n = this, i, s) {
    const r = this.strings;
    let a = !1;
    if (r === void 0) e = Ne(this, e, n, 0), a = !Ye(e) || e !== this._$AH && e !== Oe, a && (this._$AH = e);
    else {
      const o = e;
      let l, d;
      for (e = r[0], l = 0; l < r.length - 1; l++) d = Ne(this, o[i + l], n, l), d === Oe && (d = this._$AH[l]), a || (a = !Ye(d) || d !== this._$AH[l]), d === f ? e = f : e !== f && (e += (d ?? "") + r[l + 1]), this._$AH[l] = d;
    }
    a && !s && this.j(e);
  }
  j(e) {
    e === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
  }
}
class as extends kt {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(e) {
    this.element[this.name] = e === f ? void 0 : e;
  }
}
class os extends kt {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(e) {
    this.element.toggleAttribute(this.name, !!e && e !== f);
  }
}
class ls extends kt {
  constructor(e, n, i, s, r) {
    super(e, n, i, s, r), this.type = 5;
  }
  _$AI(e, n = this) {
    if ((e = Ne(this, e, n, 0) ?? f) === Oe) return;
    const i = this._$AH, s = e === f && i !== f || e.capture !== i.capture || e.once !== i.once || e.passive !== i.passive, r = e !== f && (i === f || s);
    s && this.element.removeEventListener(this.name, this, i), r && this.element.addEventListener(this.name, this, e), this._$AH = e;
  }
  handleEvent(e) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
  }
}
class cs {
  constructor(e, n, i) {
    this.element = e, this.type = 6, this._$AN = void 0, this._$AM = n, this.options = i;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(e) {
    Ne(this, e);
  }
}
const ds = Le.litHtmlPolyfillSupport;
ds?.(Xe, et), (Le.litHtmlVersions ?? (Le.litHtmlVersions = [])).push("3.3.2");
const us = (t, e, n) => {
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
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = us(n, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return Oe;
  }
}
Re._$litElement$ = !0, Re.finalized = !0, Ze.litElementHydrateSupport?.({ LitElement: Re });
const hs = Ze.litElementPolyfillSupport;
hs?.({ LitElement: Re });
(Ze.litElementVersions ?? (Ze.litElementVersions = [])).push("4.2.2");
const ps = { attribute: !0, type: String, converter: vt, reflect: !1, hasChanged: qt }, gs = (t = ps, e, n) => {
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
function ii(t) {
  return (e, n) => typeof n == "object" ? gs(t, e, n) : ((i, s, r) => {
    const a = s.hasOwnProperty(r);
    return s.constructor.createProperty(r, i), a ? Object.getOwnPropertyDescriptor(s, r) : void 0;
  })(t, e, n);
}
function _e(t) {
  return ii({ ...t, state: !0, attribute: !1 });
}
var ms = Object.defineProperty, fs = Object.getOwnPropertyDescriptor, si = (t) => {
  throw TypeError(t);
}, se = (t, e, n, i) => {
  for (var s = i > 1 ? void 0 : i ? fs(e, n) : e, r = t.length - 1, a; r >= 0; r--)
    (a = t[r]) && (s = (i ? a(e, n, s) : a(s)) || s);
  return i && s && ms(e, n, s), s;
}, ri = (t, e, n) => e.has(t) || si("Cannot " + n), de = (t, e, n) => (ri(t, e, "read from private field"), n ? n.call(t) : e.get(t)), ue = (t, e, n) => e.has(t) ? si("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, n), he = (t, e, n, i) => (ri(t, e, "write to private field"), e.set(t, n), n), dt, ut, ht, pt, gt, mt, ft, _t;
function F(t) {
  return !!t && t.break === !0;
}
function xt(t) {
  return Math.min(1, Math.max(0, t));
}
function Gt(t) {
  if (!t) return null;
  const e = t.replace("#", "").trim();
  if (e.length !== 6) return null;
  const n = parseInt(e.slice(0, 2), 16), i = parseInt(e.slice(2, 4), 16), s = parseInt(e.slice(4, 6), 16);
  return [n, i, s].some((r) => Number.isNaN(r)) ? null : { r: n, g: i, b: s };
}
function Yt(t) {
  if (!t || typeof t != "object") return null;
  const e = {};
  return typeof t.bg == "string" && t.bg.trim() && (e.bg = t.bg.trim()), typeof t.color == "string" && t.color.trim() && (e.color = t.color.trim()), typeof t.border == "string" && t.border.trim() && (e.border = t.border.trim()), typeof t.bg_alpha == "number" && !Number.isNaN(t.bg_alpha) && (e.bg_alpha = xt(t.bg_alpha)), Object.keys(e).length ? e : null;
}
function Rn(t, e) {
  return (Array.isArray(t) ? t : []).map((n) => {
    if (F(n))
      return { break: !0, time: (n.time ?? "").toString(), label: (n.label ?? "Pause").toString() };
    const i = Array.isArray(n?.cells) ? n.cells : [], s = Array.from({ length: e.length }, (g, m) => (i[m] ?? "").toString()), r = Array.isArray(n?.cell_styles) ? n.cell_styles : [], a = Array.from({ length: e.length }, (g, m) => Yt(r[m])), o = Array.isArray(n?.cell_times) ? Array.from({ length: e.length }, (g, m) => oi(n.cell_times[m])) : [], l = (n?.time ?? "").toString(), d = Be(l), p = (n?.start ?? "").toString().trim(), u = (n?.end ?? "").toString().trim(), h = {
      time: l,
      start: p || d.start || void 0,
      end: u || d.end || void 0,
      cells: s
    };
    return h.subject_changes = ci(n?.subject_changes), a.some((g) => !!g) && (h.cell_styles = a), o.some((g) => !!g) && (h.cell_times = o), h;
  });
}
function ai(t) {
  if (!t?.bg) return null;
  const e = t.bg.trim();
  if (e.startsWith("rgba(") || e.startsWith("rgb(") || e.startsWith("var(")) return e;
  const n = Gt(e);
  if (!n) return e;
  const i = typeof t.bg_alpha == "number" ? xt(t.bg_alpha) : 0.18;
  return `rgba(${n.r}, ${n.g}, ${n.b}, ${i})`;
}
function Ot(t, e = "#2196f3", n = 1) {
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
    alpha: r[4] == null ? 1 : xt(Number(r[4]))
  } : { hex: e, alpha: n };
}
function _s(t, e) {
  const n = [], i = ai(t);
  return i && n.push(`background:${i}`), t?.color && n.push(`color:${t.color}`), n.push(`border:${t?.border ?? e}`), n.join(";") + ";";
}
function Bn(t, e) {
  const n = (t ?? "").toString().trim();
  if (!n) return `rgba(0,0,0,${e})`;
  if (n.startsWith("rgba(") || n.startsWith("rgb(") || n.startsWith("var(")) return n;
  if (n.startsWith("#")) {
    const i = Gt(n);
    return i ? `rgba(${i.r}, ${i.g}, ${i.b}, ${xt(e)})` : n;
  }
  return n;
}
function Be(t) {
  return Vn(t);
}
function oi(t) {
  if (t == null) return null;
  if (typeof t == "string") {
    const r = t.trim(), a = Be(r);
    return r ? { time: r, start: a.start, end: a.end } : null;
  }
  if (typeof t != "object") return null;
  const e = (t.time ?? "").toString().trim(), n = Be(e), i = (t.start ?? "").toString().trim() || n.start, s = (t.end ?? "").toString().trim() || n.end;
  return e || i || s ? { time: e || (i && s ? `${i}-${s}` : ""), start: i || void 0, end: s || void 0 } : null;
}
function Ut(t) {
  return (t ?? "").toString().trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, "");
}
function bs(t) {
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
function On(t) {
  const e = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())), n = e.getUTCDay() === 0 ? 7 : e.getUTCDay();
  e.setUTCDate(e.getUTCDate() + 4 - n);
  const i = e.getUTCFullYear(), s = new Date(Date.UTC(i, 0, 4)), r = s.getUTCDay() === 0 ? 7 : s.getUTCDay(), a = new Date(s);
  a.setUTCDate(s.getUTCDate() + (4 - r));
  const o = e.getTime() - a.getTime();
  return { isoWeek: 1 + Math.round(o / (10080 * 60 * 1e3)), isoYear: i };
}
function Nn(t) {
  const e = (t ?? "").toString().trim().toUpperCase();
  return e === "A" || e === "B" ? e : null;
}
function G(t) {
  const e = (t ?? "").toString().trim();
  return !e || e === "-" || e === "–" || e === "—";
}
function ke(t) {
  return t.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function bt(t) {
  const e = Array.isArray(t) ? t : [], n = /* @__PURE__ */ new Map();
  for (const i of e) {
    if (typeof i != "string") continue;
    const s = i.trim().replace(/\s+/g, " ");
    s && n.set(ke(s), s);
  }
  return [...n.values()];
}
function li(t) {
  return t.trim().split(/\r?\n/, 1)[0].trim();
}
function ci(t) {
  const e = {};
  for (const n of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]) {
    if (!Array.isArray(t?.[n])) continue;
    const i = t[n].filter((s) => typeof s?.current == "string" && typeof s?.original == "string" && s.current.trim() && s.original.trim()).map((s) => ({ current: s.current, original: s.original }));
    i.length && (e[n] = i);
  }
  return e;
}
function ys(t, e) {
  if (!e?.length) return t;
  const n = new Set(e.map(ke));
  return t.split(/\r?\n\s*\r?\n/).filter((i) => !n.has(ke(li(i)))).join(`

`).trim();
}
function ws(t, e, n = (i, s, r) => i?.cells?.[r] ?? "") {
  const i = Array.isArray(t) ? t : [], s = Array.isArray(e) ? e : [];
  let r = -1;
  return i.forEach((a, o) => {
    F(a) || s.some((l, d) => !G(n(a, o, l, d))) && (r = o);
  }), r >= 0 ? i.slice(0, r + 1) : [];
}
function xe(t) {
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
function vs(t) {
  const e = Yt(t);
  if (!e) return "";
  const n = {};
  return e.bg && (n.bg = e.bg, n.bg_alpha = typeof e.bg_alpha == "number" ? e.bg_alpha : 0.18), e.color && (n.color = e.color), e.border && (n.border = e.border), Object.keys(n).length ? JSON.stringify(n) : "";
}
function $s(t, e, n) {
  const i = Array.isArray(t) ? t : [];
  if (e < 0 || e >= i.length || F(i[e])) return { covered: !1, span: 1 };
  const s = (o) => {
    if (o < 0 || o >= i.length || F(i[o])) return null;
    const l = n(i[o], o) ?? {}, d = xe(l.text);
    return G(d) ? null : JSON.stringify([d, vs(l.style), l.notes ?? [], l.subjectChanges ?? [], l.cellDetails ?? []]);
  }, r = s(e);
  if (!r) return { covered: !1, span: 1 };
  if (s(e - 1) === r) return { covered: !0, span: 0 };
  let a = 1;
  for (; s(e + a) === r; ) a += 1;
  return { covered: !1, span: a };
}
function di(t) {
  const e = (t ?? "").toString().trim();
  if (!e.startsWith("sensor.")) return "";
  const n = e.slice(7), i = n.match(/^(.+)_woche$/i);
  if (i?.[1]) return `number.${i[1]}_woche_offset`;
  const s = n.match(/^stundenplan_woche_(.+)$/i);
  return s?.[1] ? `number.${s[1]}_woche_offset` : "";
}
function Nt(t) {
  const e = Ut(t);
  return ["mo", "montag", "mon", "monday"].includes(e) ? 1 : ["di", "dienstag", "tue", "tues", "tuesday"].includes(e) ? 2 : ["mi", "mittwoch", "wed", "wednesday"].includes(e) ? 3 : ["do", "donnerstag", "thu", "thurs", "thursday"].includes(e) ? 4 : ["fr", "freitag", "fri", "friday"].includes(e) ? 5 : ["sa", "samstag", "sat", "saturday"].includes(e) ? 6 : ["so", "sonntag", "sun", "sunday"].includes(e) ? 7 : null;
}
const Xt = [
  { key: "card_background", variable: "--stundenplan-card-background", label: "Kartenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "header_background", variable: "--stundenplan-header-background", label: "Tabellenkopf & Navigation", theme: "--secondary-background-color", fallback: "#eeeeee" },
  { key: "row_background", variable: "--stundenplan-row-background", label: "Zeilenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "divider_color", variable: "--stundenplan-divider-color", label: "Trennlinien", theme: "--divider-color", fallback: "#e0e0e0" }
], qe = {
  cancelled: { label: "Ausfall", background: "cancelled_background", color: "cancelled_text_color", bg: "#d32f2f", fg: "#ff5252", alpha: 0.2 },
  changed: { label: "Änderung", background: "changed_background", color: "changed_text_color", bg: "#f9a825", fg: "#ffb300", alpha: 0.18 }
};
function ne(t) {
  const e = typeof t == "string" ? t.trim() : "";
  return e && !/[;{}]/.test(e) && CSS.supports("color", e) ? e : "";
}
function ui(t) {
  const e = {};
  for (const { background: n, color: i } of Object.values(qe))
    for (const s of [n, i]) {
      const r = ne(t[s]);
      r && (e[s] = r.toLowerCase() === "transparent" ? "transparent" : r);
    }
  return e;
}
function hi(t) {
  return /^(Entfällt:\s*)(\S.*)$/iu.exec(t);
}
function pi(t, e) {
  const n = t.trim().split(/\r?\n/, 1)[0];
  return hi(n) ? "cancelled" : /\s*\(geändert\)$/iu.test(n) || e.some((i) => xe(i.current) === xe(t)) ? "changed" : null;
}
function ks(t, e, n, i) {
  if (!Object.values(qe).some(({ background: d, color: p }) => i[d] || i[p])) return { style: n, colors: {} };
  const s = new Set(t.split(/\n\s*\n/).map((d) => pi(d, e)).filter(Boolean)), r = s.has("cancelled") ? "cancelled" : s.has("changed") ? "changed" : null;
  if (!r) return { style: n, colors: {} };
  const a = {};
  for (const d of s) {
    const p = i[qe[d].color];
    p && (a[d] = p);
  }
  const o = i[qe[r].background], l = { ...n };
  return o === "transparent" ? delete l.bg : o && Object.assign(l, { bg: o, bg_alpha: 1 }), Object.keys(a).length && n?.color && (a[r] ?? (a[r] = ne(n.color)), delete l.color), { style: l, colors: a };
}
function Pn(t) {
  const e = ne(t.color), n = ne(t.background);
  return `${e ? `color:${e};` : ""}${n ? `background-color:${n};` : ""}`;
}
function Kt(t) {
  const e = {};
  for (const { key: n } of Xt) {
    const i = ne(t[n]);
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
function It(t) {
  const e = {};
  for (const { key: n, min: i, max: s } of Fe) {
    const r = t[n];
    if (typeof r != "number" && typeof r != "string" || String(r).trim() === "") continue;
    const a = Number(r);
    Number.isFinite(a) && (a > 0 || i === 0 && a === 0) && (e[n] = Math.max(i, Math.min(s, a)));
  }
  return e;
}
var Ve;
const re = (Ve = class extends Re {
  constructor() {
    super(...arguments), ue(this, dt), ue(this, ut), ue(this, ht, []), ue(this, pt, !1), ue(this, gt, ""), ue(this, mt, null), ue(this, ft, "idle"), ue(this, _t, ""), this._jsonUrlLast = "", this._lastWatchSig = null, this._lastWeekOffset = null, this._uiViewMode = null, this._uiPopupOpen = !1;
  }
  getGridOptions() {
    return { columns: "full" };
  }
  syncCalendar() {
    this.syncTimetable(), this._calendar ?? (this._calendar = new Hn(() => this.requestUpdate())), this.isConnected && this._calendar.update(this.hass, M(this.config?.source_type) ? "" : this.config?.calendar_entity ?? ""), this._holidays ?? (this._holidays = new Fi(() => this.requestUpdate())), this.isConnected && this.config && this._holidays.update(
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
      const a = Nt(r);
      if (!a) return null;
      if (i) return i.find((l) => (l.getDay() || 7) === a) ?? null;
      const o = new Date(s);
      return o.setDate(o.getDate() + a - 1), o;
    });
  }
  getHolidayDates(t) {
    const e = t.source_type ?? "manual", n = M(e) || !!t.week_offset_entity && (e === "entity" || e === "sensor" && t.week_mode !== "off"), i = (this._uiViewMode ?? t.view_mode) === "rolling" && (!n || (this.getWeekOffsetValue(t) ?? 0) === 0), s = this.getColumnDates(t, i ? this.getRollingVisibleSlots(t, t.days_ahead ?? 0).map((r) => r.date) : null);
    return this._uiPopupOpen ? [...s, ...this.getColumnDates(t)] : s;
  }
  collectDatedEntries(t) {
    const e = Pt({ ...t, dated_entries: [...t.dated_entries ?? [], ...this._calendar?.entries ?? []] }, this.hass);
    return e.warnings.push(...this._calendar?.displayWarnings(!!W(this)) ?? []), e;
  }
  timetableEntity(t) {
    return ["entity", "sensor"].includes(t?.source_type) ? (t.source_type === "entity" ? t.source_entity_integration || t.source_entity : t.source_entity_legacy || t.source_entity) ?? "" : "";
  }
  hasTimetableView(t) {
    return t?.week_mode !== "off" && (t?.source_entity_a || t?.source_entity_b) ? !1 : this.hass?.states?.[this.timetableEntity(t)]?.attributes?.view_service === 1;
  }
  autoWeekend(t) {
    return (this.getWeekOffsetValue(t) ?? 0) === 0 ? Oi(t.weekend_switch) : 0;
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
    t ? (this._family ?? (this._family = new Wi(() => this.requestUpdate())), this._family.update(this.hass, this.config.family_members, e)) : (this._timetable ?? (this._timetable = new Ln(() => {
      this.recomputeRows(), this.requestUpdate();
    })), this._timetable.update(this.hass, this.timetableEntity(this.config), e));
  }
  familyTable(t, e) {
    const n = { days: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], source_time_key: "time" }, i = t.source_type === "family_json" ? qn(this.hass, t) : this._family?.views;
    return Hi(t.family_members, e, i, (s) => this.buildRowsFromArray(n, s));
  }
  timetableRows(t) {
    const e = this._timetable?.data, n = /* @__PURE__ */ new Map(), i = new Set(this.getHolidayDates(t).filter(Boolean).map(Se));
    for (const [s, r] of Object.entries(e?.weeks ?? {}))
      if (i.has(s))
        for (const a of this.buildRowsFromArray(t, r) ?? []) n.set(Ft(a), a);
    return [...n.values()].sort((s, r) => (s.start ?? s.time).localeCompare(r.start ?? r.time));
  }
  viewWarning(t, e) {
    if (this.hasTimetableView(t)) {
      if (!this._timetable?.data) return this._timetable?.error || "Stundenplandaten für diese Ansicht werden geladen.";
      if (e.some((n) => n && !this._timetable.data.loaded_days.includes(D(n))))
        return "Für einen Teil dieser Ansicht liegen noch keine aktuellen Stundenplandaten vor.";
    } else if (this.timetableEntity(t)) {
      const n = this.getHeaderDaysFromEntity(t);
      if (n && e.some((i) => i && !n.some((s) => D(s) === D(i))))
        return "Die Datenquelle liefert diese Tage noch nicht. Bitte die Datenwoche auswählen oder die Suite aktualisieren.";
    }
    return "";
  }
  get hass() {
    return de(this, dt);
  }
  set hass(t) {
    he(this, dt, t);
    try {
      const e = this.config;
      if ((e?.source_type ?? "manual").toString() === "entity") {
        try {
          const l = (e?.view_mode ?? "week").toString(), d = Number(e?.days_ahead), p = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0;
          if (l === "rolling" && p === 0 && !this.hasTimetableView(e)) {
            const u = ((e?.week_offset_entity ?? "") + "").toString().trim();
            if (u && t?.states?.[u]) {
              const h = Number(t.states[u].state);
              Number.isFinite(h) && h !== 0 && (t.callService("number", "set_value", { entity_id: u, value: 0 }).catch?.(() => {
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
          const d = l && s?.states && l in s.states, p = i + "|" + l;
          if (d && this.__autokickSig !== p) {
            this.__autokickSig = p;
            const u = s.states[l]?.state, h = Number(u), g = Number.isFinite(h) ? h : 0;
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
    return de(this, ut);
  }
  set config(t) {
    he(this, ut, t);
  }
  get _rowsCache() {
    return de(this, ht);
  }
  set _rowsCache(t) {
    he(this, ht, t);
  }
  get _noData() {
    return de(this, pt);
  }
  set _noData(t) {
    he(this, pt, t);
  }
  get _noDataMsg() {
    return de(this, gt);
  }
  set _noDataMsg(t) {
    he(this, gt, t);
  }
  get _jsonRows() {
    return de(this, mt);
  }
  set _jsonRows(t) {
    he(this, mt, t);
  }
  get _jsonStatus() {
    return de(this, ft);
  }
  set _jsonStatus(t) {
    he(this, ft, t);
  }
  get _jsonError() {
    return de(this, _t);
  }
  set _jsonError(t) {
    he(this, _t, t);
  }
  getWatchedEntities(t) {
    const e = /* @__PURE__ */ new Set(), n = (i) => {
      const s = (i ?? "").toString().trim();
      s && e.add(s);
    };
    return M(t.source_type) ? (t.family_members.forEach((i) => n(i.entity)), Array.from(e)) : (n(t.dated_entries_entity), n(t.week_offset_entity), n(t.source_entity), n(t.source_entity_integration), n(t.source_entity_legacy), n(t.source_entity_a), n(t.source_entity_b), n(t.week_map_entity), Array.from(e));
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
    if (M(t.source_type)) return this._familyOffset ?? 0;
    const e = (t.week_offset_entity ?? "").trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const n = this.hass.states[e], i = (t.week_offset_attribute ?? "").trim(), s = i ? n.attributes?.[i] : n.state, r = Number(s);
    return Number.isFinite(r) ? r : null;
  }
  async setWeekOffset(t, e) {
    if (M(t.source_type)) {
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
    const e = Ve.getStubConfig(), n = ((t?.type ?? e.type) + "").toString();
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
    const e = Ve.getStubConfig(), n = Array.isArray(t.days) && t.days.length ? t.days.map((_) => (_ ?? "").toString()) : ["Mo", "Di", "Mi", "Do", "Fr"], i = Rn(t.rows, n), s = Rn(t.rows_b, n), r = ((t.view_mode ?? "week") + "").toString().trim(), a = r === "rolling" ? "rolling" : "week", o = ((t.display_mode ?? "default") + "").toString().trim(), l = o === "compact" ? "compact" : "default", d = Number(t.days_ahead), p = Number.isFinite(d) ? Math.max(0, Math.min(6, Math.floor(d))) : 0, u = ((t.rolling_switch_mode ?? e.rolling_switch_mode ?? "midnight") + "").toString().trim(), h = u === "after_last_lesson" || u === "fixed_time" ? u : "midnight", g = ((t.rolling_switch_time ?? e.rolling_switch_time ?? "") + "").toString().trim(), m = ((t.week_mode ?? e.week_mode) + "").toString().trim(), x = m === "kw_parity" || m === "week_map" || m === "off" ? m : "off", $ = (() => {
      const _ = ((t.source_type ?? "") + "").toString().trim();
      if (_ === "manual" || _ === "entity" || _ === "json" || _ === "sensor" || M(_)) return _;
      const y = ((t.source_entity ?? e.source_entity) + "").toString().trim();
      if (y) {
        const k = ((t.source_attribute ?? "") + "").toString().trim(), A = ((t.source_time_key ?? "") + "").toString().trim();
        return !(/_woche$/i.test(y) && (k === "" || k === "rows_table") && (A === "" || A === "time")) && (k || A) ? "legacy" : "entity";
      }
      return "manual";
    })(), v = (t.source_entity ?? e.source_entity).toString().trim(), w = (t.source_entity_integration ?? "").toString().trim(), C = (t.source_entity_legacy ?? "").toString().trim(), R = $ === "sensor" ? C || v : $ === "entity" && w || v, N = (t.week_offset_entity ?? "").toString().trim() || di(R);
    return {
      type: (t.type ?? e.type).toString(),
      title: (t.title ?? e.title).toString(),
      show_title: t.show_title ?? e.show_title,
      title_font_size: Number.isFinite(Number(t.title_font_size)) ? Math.max(0, Math.min(40, Number(t.title_font_size))) : e.title_font_size,
      title_font_family: (t.title_font_family ?? e.title_font_family ?? "").toString(),
      ...It(t),
      ...Kt(t),
      ...ui(t),
      show_header_date: t.show_header_date ?? e.show_header_date,
      show_time_column: t.show_time_column ?? e.show_time_column,
      show_week_navigation: t.show_week_navigation ?? e.show_week_navigation,
      trim_empty_rows: t.trim_empty_rows ?? e.trim_empty_rows,
      hidden_subjects: bt(t.hidden_subjects),
      subject_aliases: Qn(t.subject_aliases),
      show_subject_label: Y(t.show_subject_label, !1),
      strike_cancelled_subject: Y(t.strike_cancelled_subject, !1),
      subject_colors: Kn(t.subject_colors),
      dated_entries: Array.isArray(t.dated_entries) ? t.dated_entries : [],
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
      days_ahead: p,
      rolling_switch_mode: h,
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
      source_entity: R,
      source_entity_integration: w || "",
      source_entity_legacy: C || "",
      source_attribute: $ === "entity" ? "rows_table" : ((t.source_attribute ?? e.source_attribute ?? "plan") + "").toString(),
      source_time_key: $ === "entity" ? "time" : ((t.source_time_key ?? e.source_time_key ?? "Stunde") + "").toString(),
      source_type: $,
      ...M($) || Array.isArray(t.family_members) ? { family_members: Ht(t.family_members) } : {},
      ...$ === "family_json" || t.family_json ? { family_json: ze(t.family_json) } : {},
      json_url: (t.json_url ?? "").toString(),
      week_offset_entity: N,
      week_offset_attribute: (t.week_offset_attribute ?? "").toString(),
      week_mode: x,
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
        const p = (d ?? "").toString().trim(), u = p.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        return u ? `${u[1]}${u[2]}${u[3]}` : p;
      }).indexOf(i);
      return l >= 0 ? l : -1;
    }
    const s = n.getDay(), r = new Set(bs(s).map(Ut));
    if (!r.size) return -1;
    const a = (t ?? []).map((o) => Ut(o));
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
      const l = (o?.time ?? o?.[i] ?? o?.[s] ?? o?.[r] ?? "").toString(), d = Be(l), p = Array.isArray(o?.cells) ? Array.from({ length: n.length }, (v, w) => (o?.cells?.[w] ?? "").toString()) : Array.from({ length: n.length }, (v, w) => {
        const C = (n[w] ?? "").toString();
        return (o?.[C] ?? "").toString();
      }), u = Array.isArray(o?.cell_styles) ? Array.from({ length: n.length }, (v, w) => Yt(o?.cell_styles?.[w])) : [], h = Array.isArray(o?.cell_times) ? Array.from({ length: n.length }, (v, w) => oi(o.cell_times[w])) : [], g = (o?.start ?? "").toString().trim() || d.start, m = (o?.end ?? "").toString().trim() || d.end, x = { time: l, start: g || void 0, end: m || void 0, cells: p };
      x.subject_changes = ci(o?.subject_changes);
      const $ = Ui(o?.cell_details);
      return Object.keys($).length && (x.cell_details = $), u.some((v) => !!v) && (x.cell_styles = u), h.some((v) => !!v) && (x.cell_times = h), x;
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
    const { isoWeek: n } = On(e), i = n % 2 === 0, s = !!t.week_a_is_even_kw;
    return i === s ? "A" : "B";
  }
  weekFromMap(t) {
    const e = (t.week_map_entity ?? "").toString().trim();
    if (!e) return null;
    const n = (t.week_map_attribute ?? "").toString().trim(), i = this.readEntityJson(e, n);
    if (!i || typeof i != "object") return null;
    const { isoWeek: s, isoYear: r } = On(this.getBaseDate(t)), a = String(s), o = String(r);
    if (i?.[o] && typeof i[o] == "object") {
      const d = Nn(i[o][a]);
      if (d) return d;
    }
    return Nn(i?.[a]) || null;
  }
  getActiveWeek(t) {
    return t.week_mode === "week_map" ? this.weekFromMap(t) ?? this.weekFromParity(t) : t.week_mode === "kw_parity" ? this.weekFromParity(t) : "A";
  }
  filterCellText(t, e) {
    return ys((t ?? "").toString().trim(), e.hidden_subjects);
  }
  getDatedCell(t, e, n, i, s) {
    this.timetableEntity(t) && (e = this.getManualRowForDate(t, e, -1, i));
    const r = this.filterCellText(e?.cells?.[n], t);
    if (!s?.length || F(e)) return { text: r, notes: [] };
    const a = /* @__PURE__ */ new Map(), o = [];
    ot("", e, n, i, s).notes.forEach((l) => a.set(JSON.stringify(l), l));
    for (const l of r.split(/\r?\n\s*\r?\n/)) {
      const d = ot(l, e, n, i, s), p = this.filterCellText(d.text, t);
      p && (o.push(p), d.notes.forEach((u) => a.set(JSON.stringify(u), u)));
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
    const r = e?.cell_details?.[M(t.source_type) ? n : t.days[n]] ?? [];
    return s?.length ? r.map((a) => {
      const o = ot(a.text, e, n, i, s).text, l = o.split(`
`)[0];
      return { ...a, text: o, subject: l, ...l !== a.subject ? { subject_label: "" } : {} };
    }) : r;
  }
  getTypographyStyle(t) {
    const e = It(t);
    return Fe.filter(({ key: n }) => e[n] != null).map(({ key: n, variable: i }) => `${i}:${e[n]}px`).join(";");
  }
  getAppearanceStyle(t) {
    const e = Kt(t);
    return Xt.filter(({ key: n }) => e[n] != null).map(({ key: n, variable: i }) => `${i}:${e[n]}`).join(";");
  }
  fmtYMD(t) {
    return `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}`;
  }
  findConfiguredDayIndexForDate(t, e) {
    const n = t.getDay() === 0 ? 7 : t.getDay();
    return (e ?? []).findIndex((i) => Nt(i) === n);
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
    if (M(t?.source_type)) {
      const { rows: i, columns: s } = this.familyTable(t, [e]);
      if (s.some((a) => !a.loaded)) return "";
      let r = "";
      for (const a of i)
        if (!(F(a) || !a.cells.some((o) => !G(this.filterCellText(o, t))))) {
          if (!/^\d\d:\d\d$/.test(a.end)) return "";
          a.end > r && (r = a.end);
        }
      return r;
    }
    if (this.hasTimetableView(t)) {
      const i = this._timetable?.data, s = this.findConfiguredDayIndexForDate(e, t.days);
      if (s < 0 || !i?.loaded_days.includes(D(e))) return "";
      let r = "";
      for (const a of this.buildRowsFromArray(t, i.weeks[Se(e)] ?? []) ?? []) {
        if (F(a) || G(this.filterCellText(a.cells?.[s], t))) continue;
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
        if (F(o) || G(this.getDatedCell(t, o, s, e, i).text)) continue;
        const l = o?.cell_times?.[s]?.end || o?.end;
        if (!/^\d{1,2}:\d{2}$/.test(l ?? "")) return "";
        const [d, p] = l.split(":").map(Number);
        if (d > 23 || p > 59) return "";
        const u = `${String(d).padStart(2, "0")}:${String(p).padStart(2, "0")}`;
        u > r && (r = u);
      }
      return r;
    }
    for (let i = n.length - 1; i >= 0; i--) {
      const s = n[i];
      if (!F(s) && s?.end) return (s.end + "").toString().trim();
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
    for (let p = 0; p <= o && !(t.rolling_week_only && l > d); p++) {
      const u = this.findConfiguredDayIndexForDate(l, i);
      u >= 0 && a.push({ orig: u, date: new Date(l) }), l = this.nextConfiguredSchoolday(l, i);
    }
    return a;
  }
  async handleCardAction(t, e) {
    if (!e || e.defaultPrevented || W(this) || (e.composedPath?.() ?? []).some((s) => s instanceof HTMLElement && (s.closest?.(".offsetInline") || s.closest?.(".btnMini")))) return;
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
        history.pushState(null, "", s), yt(window, "location-changed", { replace: !1 });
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
        yt(this, "hass-more-info", { entityId: s });
      }
    }
  }
  closeWeekPopup(t) {
    t?.stopPropagation?.(), this._uiPopupOpen = !1, this.requestUpdate();
  }
  handlePreviewNote(t, e, n, i, s, r) {
    W(this) && (e.stopPropagation(), this.dispatchEvent(new CustomEvent("stundenplan-add-note", {
      bubbles: !0,
      composed: !0,
      cancelable: !0,
      detail: {
        config: this.config,
        date: D(s),
        period: me(n?.cell_times?.[i]?.time || n?.time),
        note: r,
        sourceText: n?.cells?.[i] ?? ""
      }
    })));
  }
  updatePreviewTooltip(t, e) {
    if (M(t.source_type) || !W(this)) return;
    const n = { config: this.config, text: t.source_type === "manual" ? "Fach bearbeiten" : "Termin oder Hinweis hinzufügen" };
    this.dispatchEvent(new CustomEvent("stundenplan-preview-tooltip", { bubbles: !0, composed: !0, detail: n })), e.currentTarget.title = n.text;
  }
  handlePreviewCell(t, e, n, i, s, r = 1) {
    if (M(t.source_type) || !W(this)) return;
    e.stopPropagation();
    let a = e.currentTarget.parentElement;
    for (let g = 1; g < r && (a = a?.nextElementSibling, a && e.clientY >= a.getBoundingClientRect().top); g++)
      n++;
    const o = this.getManualRowForDate(t, this._rowsCache[n], n, s), l = me(o?.cell_times?.[i]?.time || o?.time);
    if (i >= 0 && o && !F(o) && l && D(s)) {
      const g = new CustomEvent("stundenplan-add-note", {
        bubbles: !0,
        composed: !0,
        cancelable: !0,
        detail: { config: this.config, date: D(s), period: l }
      });
      if (!this.dispatchEvent(g)) return;
    }
    if (t.source_type !== "manual") return;
    let d = t.week_mode === "kw_parity" ? s instanceof Date ? this.weekFromParityAtDate(t, s) : this.getActiveWeek(t) : "A";
    d === "B" && !t.rows_b?.length && (d = "A");
    const p = d === "B" ? t.rows_b : t.rows, u = this.getManualRowForDate(t, this._rowsCache[n], n, s), h = p.indexOf(u);
    h < 0 || yt(this, "stundenplan-edit-cell", { config: this.config, rowIndex: h, dayIndex: i, week: d });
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
    if (M(t.source_type)) return null;
    const e = ((t.source_type ?? "manual") === "entity" ? (t.source_entity_integration || t.source_entity) ?? "" : (t.source_type ?? "manual") === "sensor" ? (t.source_entity_legacy || t.source_entity) ?? "" : t.source_entity ?? "").toString().trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const n = this.hass.states[e].attributes ?? {}, i = n?.meta_ha?.days ?? n?.meta?.days ?? n?.days ?? (typeof n?.meta_json == "string" ? this.parseAnyJson(n.meta_json)?.days : null) ?? null;
    if (!Array.isArray(i) || i.length < 3) return null;
    const s = [];
    for (const r of i) {
      const a = (r ?? "").toString().trim().match(/^(\d{4})(\d{2})(\d{2})$/);
      if (!a) continue;
      const o = Number(a[1]), l = Number(a[2]), d = Number(a[3]), p = new Date(o, l - 1, d, 12, 0, 0, 0);
      Number.isNaN(p.getTime()) || s.push(p);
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
      return Array.from({ length: r }, (p, u) => (a[u] ?? l ?? "").toString().trim());
    }
    const o = (s?.updated_raw ?? s?.updated ?? "").toString().trim();
    return o ? Array.from({ length: r }, () => o) : null;
  }
  getRowsResolved(t) {
    if (M(t.source_type)) return [];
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
      return (l?.loaded_days?.includes(D(i)) ? this.buildRowsFromArray(t, l.weeks[Se(i)] ?? []) ?? [] : []).find((p) => Ft(p) === Ft(e)) ?? { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if (i instanceof Date && this.timetableEntity(t)) {
      const l = this.getHeaderDaysFromEntity(t);
      if (l && !l.some((d) => D(d) === D(i)))
        return { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if ((t.source_type ?? "manual") !== "manual" || t.week_mode !== "kw_parity" || !(i instanceof Date)) return e;
    const s = this.weekFromParityAtDate(t, i), r = s === "B" && Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [], a = (e?.time ?? "").toString();
    return r.find((l) => F(l) === F(e) && (l?.time ?? "").toString() === a) ?? r[n] ?? e;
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
    if (this._rowsCache = n, e === "manual" || M(e)) {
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
`).map((h) => h.trim()).filter((h) => h.length > 0);
    if (!n.length) return null;
    const i = n.join(" ").trim();
    if (/^(—|\-|–|---|\s)+$/.test(i)) return null;
    const s = n[0];
    if (/^(—|\-|–|---)$/.test(s)) return null;
    const r = (h) => {
      const g = (h ?? "").toString().trim();
      return /^[🟠🔴🟡🟢⚪️🟣🟤]/.test(g) || /\bfällt\s+aus\b/i.test(g) || /\bverlegt\b/i.test(g) || /\bentfällt\b/i.test(g) || /\bvertretung\b/i.test(g) || /\bstatt\b/i.test(g) || /\bgehalten\b/i.test(g) || /\bAufgaben\b/i.test(g) || /^für\b/i.test(g);
    }, a = (h) => {
      const g = (h ?? "").toString().trim();
      return /^\d{1,4}$/.test(g) || /^[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}$/i.test(g) || /^[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}$/i.test(g) || /^\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12}$/i.test(g);
    }, o = n.slice(1);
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
    let p;
    for (let h = l + 1; h < o.length; h++) {
      const g = o[h];
      if (!r(g) && !a(g)) {
        p = g;
        break;
      }
    }
    if (!p) {
      const h = o.filter((g) => !r(g) && !a(g));
      p = h.length ? h[h.length - 1] : void 0;
    }
    const u = n.slice(1).filter((h) => r(h));
    return { fach: s, raum: d, lehrer: p, notes: u.length ? u : void 0 };
  }
  renderCell(t, e, n = !1, i = "", s = [], r = [], a = {}) {
    const o = (t ?? "").toString(), l = this.filterCellText(o, e);
    if (G(l)) return c``;
    const d = (() => {
      let _ = l.replace(/\r/g, "").split(`
`).map((k) => (k ?? "").toString().trim());
      for (; _.length && /^(—|–|-)$/.test(_[0]); ) _.shift();
      const y = [];
      for (const k of _) {
        const A = k.length === 0;
        if (!/^(—|–|-)$/.test(k)) {
          if (A) {
            if (y.length === 0 || y[y.length - 1] === "") continue;
            y.push("");
            continue;
          }
          y.push(k);
        }
      }
      for (; y.length && y[y.length - 1] === ""; ) y.pop();
      return y.join(`
`);
    })();
    if (G(d)) return c``;
    const p = d.split(/\n\s*\n/).map((_) => _.trim()).filter(Boolean), u = (_) => {
      if (_.startsWith("🔴")) return "note noteRed";
      if (_.startsWith("🟠")) return "note noteOrange";
      if (_.startsWith("🟡")) return "note noteYellow";
      const y = _;
      return /\bfällt\s+aus\b/i.test(y) || /\bverlegt\b/i.test(y) || /\bstatt\b/i.test(y) || /\bgehalten\b/i.test(y) || /\bentfällt\b/i.test(y) ? "note noteRed" : "note";
    }, h = (_) => (_ ?? "").toString().replace(/^\p{Extended_Pictographic}+\s*/u, "").replace(/^[�]+\s*/, "").trim(), g = (_, y = "") => {
      const k = Ii(_, e.subject_aliases, y), A = e.strike_cancelled_subject ? hi(k) : null;
      return A ? c`${A[1]}<s class="cancelledSubject">${A[2]}</s>` : k;
    }, m = (_, y = null) => {
      const k = (_ ?? "").toString().trim();
      if (!k) return c``;
      const A = y ?? Rt(k, r);
      if (A) return c`<div class="cellWrap">
        <div class="fach">${g(A.subject, e.show_subject_label ? A.subject_label : "")}</div>
        ${A.teachers.map((j) => c`<div class="lehrer">${j}</div>`)}
        ${A.rooms.map((j) => c`<div class="raum">${j}</div>`)}
        ${A.notes.length ? c`<div class="notes">${A.notes.map((j) => c`<div class=${u(j)}><span class="txt">${h(j) || j}</span></div>`)}</div>` : c``}
      </div>`;
      const z = this.parseCellTriplet(k);
      if (z?.fach && z?.raum && z?.lehrer)
        return z.notes = k.split(`
`).slice(1).map((j) => j.trim()).filter((j) => j && j !== z.raum && j !== z.lehrer), c`
          <div class="cellWrap">
            <div class="fach">${g(z.fach)}</div>
            <div class="lehrer">${z.lehrer}</div>
            <div class="raum">${z.raum}</div>

            ${z.notes?.length ? c`
                  <div class="notes">
                    ${z.notes.map((j) => {
          const X = u(j), ee = h(j) || j;
          return c`<div class=${X}><span class="txt">${ee}</span></div>`;
        })}
                  </div>
                ` : c``}
          </div>
        `;
      const ae = k.split(`
`).map((j) => j.trim()).filter(Boolean), oe = (ae[0] ?? "").trim(), I = ae.slice(1);
      return oe && I.length ? c`
          <div class="cellWrap">
            <div class="fach">${g(oe)}</div>
            <div class="notes">
              ${I.map((j) => {
        const X = u(j), ee = h(j) || j;
        return c`<div class=${X}><span class="txt">${ee}</span></div>`;
      })}
            </div>
          </div>
        ` : c`<span class="cellText">${g(k)}</span>`;
    }, x = (_) => {
      const y = s.filter((A) => xe(A.current) === xe(_));
      if (y.length !== 1) return m(_);
      const k = Rt(_, r)?.original;
      return c`<div class="subjectChange" role="group" aria-label="Fachwechsel">
        <div class="subjectChangeOriginal"><div class="subjectChangeLabel">Bisher</div>${m(y[0].original, k?.text === y[0].original ? k : null)}</div>
        <div><div class="subjectChangeLabel">Jetzt</div>${m(_)}</div>
      </div>`;
    }, $ = (_) => {
      const y = Object.keys(a).length ? a[pi(_, s)] : "", k = x(_);
      return y ? c`<div style=${`color:${y};`}>${k}</div>` : k;
    }, v = (_) => {
      const y = n ? "" : wn(_, e.subject_colors);
      return y ? c`<div class="subjectColorBlock" style=${y + (i ? `color:${i};` : "")}>${$(_)}</div>` : $(_);
    };
    if (p.length > 1) {
      const _ = c`<div class="cellMulti">${p.map(v)}</div>`;
      if (!M(e.source_type) || e.display_mode !== "compact" || p.length < 3) return _;
      const y = p.filter((A) => /^Entfällt:/iu.test(A) || /^---\s/.test(A) && /fällt aus/iu.test(A)).length, k = p.length;
      return c`<details class="familyCourses" @click=${(A) => A.stopPropagation()}>
        <summary>${k} ${y === k ? "Ausfälle" : "Einträge"}${y && y < k ? c`<small>${y} ${y === 1 ? "Ausfall" : "Ausfälle"}</small>` : f}</summary>
        ${_}
      </details>`;
    }
    if (Rt(d, r) || s.some((_) => xe(_.current) === xe(d)))
      return $(d);
    const w = (d ?? "").split(`
`).map((_) => _.trim()).filter(Boolean), C = /^(?:\d{1,4}|[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}|[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}|\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12})$/i, R = /^[A-Za-zÄÖÜäöüß]{2,12}$/i, N = (_) => {
      const y = (_ ?? "").trim();
      if (!y || C.test(y)) return !1;
      const k = y.toLowerCase();
      return k.startsWith("statt ") || k.includes("fällt aus") || k.includes("verlegt") || k.includes("gehalten") || /^[🔴🟠🟡🟢🟣🟤🟦🟥🟧🟨🟩🟪🟫]/.test(y) ? !1 : /[a-z0-9äöü]/i.test(y);
    };
    if (w.length >= 6 && w.length % 3 === 0) {
      const _ = [];
      for (let y = 0; y < w.length; y += 3) {
        const k = w[y] ?? "", A = w[y + 1] ?? "", z = w[y + 2] ?? "";
        if (!N(k) || !C.test(A) || !R.test(z)) {
          _.length = 0;
          break;
        }
        _.push([k, A, z].join(`
`));
      }
      if (_.length >= 2)
        return c`<div class="cellMulti">${_.map((y) => $(y))}</div>`;
    }
    return $(d);
  }
  renderCardLayout(t, e = null, n = !1) {
    const i = M(t.source_type), s = this.getHeaderDaysFromEntity(t), r = this.getTodayIndex(t.days ?? [], s), a = ((e ?? this._uiViewMode ?? t.view_mode ?? "week") + "").toString(), o = Number(t.days_ahead), l = Number.isFinite(o) ? Math.max(0, Math.min(6, Math.floor(o))) : 0, d = "1px solid var(--stundenplan-divider-color, var(--divider-color))", p = Bn(t.highlight_today_color ?? "", 0.12), u = Bn(t.highlight_current_color ?? "", 0.18), h = (t.highlight_current_text_color ?? "").toString().trim(), g = (t.highlight_current_time_text_color ?? "").toString().trim(), m = !i && t.week_mode !== "off", x = m ? this.getActiveWeek(t) : null, $ = this.getWeekOffsetValue(t), v = (t.source_type ?? "manual").toString(), w = t.show_time_column !== !1, C = !n && (i || (t.week_offset_entity ?? "").trim().length > 0), R = C && (i || v === "entity" || v === "sensor" && (t.week_mode ?? "off") !== "off"), N = R && t.show_week_navigation !== !1, _ = s && s.length >= (t.days?.length ?? 0) ? s : null, y = i ? null : this.getHeaderUpdatedFromEntity(t), k = this.getBaseDate(t), A = this.mondayOfWeek(k), z = this.normalizeTapAction(t.tap_action), ae = n ? "default" : t.display_mode ?? "default", oe = `${ae === "compact" ? "compact" : ""}${!n && z.action !== "none" ? " tappable" : ""}${n ? " popupCard" : ""}${t.header_table_gap != null ? " customHeaderGap" : ""}`, I = t.show_title !== !1 && (t.title ?? "").toString().trim().length > 0, j = this.getTitleStyle(t), X = I || m || N, ee = a === "rolling" && (n || !R || ($ ?? 0) === 0), U = ee ? this.getRollingVisibleSlots(t, l) : [], q = U.length ? U.map((b) => b.orig) : Array.from({ length: t.days?.length ?? 0 }, (b, S) => S), tt = q.map((b) => t.days[b]), nt = U.length ? U.map((b) => b.date) : null, te = i ? { entries: [], warnings: [] } : this.collectDatedEntries(t), Q = this.getColumnDates(t, nt), V = i ? this.familyTable(t, Q) : null, St = V?.rows ?? this._rowsCache, Pe = i ? t.family_members.length : 1, be = V ? V.columns.map((b, S) => S) : q, ye = V ? V.columns.map((b) => b.date) : Q, J = (b) => ye[b] ?? null, mi = t.holiday_calendar_entity ? this._holidays?.entries ?? [] : [], At = Q.map((b) => Mi(mi, b)), en = [...new Set(At.flat())], it = U.length ? 0 : Math.max(0, q.indexOf(r)), Ce = V ? it * Pe : q[it] ?? 0, st = Q?.[it] ?? null, tn = st instanceof Date ? this.fmtYMD(st) === this.fmtYMD(/* @__PURE__ */ new Date()) : Ce === r, je = t.trim_empty_rows || t.hidden_subjects?.length ? ws(St, be, (b, S, E, P) => {
      const L = this.getManualRowForDate(t, b, S, ye?.[P]), H = this.getDatedCell(t, L ?? b, E, J(P), te.entries);
      return H.text + H.notes.map((le) => le.text).join(" ");
    }) : St, nn = /* @__PURE__ */ new Set(), sn = i || !t.show_upcoming_notes ? [] : (this._noData || je.forEach((b, S) => {
      F(b) || q.forEach((E, P) => {
        const L = this.getManualRowForDate(t, b, S, J(P)) ?? b;
        nn.add(`${D(J(P))}/${me(L.cell_times?.[E]?.time || L.time)}`);
      });
    }), Ai(te.entries, nn)), rn = (() => {
      const b = /* @__PURE__ */ new Map();
      return !_ || !y || _.forEach((S, E) => {
        const P = y[E];
        S instanceof Date && P && b.set(this.fmtYMD(S), P);
      }), b;
    })();
    return c`
      <ha-card class=${oe} style=${[this.getTypographyStyle(t), this.getAppearanceStyle(t)].filter(Boolean).join(";")} @click=${n ? (b) => this.closeWeekPopup(b) : (b) => this.handleCardAction(t, b)}>
        ${X ? c`<div class="headerRow">
          ${I ? c`<div class="title" style=${j}>${t.title ?? ""}</div>` : c`<div class="titleSpacer"></div>`}

          <div class="headRight">
            ${m ? c`<div class="weekBadgeInline">Woche <b>${x}</b></div>` : c``}

            ${N ? c`
                  <div class="offsetInline">
                    <button class="btnMini" ?disabled=${i && $ <= -1} @click=${(b) => {
      b.stopPropagation(), $ != null && this.setWeekOffset(t, $ - 1);
    }}>&lt;</button>
                    <div class="offsetVal">${$ ?? "?"}</div>
                    <button class="btnMini" ?disabled=${i && $ >= 1} @click=${(b) => {
      b.stopPropagation(), $ != null && this.setWeekOffset(t, $ + 1);
    }}>&gt;</button>
                  </div>
                ` : c``}
          </div>
        </div>` : c``}

        <div class="card">
          ${en.length ? c`<div class="holidayBanner" role="note" aria-label="Ferien im angezeigten Zeitraum">
            ${en.map((b) => c`<div><strong>${b.title}</strong><span>${zi(b)}</span></div>`)}
          </div>` : f}
          <table class=${i ? "familyTable" : t.equal_column_widths ? "equalColumns" : ""} style=${i ? `--family-width:${be.length * 74 + (w ? 96 : 0)}px` : f}>
            <thead>
              <tr>
                ${w ? c`<th class="time" rowspan=${i ? 2 : 1}>Stunde</th>` : c``}
                ${tt.map((b, S) => {
      const E = q[S], P = t.highlight_today && Q[S] && this.fmtYMD(Q[S]) === this.fmtYMD(/* @__PURE__ */ new Date()) ? "today" : "";
      let L = "";
      if (Q?.[S] instanceof Date)
        L = this.fmtDDMMYYYY(Q[S]);
      else if (_)
        L = this.fmtDDMMYYYY(_[E]);
      else {
        const H = Nt(b);
        if (H) {
          const le = new Date(A);
          le.setDate(A.getDate() + (H - 1)), L = this.fmtDDMMYYYY(le);
        }
      }
      return c`
                    <th colspan=${Pe} scope=${i ? "colgroup" : "col"} class=${P} style=${`--sp-hl:${p};`}>
                      <div>${b}</div>
                      ${t.show_header_date !== !1 ? c`<div class="thDate">${L}</div>` : c``}
                      ${At[S]?.length ? c`<div class="holidayDay" title=${At[S].map((H) => H.title).join(", ")}>Ferien</div>` : f}
                      ${nt?.[S] ? rn.get(this.fmtYMD(nt[S])) ? c`<div class="thUpdated">(aktualisiert: ${rn.get(this.fmtYMD(nt[S]))})</div>` : c`` : y?.[E] ? c`<div class="thUpdated">(aktualisiert: ${y[E]})</div>` : c``}
                    </th>
                  `;
    })}
              </tr>
              ${V ? c`<tr class="childNames">
                ${V.columns.map((b, S) => c`<th scope="col" ?data-day-start=${S > 0 && S % Pe === 0}
                  class=${t.highlight_today && D(b.date) === D(/* @__PURE__ */ new Date()) ? "today" : ""} style=${`--sp-hl:${p};`}>
                  ${b.label}${b.loaded ? f : c`<small>Kein Plan</small>`}
                </th>`)}
              </tr>` : f}
            </thead>

            <tbody>
              ${V && !je.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>${V.columns.every((b) => b.loaded) ? "Kein sichtbarer Unterricht im angezeigten Zeitraum." : "Kein gemeinsamer Plan verfügbar."}</td></tr>` : this._noData ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>${this._noDataMsg}</td></tr>` : t.hidden_subjects?.length && St.length && !je.length ? c`<tr class="nodata"><td class="nodataCell" colspan=${be.length + (w ? 1 : 0)}>Keine Einträge nach Filterung.</td></tr>` : je.map((b, S) => {
      if (F(b)) {
        const T = Be(b.time), B = !!T.start && !!T.end && this.isNowBetween(T.start, T.end), K = !!t.highlight_breaks && B;
        let We = `--sp-hl:${u};`, Ee = "";
        return K && (We += "box-shadow: inset 0 0 0 9999px var(--sp-hl);", Ee += `--sp-hl:${u}; box-shadow: inset 0 0 0 9999px var(--sp-hl);`), K && t.highlight_current_time_text && g && (We += `color:${g};`), c`
                    <tr class="break">
                      ${w ? c`<td class="time" style=${We}>${Object.values(Wt(b.time)).filter(Boolean).join(" ")}</td>` : c``}
                      <td colspan=${be.length} style=${Ee} @click=${(rt) => this.handlePreviewCell(t, rt, S, -1, st)}>${b.label ?? ""}</td>
                    </tr>
                  `;
      }
      const E = b, P = E.cells ?? [], L = E.cell_styles ?? [], H = this.getManualRowForDate(t, E, S, st), le = (H?.cell_times ?? E.cell_times)?.[Ce] ?? null, an = le?.time || H?.time || E.time, Dt = le?.start || H?.start || E.start, Ct = le?.end || H?.end || E.end, jt = tn && !!Dt && !!Ct && this.isNowBetween(Dt, Ct), fi = r >= 0 ? P[r] ?? "" : "", _i = te.entries.length ? this.getDatedCell(t, H ?? E, Ce, J(it), te.entries).text : r >= 0 ? this.filterCellText(fi, t) : "", bi = i ? P.slice(Ce, Ce + Pe).every((T) => G(this.filterCellText(T, t))) : r >= 0 ? G(_i) : !1, Et = !(t.free_only_column_highlight && bi);
      Be(an);
      const on = Wt(an, Dt, Ct), ln = on.range;
      let Tt = `--sp-hl:${u};`;
      return Et && t.highlight_current && jt && (Tt += "box-shadow: inset 0 0 0 9999px var(--sp-hl);"), Et && jt && t.highlight_current_time_text && g && (Tt += `color:${g};`), c`
                  <tr>
                    ${w ? c`<td class="time" style=${Tt}>
                      <div class="timeWrap">
                        <div class="timeSt">${on.label}</div>
                        ${ln ? c`<div class="timeHm">${ln}</div>` : c``}
                      </div>
                    </td>` : c``}

                    ${be.map((T, B) => {
        const K = this.getManualRowForDate(t, E, S, ye?.[B]);
        K?.cells;
        const We = K?.cell_styles ?? L, Ee = ye[B] && this.fmtYMD(ye[B]) === this.fmtYMD(/* @__PURE__ */ new Date()), rt = this.getDatedCell(t, K ?? E, T, J(B), te.entries), He = rt.text, cn = We[T] ?? null, yi = t.highlight_today && Ee ? "today" : "", Ue = t.merge_double_lessons ? $s(je, S, (O, Z) => {
          const ce = this.getManualRowForDate(t, O, Z, ye?.[B]), Ke = this.getDatedCell(t, ce ?? O, T, J(B), te.entries);
          return {
            text: Ke.text,
            notes: Ke.notes,
            style: (ce?.cell_styles ?? O?.cell_styles ?? [])[T] ?? null,
            subjectChanges: (ce ?? O)?.subject_changes?.[i ? T : t.days[T]] ?? [],
            cellDetails: this.getDatedCellDetails(t, ce ?? O, T, J(B), te.entries)
          };
        }) : { covered: !1, span: 1 };
        if (Ue.covered) return f;
        const dn = (K ?? E)?.subject_changes?.[i ? T : t.days[T]] ?? [], un = ks(He, dn, cn, t), wi = /\n\s*\n/.test(He) ? "" : wn(He, t.subject_colors);
        let hn = `--sp-hl:${p};` + wi + _s(un.style, d);
        const vi = !G(He), $i = (() => {
          if (!Ee || !tn || !i && T !== Ce || Ue.span <= 1) return !1;
          const O = (K?.cell_times ?? E.cell_times)?.[T] ?? null, Z = S + Ue.span - 1, ce = je[Z], Ke = this.getManualRowForDate(t, ce, Z, ye?.[B]), ki = (Ke?.cell_times ?? ce?.cell_times)?.[T] ?? null, pn = O?.start || K?.start || E.start, gn = ki?.end || Ke?.end || ce?.end;
          return !!pn && !!gn && this.isNowBetween(pn, gn);
        })(), Mt = Et && vi && (Ee && (jt || $i)) && t.highlight_current_text && h && (i || r >= 0 && T === r) ? h : "";
        return Mt && (hn += `color:${Mt};`), c`<td ?data-day-start=${i && B > 0 && B % Pe === 0} class=${yi} style=${hn} rowspan=${Ue.span} @mouseenter=${(O) => this.updatePreviewTooltip(t, O)} @click=${(O) => this.handlePreviewCell(t, O, S, T, J(B), Ue.span)}>${this.renderCell(He, t, !!cn, Mt, dn, this.getDatedCellDetails(t, K ?? E, T, J(B), te.entries), un.colors)}${rt.notes.map((O) => c`<div class="datedNote" style=${Pn(O)}
          title=${W(this) ? "Hinweis bearbeiten" : f}
          role=${W(this) ? "button" : f} tabindex=${W(this) ? "0" : f}
          @click=${(Z) => this.handlePreviewNote(t, Z, K ?? E, T, J(B), O)}
          @keydown=${(Z) => {
          W(this) && (Z.key === "Enter" || Z.key === " ") && (Z.preventDefault(), this.handlePreviewNote(t, Z, K ?? E, T, J(B), O));
        }}>${O.text}</div>`)}</td>`;
      })}
                  </tr>
                `;
    })}
            </tbody>
          </table>
          ${sn.length ? c`<div class="upcomingNotes"><strong>Anstehende Termine</strong>
            ${sn.map((b) => c`<div class="datedNote" style=${Pn(b)}
              title=${W(this) ? "Hinweis bearbeiten" : f}
              role=${W(this) ? "button" : f} tabindex=${W(this) ? "0" : f}
              @click=${(S) => this.handlePreviewNote(t, S, { time: b.periods[0] }, 0, /* @__PURE__ */ new Date(`${b.date}T12:00:00`), b)}
              @keydown=${(S) => {
      W(this) && (S.key === "Enter" || S.key === " ") && (S.preventDefault(), this.handlePreviewNote(t, S, { time: b.periods[0] }, 0, /* @__PURE__ */ new Date(`${b.date}T12:00:00`), b));
    }}><strong>${b.text}</strong><br>${Wn(b).detail}</div>`)}
          </div>` : f}
          ${V?.warnings.map((b) => c`<div class="datedWarning" role="status">${b}</div>`)}
          ${te.warnings.map((b) => c`<div class="datedWarning" role="status">${b}</div>`)}
          ${this.viewWarning(t, Q) ? c`<div class="datedWarning" role="status">${this.viewWarning(t, Q)}</div>` : f}
          ${t.holiday_calendar_entity ? (this._holidays?.displayWarnings(!0) ?? []).map((b) => c`<div class="datedWarning" role="status">${b}</div>`) : f}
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
}, Ve.styles = Yn`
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
`, Ve);
dt = /* @__PURE__ */ new WeakMap();
ut = /* @__PURE__ */ new WeakMap();
ht = /* @__PURE__ */ new WeakMap();
pt = /* @__PURE__ */ new WeakMap();
gt = /* @__PURE__ */ new WeakMap();
mt = /* @__PURE__ */ new WeakMap();
ft = /* @__PURE__ */ new WeakMap();
_t = /* @__PURE__ */ new WeakMap();
se([
  ii({ attribute: !1 })
], re.prototype, "hass", 1);
se([
  _e()
], re.prototype, "config", 1);
se([
  _e()
], re.prototype, "_rowsCache", 1);
se([
  _e()
], re.prototype, "_noData", 1);
se([
  _e()
], re.prototype, "_noDataMsg", 1);
se([
  _e()
], re.prototype, "_jsonRows", 1);
se([
  _e()
], re.prototype, "_jsonStatus", 1);
se([
  _e()
], re.prototype, "_jsonError", 1);
let Me = re;
function W(t) {
  for (let e = t; e; e = e.parentNode ?? e.host)
    if (e.localName === "hui-dialog-edit-card") return e;
  return null;
}
function yt(t, e, n) {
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
function xs(t) {
  return (t ?? "").split(",").map((e) => e.trim()).filter((e) => e.length > 0);
}
function Ss(t) {
  return (t ?? []).map((e) => (e ?? "").toString().trim()).filter(Boolean).join(", ");
}
const Vt = class extends Re {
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
    }, this._datedToday = D(/* @__PURE__ */ new Date());
  }
  connectedCallback() {
    super.connectedCallback(), this._previewDialog = W(this), this._previewDialog?.addEventListener("stundenplan-edit-cell", this._onPreviewCell), this._previewDialog?.addEventListener("stundenplan-add-note", this._onPreviewNote), this._previewDialog?.addEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip), this.ensureUiLoaded(), this.ensureEntitySubscription(), this.refreshDatedDay(), this._datedDayTimer = window.setInterval(() => this.refreshDatedDay(), 6e4);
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
    const e = D(/* @__PURE__ */ new Date());
    e !== this._datedToday && (this._datedToday = e, this.requestUpdate());
  }
  async openPreviewNote(e) {
    const { config: n, date: i, period: s, note: r, sourceText: a } = e.detail ?? {};
    if (!(!this._config || JSON.stringify(n) !== JSON.stringify(this._config) || !ie(i) || !s) && !(!r && this._config.source_type === "manual" && !this._open.dates)) {
      if (e.preventDefault(), e.stopPropagation(), this._open = { ...this._open, dates: !0 }, this._datedReadOnly = !1, r) {
        const o = /* @__PURE__ */ new Date(`${i}T12:00:00`), l = (this._config.dated_entries ?? []).findIndex((h) => {
          const g = Pt({ dated_entries: [h] }).entries;
          return ot(a, { time: s }, 0, o, g).notes.some((m) => m.text === r.text && (m.color || "") === (r.color || "") && (m.background || "") === (r.background || ""));
        });
        if (l < 0) {
          this._datedReadOnly = !0, this.requestUpdate();
          return;
        }
        this._datedOpen = l, this.requestUpdate(), await this.updateComplete;
        const d = this.shadowRoot.querySelector(`[data-entry-index="${l}"]`), p = d?.closest(".pastDatedEntries");
        p && (p.open = !0);
        const u = d?.querySelector("input[data-note-text]");
        u?.scrollIntoView({ block: "nearest" }), u?.focus({ preventScroll: !0 });
        return;
      }
      await this.addDatedNote(i, s);
    }
  }
  async addDatedNote(e, n) {
    this._datedDraftEntry ?? (this._datedDraftEntry = { action: "note", match: "period", text: "", dates: [], periods: [] }), this._datedOpen = -1, this.updateDatedEntry(-1, { ...e ? { dates: [e] } : {}, ...n ? { periods: [n] } : {} }), await this.updateComplete;
    const i = this.shadowRoot.querySelector(`[data-entry-index="${this._datedOpen}"] input[data-note-text]`);
    i?.scrollIntoView({ block: "nearest" }), i?.focus({ preventScroll: !0 });
  }
  async openPreviewCell(e) {
    const { config: n, rowIndex: i, dayIndex: s, week: r } = e.detail ?? {};
    if (!this._config || this._config.source_type !== "manual" || JSON.stringify(n) !== JSON.stringify(this._config)) return;
    const o = (r === "B" ? this._config.rows_b : this._config.rows)?.[i];
    if (!o || !Number.isInteger(i) || !F(o) && (!Number.isInteger(s) || s < 0 || s >= this._config.days.length) || (e.stopPropagation(), this._manualWeek = r === "B" ? "B" : "A", this._open = { ...this._open, manual: !0 }, this._rowOpen = { [i]: !0 }, this.requestUpdate(), await this.updateComplete, !this.isConnected)) return;
    const l = this.shadowRoot.querySelectorAll(".rowPanel")[i], d = F(o) ? l?.querySelector('ha-input[label="Pausentext"]') : l?.querySelectorAll(".lessonArea")[s];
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
    this._config = this.normalizeConfig(this.clone(e));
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
    this._config = e, yt(this, "config-changed", { config: e });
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
    const n = e === "entity" || e === "json" || e === "manual" || e === "sensor" || M(e) ? e : "manual", i = { ...this._config, source_type: n }, s = n === "family_json" && this._config.source_type === "sensor";
    if (n === "family_json" && !i.family_json && (i.family_json = ze(s ? { attribute: i.source_attribute, time_key: i.source_time_key } : {})), M(n) && !i.family_members) {
      const r = s ? i.source_entity_legacy || i.source_entity : n === "family" && this._config.source_type === "entity" ? i.source_entity_integration || i.source_entity : "";
      i.family_members = Ht([{ entity: r }]);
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
      s && (r = this.hass?.states?.[s]?.attributes?.week_offset_entity || di(s)), this.emit({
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
      replacements: [M(this._config.source_type) ? "Fächer für alle Kinder umbenennen." : "Fächer dauerhaft umbenennen oder an einzelnen Tagen ersetzen.", "M4 7h14l-3-3M20 17H6l3 3M18 7l-3 3M6 17l3-3"],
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
      s.hass = this.hass, e.source_type === "family_json" ? n = [...qn(this.hass, e).values()].flatMap((r) => Object.values(r.data?.weeks ?? {}).flatMap((a) => s.buildRowsFromArray({ ...e, source_time_key: "time" }, a) ?? [])) : n = e.source_type === "family" ? e.family_members.flatMap((r) => s.getRowsFromEntity({ ...e, source_time_key: "time" }, r.entity, "rows_table") ?? []) : s.getRowsResolved(e);
    }
    const i = [...e.hidden_subjects ?? []];
    for (const s of n ?? [])
      if (!F(s))
        for (const r of s.cells ?? [])
          for (const a of String(r).split(/\r?\n\s*\r?\n/)) {
            const o = li(a);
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
      const o = Jn(this.hass, this._config, a.getActiveWeek(this._config));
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
        </div>` : f}
        <div class="hint">Die Anzeige ändert sich nur, wenn die Schule eine andere Kursbezeichnung liefert. Voraussetzung: Suite ab v0.5.0 mit neuer Schulmanager-Schnittstelle und Schulmanager Online ab v0.14.0. Eigene Umbenennungen haben Vorrang; Filter und Fachfarben bleiben unverändert.</div><hr>` : f}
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
      !l || !d || (this._aliasDraft = null, this.setValue("subject_aliases", Qn([...e.filter((p) => p.subject !== n.original), { subject: l, name: d }])));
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
    if (!this._open.filters) return this.renderSection("Inhalte filtern", "filters", f);
    const e = this._config.hidden_subjects ?? [], n = this.getFilterSubjects(), i = new Me();
    i.hass = this.hass;
    const s = Bi(this.hass, this._config, i.getActiveWeek(this._config)), r = this.renderCardSubjectFilters(e, n, !!s);
    return this.renderSection("Inhalte filtern", "filters", c`
      ${s ? c`<div class="infoBox suiteFilters" data-suite-filters>
        <strong>Bereits durch die Suite ausgeblendet</strong>
        ${s.courses === null ? c`<p>Diese Suite-Version übermittelt noch keine Liste der ausgeblendeten Kurse.</p>` : s.courses.length ? c`<ul style="margin:8px 0;padding-left:20px;overflow-wrap:anywhere">
            ${s.courses.map((a) => c`<li>${a.label}</li>`)}
          </ul>` : c`<p>In der Suite sind keine Kurse ausgeblendet.</p>`}
        <div>Die Kursauswahl verwaltest du in den Einstellungen der Stundenplan Suite. Sie gilt für alle Karten mit dieser Quelle.</div>
      </div>
      <details class="additionalCardFilters">
        <summary>Zusätzliche Filter nur für diese Karte${e.length ? c`<span class="hint">${e.length} Fächer/Angebote zusätzlich ausgeblendet</span>` : f}</summary>
        ${r}
      </details>` : r}
    `);
  }
  renderCardSubjectFilters(e, n, i) {
    return c`
      <div class="hint">Wähle die Fächer/Angebote aus, an denen dein Kind nicht teilnimmt. Nur diese Karte wird gefiltert; die Quelldaten bleiben unverändert.</div>
      ${n.length ? c`<div class="subjectChoices" role="group" aria-label="Zum Ausblenden auswählen">
        ${n.map((s) => c`<label class="subjectChoice">
          <input type="checkbox" .checked=${e.some((r) => ke(r) === ke(s))}
            @change=${(r) => this.setValue("hidden_subjects", r.target.checked ? bt([...e, s]) : e.filter((a) => ke(a) !== ke(s)))}>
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
        <button type="button" class="spBtn" @click=${() => this.setValue("hidden_subjects", [])}>${i ? "Kartenfilter zurücksetzen" : "Alle Einträge wieder anzeigen"}</button>` : f}
    `;
  }
  updateDatedEntry(e, n) {
    if (e === -1 || e === -2) {
      const s = e === -1 ? "_datedDraftEntry" : "_datedReplacementDraft";
      if (!this[s]) return;
      if (this[s] = { ...this[s], ...n }, wt({ ...this[s], enabled: !0 })) {
        this.requestUpdate();
        return;
      }
      const r = this._config.dated_entries ?? [], a = this[s];
      this[s] = null, this._datedOpen = r.length, this.setValue("dated_entries", [...r, a]);
      return;
    }
    const i = [...this._config.dated_entries ?? []];
    i[e] = { ...i[e], ...n }, this.setValue("dated_entries", i);
  }
  renderDatedSettings(e = "note") {
    const n = e === "replace", i = n ? "replacements" : "dates", s = n ? "Fachnamen & Abweichungen" : "Termine und Hinweise eintragen";
    if (!this._open[i]) return this.renderSection(s, i, f);
    const r = this._config, a = r.dated_entries ?? [], o = a.map((h, g) => ({ raw: h, index: g })).filter(({ raw: h }) => h?.action === "replace" === n), l = o.filter(({ raw: h }) => !bn(h, this._datedToday));
    !n && this._datedDraftEntry && l.push({ raw: this._datedDraftEntry, index: -1 }), n && this._datedReplacementDraft && l.push({ raw: this._datedReplacementDraft, index: -2 });
    const d = o.filter(({ raw: h }) => bn(h, this._datedToday)), p = (h) => Array.isArray(h) ? h.join(", ") : typeof h == "string" ? h : "", u = ({ raw: h, index: g }) => {
      const m = h && typeof h == "object" ? h : {}, x = wt(h), $ = Ae(m), v = Wn(m, this._datedToday);
      return c`<details class="datedEntry" data-entry-index=${g} .open=${this._datedOpen === g}>
          <summary><span class="datedTitle">${n ? `${m.subject || "Fach"} → ${m.text || "Neuer Fachname"}` : v.title}</span><span class="datedMeta">${g < 0 ? "Entwurf · " : ""}${v.detail}</span>
            <button type="button" class="datedRemove" aria-label=${g < 0 ? "Entwurf verwerfen" : "Eintrag entfernen"}
              title=${g < 0 ? "Entwurf verwerfen" : `${v.title} entfernen`} @click=${(w) => {
        if (w.preventDefault(), w.stopPropagation(), this._datedOpen = -1, g < 0) {
          this[g === -1 ? "_datedDraftEntry" : "_datedReplacementDraft"] = null, this.requestUpdate();
          return;
        }
        this.setValue("dated_entries", a.filter((C, R) => R !== g));
      }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          </summary>
          <div class="datedFields">
            ${g < 0 ? c`<div class="hint">${n ? "Noch nicht übernommen. Erst mit ursprünglichem Fach, neuem Fachnamen und Datum wird daraus eine Abweichung." : "Noch nicht übernommen. Erst mit Text, Datum und Stunde wird daraus ein Termin. Weitere Fachklicks ändern nur diesen Entwurf."}</div>` : f}
            <label class="subjectChoice"><input type="checkbox" .checked=${m.enabled !== !1}
              @change=${(w) => this.updateDatedEntry(g, { enabled: w.target.checked })}><span>Aktiv</span></label>
            ${n ? c`<label>Ursprüngliches Fach<input type="text" .value=${m.subject ?? ""} placeholder="z. B. Sport oder Mathe"
              @change=${(w) => this.updateDatedEntry(g, { subject: w.target.value })}></label>` : $ ? f : c`<details class="legacyAssignment"><summary>Bisherige Fachzuordnung: ${m.subject || "nicht angegeben"}</summary>
              <div class="datedFields"><div class="hint">Dieser ältere Eintrag gilt weiterhin nur beim gewählten Fach. Für die Umstellung Unterrichtsstunden angeben; danach gilt er dort unabhängig vom Fachnamen.</div>
              <label>Fach für bisherigen Eintrag<input type="text" .value=${m.subject ?? ""} @change=${(w) => this.updateDatedEntry(g, { subject: w.target.value })}></label>
              <button type="button" class="spBtn" ?disabled=${!p(m.periods).trim()} @click=${() => {
        const w = { ...m, match: "period" };
        delete w.subject;
        const C = [...a];
        C[g] = w, this.setValue("dated_entries", C);
      }}>Auf Datum und Stunde umstellen</button></div>
            </details>`}
            <label>${m.action === "replace" ? "Neuer Fachname" : "Termin / Hinweis"}<input type="text" data-note-text .value=${m.text ?? ""}
              placeholder=${m.action === "replace" ? "z. B. Schwimmen" : "z. B. Schulaufgabe"}
              @change=${(w) => this.updateDatedEntry(g, { text: w.target.value })}></label>
            <label>${$ ? "Unterrichtsstunden" : "Stunden (optional)"}<input type="text" .value=${p(m.periods)} placeholder="z. B. 1, 2"
              @change=${(w) => this.updateDatedEntry(g, { periods: w.target.value })}></label>
            <div class="hint">${$ ? "Nummern der Unterrichtsstunden, z. B. 1 oder 1, 2. Der Termin gilt dort unabhängig vom Fachnamen." : "Leer lassen = alle Stunden des gewählten Fachs. Für einzelne Unterrichtsstunden z. B. 1, 2 eintragen."}</div>
            <div class="dateAdd"><label>Datum auswählen<input type="date" aria-label="Datum auswählen"></label>
              <button type="button" class="spBtn" @click=${(w) => {
        const C = w.currentTarget.parentElement.querySelector("input");
        if (!C.value || !C.checkValidity()) {
          C.reportValidity();
          return;
        }
        const R = p(m.dates ?? m.date).split(/[,;\n]/).map((N) => N.trim()).filter(Boolean);
        this.updateDatedEntry(g, { dates: [.../* @__PURE__ */ new Set([...R, C.value])] });
      }}>Datum hinzufügen</button>
            </div>
            <label>Termine (JJJJ-MM-TT, mit Komma getrennt)<textarea rows="2" .value=${p(m.dates ?? m.date)}
              @change=${(w) => this.updateDatedEntry(g, { dates: w.target.value })}></textarea></label>
            ${m.action !== "replace" ? c`<details class="datedColors"><summary>Hinweisfarben (optional)</summary>
              <div class="datedFields">
                <div class="hint">Färbt nur den Hinweis, nicht die Fachzelle. Ohne Auswahl bleibt die bisherige Darstellung erhalten.</div>
                ${this.renderColorPicker("Hinweis: Text", ne(m.color), (w) => this.updateDatedEntry(g, { color: ne(w) }), "#ffffff")}
                ${this.renderColorPicker("Hinweis: Hintergrund", ne(m.background), (w) => this.updateDatedEntry(g, { background: ne(w) }), "#ffeb3b", 0.25)}
              </div>
            </details>` : f}
            ${x ? c`<div class="hint" role="status">${x} Dieser Eintrag wird noch nicht angewendet.</div>` : f}
          </div>
        </details>`;
    };
    return this.renderSection(s, i, c`
      ${n ? c`${this.renderSubjectAliases()}<hr><strong>An bestimmten Tagen ersetzen</strong>` : f}
      ${n ? f : c`<div class="datedFields">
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
      ${n ? f : c`${this.renderToggle("show_upcoming_notes", "Anstehende Termine unter der Tabelle anzeigen")}
        <div class="hint">Standardmäßig aus. Hinweise in den Unterrichtsstunden bleiben sichtbar; gespeicherte Termine werden nicht gelöscht.</div>`}
      <div class="hint">${n ? "Gib das ursprüngliche Fach und den neuen Fachnamen ein, z. B. Schwimmen → Sport. Wähle die Tage, an denen die Änderung gelten soll. Die Quelldaten bleiben unverändert; kein automatischer Zweiwochenwechsel." : "Klicke auf „+ Termin hinzufügen“ oder auf ein Fach in der Vorschau, um einen Termin oder Hinweis anzulegen. Zukünftige Termine sind auch ohne geladenen Stundenplan über die Datumseingabe möglich. Vorhandene Hinweise kannst du zum Bearbeiten anklicken."}</div>
      ${!n && this._datedReadOnly ? c`<div class="hint" role="status">Dieser Hinweis gehört zu keinem lokalen Termin. Hinweise aus einem Kalender oder einer Sensorquelle bitte dort bearbeiten.</div>` : f}
      ${!n && r.source_type === "manual" ? c`<div class="hint">Solange dieser Bereich geöffnet ist, legt ein Vorschauklick einen Termin an. Zum Bearbeiten der Fächer diesen Bereich schließen.</div>` : f}
      ${l.length ? f : c`<div class="infoBox slim">${n ? "Keine aktuellen oder zukünftigen Abweichungen." : r.calendar_entity || r.dated_entries_entity ? "Keine aktuellen oder zukünftigen manuell eingetragenen Hinweise." : "Keine aktuellen oder zukünftigen Hinweise."}</div>`}
      ${l.map(u)}
      <button type="button" class="spBtn" @click=${async () => {
      if (!n) {
        await this.addDatedNote();
        return;
      }
      this._datedReplacementDraft ?? (this._datedReplacementDraft = { action: e, subject: "", text: "", dates: [] }), this._datedOpen = -2, this.requestUpdate(), await this.updateComplete;
      const h = this.shadowRoot.querySelector('[data-entry-index="-2"] input[type="text"]');
      h?.focus(), h?.scrollIntoView({ block: "nearest" });
    }}>${n ? "+ Abweichung hinzufügen" : "+ Termin hinzufügen"}</button>
      ${d.length ? c`<details class="pastDatedEntries">
        <summary>Vergangene Termine (${d.length})</summary>
        <div class="hint">Alle Termine dieser Einträge liegen vor heute. Sie bleiben bearbeitbar und im früheren Stundenplan sichtbar. Ein neuer zukünftiger Termin macht einen Eintrag wieder aktuell.</div>
        ${d.map(u)}
      </details>` : f}
      ${n ? c`<div class="hint">Erkennbare Ausfall- und Vertretungshinweise werden nicht ersetzt. Bei widersprüchlichen Abweichungen bleibt das Original stehen.</div>` : f}
      ${Pt(r, this.hass).warnings.map((h) => c`<div class="hint" role="status">${h}</div>`)}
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
        <div class="hint">Nur diese vollständigen Namen werden erkannt (Groß-/Kleinschreibung egal): ${Un.join(", ")}. Elternabende, Ferienbetreuung und andere Schultermine zählen nicht dazu. Der Kalender wird alle 5 Minuten für den angezeigten Zeitraum geprüft.</div>
        <label>Zusätzliche Ferienbezeichnungen<textarea rows="2" aria-label="Zusätzliche Ferienbezeichnungen"
          placeholder="Ein vollständiger Terminname pro Zeile"
          .value=${Qe(e.holiday_extra_titles).join(`
`)}
          @change=${(n) => this.setValue("holiday_extra_titles", Qe(n.target.value))}></textarea></label>
        <div class="hint">Nur eindeutige Bezeichnungen für schulfreie Tage ergänzen. Keine Teilwörter oder allgemeinen Schultermine.</div>
      </details>
    </div>`) : this.renderSection("Ferien", "holidays", f);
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
    if (!r || F(r)) return;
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
    if (!r || F(r)) return;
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
      const l = F(a), d = l ? `Pause · ${(a.time ?? "").toString()}` : `Stunde · ${(a.time ?? "").toString()}`, p = a, u = (p.start ?? "").toString(), h = (p.end ?? "").toString(), g = (a.label ?? "Pause").toString();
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
                <div class="rowHeadMeta">${l ? g : `${u || "Start?"} – ${h || "Ende?"}`}</div>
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
                        .value=${h}
                        @input=${(m) => this.updateManualRow(o, { end: m?.target?.value ?? "" })}
                      ></ha-input>
                    </div>

                    <div class="cellsGrid">
                      ${n.map((m, x) => {
        const $ = (p.cells?.[x] ?? "").toString(), v = (Array.isArray(p.cell_styles) ? p.cell_styles?.[x] : void 0) ?? {}, w = typeof v?.bg_alpha == "number" && !Number.isNaN(v.bg_alpha) ? v.bg_alpha : 0.18;
        return c`
                          <div class="cellEditor">
                            <div class="cellEditorHead">${m}</div>

                            <textarea
                              class="lessonArea" rows="2"
                              .value=${$}
                              @input=${(C) => this.updateManualCell(o, x, C?.target?.value ?? "")}
                              placeholder="Fach&#10;Raum&#10;Lehrer + Info-Zeilen"
                            ></textarea>

                            <div class=${this._showCellStyles ? "cellStyles" : "cellStyles cellStyles--hidden"}>
                              ${this.renderColorPicker("Hintergrund", ai(v) ?? "", (C) => {
          const R = Ot(C);
          this.updateManualCellStyle(o, x, C ? { bg: C, bg_alpha: R.alpha } : { bg: "", bg_alpha: 0.18 });
        }, "#2196f3", w)}
                              ${this.renderColorPicker("Text", v.color ?? "", (C) => this.updateManualCellStyle(o, x, { color: C }), "#ffffff")}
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
    const o = Ot(n, s, r), l = a && o.alpha === 0 ? r : o.alpha, d = [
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
    ], p = (u, h) => {
      const g = Gt(u);
      g && i(`rgba(${g.r}, ${g.g}, ${g.b}, ${Math.round(h * 100) / 100})`);
    };
    return c`<fieldset class="colorPicker">
      <legend>${e}</legend>
      <div class="palette">
        ${d.map(([u, h]) => c`<button type="button" class="swatch"
          style=${`--swatch:${u}`} title=${h} aria-label=${`${e}: ${h}`}
          aria-pressed=${o.hex.toLowerCase() === u}
          @click=${() => p(u, l)}></button>`)}
        <input type="color" class="customColor" aria-label=${`${e}: eigene Farbe`}
          title="Eigene Farbe" .value=${o.hex} @input=${(u) => p(u.target.value, l)} />
      </div>
      <label class="opacityControl"><span>Transparenz</span>
        <input type="range" min="0" max="100" aria-label=${`${e}: Transparenz`}
          .value=${String(Math.round((1 - o.alpha) * 100))}
          @input=${(u) => p(o.hex, 1 - Number(u.target.value) / 100)} />
        <output>${Math.round((1 - o.alpha) * 100)}%</output>
      </label>
      <div class="colorFooter"><span class="colorPreview" style=${`background:${n || s}`}></span>
        ${a ? c`<button type="button" class="resetColor" aria-label=${`${e}: Kein Hintergrund`}
          aria-pressed=${n === "transparent"} @click=${() => i("transparent")}>Kein Hintergrund</button>` : f}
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
      const l = { ...this._config }, d = ui({ [i]: o })[i];
      d ? l[i] = d : delete l[i], this.emit(l);
    }, s, r, a);
    return c`<details class="subjectColors" data-lesson-status-colors>
      <summary>Ausfall & Änderungen</summary>
      <div class="hint">Gilt nur für diese Karte. Keine eigene Farbe bedeutet: Farben der Datenquelle verwenden. Bei Ausfall und Änderung in derselben Zelle hat der Ausfall beim Hintergrund Vorrang.</div>
      ${this.renderToggle("strike_cancelled_subject", "Ausgefallenes Fach durchstreichen")}
      <div class="stack">
        ${Object.values(qe).map((n) => c`
          ${e(`${n.label}: Hintergrund`, n.background, n.bg, n.alpha, !0)}
          ${e(`${n.label}: Text`, n.color, n.fg)}`)}
      </div>
    </details>`;
  }
  updateSubjectColor(e, n) {
    const i = [...this._config.subject_colors];
    i[e] = { ...i[e], ...n }, this.setValue("subject_colors", Kn(i));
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
    const n = getComputedStyle(this).getPropertyValue(e.theme).trim(), i = Ot(n, e.fallback).hex;
    return this.renderColorPicker(e.label, this._config[e.key] ?? "", (s) => {
      const r = { ...this._config }, a = Kt({ [e.key]: s })[e.key];
      a ? r[e.key] = a : delete r[e.key], this.emit(r);
    }, i);
  }
  renderTypographyInput(e) {
    return c`<ha-input
      label=${e.label} type="number" min=${e.min} max=${e.max} step="1"
      placeholder="Standard" .value=${String(this._config[e.key] ?? "")}
      @change=${(n) => {
      const i = It({ [e.key]: n.target.value })[e.key], s = { ...this._config };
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
        <div class="hint">Leere Felder übernehmen die gemeinsamen Einstellungen.</div>` : f}`;
  }
  renderFamilySources() {
    if (!this._open.sources) return f;
    const e = this._config.source_type === "family_json", n = ze(this._config.family_json), i = this._config.family_members, s = this.hass?.states ?? {}, r = e ? [] : Object.keys(s).filter((o) => o.startsWith("sensor.") && s[o]?.attributes?.view_service === 1).sort(), a = (o, l) => this.setValue(
      "family_members",
      Ht(this._config.family_members.map((d, p) => p === o ? { ...d, ...l } : d))
    );
    return c`${e ? c`<div class="hint">Wähle pro Kind einen JSON-Wochenplan mit denselben Stundenzeiten. Für Schulmanager Online passen die Voreinstellungen.</div>
      <div class="datedFields">
        <strong>Gemeinsame JSON-Einstellungen</strong>
        ${this.renderFamilyJsonFields(n, ze(), (o) => this.setValue("family_json", ze({ ...this._config.family_json, ...o })))}
      </div>` : c`<div class="hint">Wähle für jedes Kind einen eigenen Suite-Wochensensor mit denselben Stundenzeiten. Für kleine Bildschirme empfehlen wir „Ab heute“ mit einem weiteren Schultag.</div>`}
      ${i.map((o, l) => c`<div class="datedFields familyMember">
        <div class="aliasRule"><strong>Kind ${l + 1}</strong>
          ${i.length > 2 ? c`<button type="button" class="datedRemove" aria-label=${`Kind ${l + 1} entfernen`}
            @click=${() => this.setValue("family_members", i.filter((d, p) => p !== l))}>×</button>` : f}
        </div>
        <label>Anzeigename<input type="text" placeholder=${`Kind ${l + 1}`} .value=${o.name}
          @input=${(d) => a(l, { name: d.target.value })}></label>
        ${e ? this.renderFamilyJsonMember(o, n, (d) => a(l, d)) : c`<label>Wochensensor<select @change=${(d) => a(l, { entity: d.target.value })}>
          <option value="" .selected=${!o.entity}>Sensor auswählen</option>
          ${o.entity && !r.includes(o.entity) ? c`<option value=${o.entity} selected>${o.entity} (nicht verfügbar)</option>` : f}
          ${r.map((d) => c`<option value=${d} .selected=${o.entity === d}
            ?disabled=${i.some((p, u) => u !== l && p.entity === d)}>
            ${s[d].attributes.friendly_name || d} (${d})</option>`)}
        </select></label>`}
      </div>`)}
      <button type="button" class="spBtn" @click=${() => this.setValue("family_members", [...i, { name: "", entity: "" }])}>+ Kind hinzufügen</button>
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

            ${M(e.source_type) ? this.renderFamilySources() : f}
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

                  ${this.isHaEntityPickerAvailable() ? f : c`<ha-input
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

                  ${this.isHaEntityPickerAvailable() ? f : c`<ha-input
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
        ${e.rolling_week_only ? c`<div class="hint gridFull">Endet am Sonntag der Startwoche. Am Wochenende beginnt die Ansicht beim nächsten Schultag; auch „Nach der letzten Stunde“ bleibt wirksam.</div>` : f}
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
      ` : f}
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
      ` : f}
    `);
  }
  render() {
    if (!this._config) return c``;
    const e = this._config;
    return c`
      <div class="wrap">
        <div class="editorBrand"><img src=${Ki} alt="" width="32" height="32"><span>Stundenplan Card</span></div>
        ${this.renderSection(
      "Allgemein",
      "general",
      c`
<div class="generalDivider first">Grunddaten</div>
            <div class="grid2">
              <ha-input label="Titel der Karte" .value=${e.title ?? ""} @input=${(n) => this.onText(n, "title")}></ha-input>

              <ha-input
                label="Schultage (CSV)"
                .value=${Ss(e.days ?? [])}
                @input=${(n) => this.setValue("days", xs(n.target.value))}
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
        ${(e.source_type ?? "manual") === "manual" ? this.renderSection("Manueller Stundenplan", "manual", this.renderManualRows()) : f}
        ${this.renderFilterSettings()}
        ${M(e.source_type) ? this.renderSection("Fachnamen", "replacements", this._open.replacements ? this.renderSubjectAliases() : f) : this.renderDatedSettings("replace")}
        ${M(e.source_type) ? f : this.renderDatedSettings()}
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
          ` : f}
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
              ${e.show_time_column !== !1 ? this.renderToggle("highlight_current_time_text", "Aktuelle Zeit farbig anzeigen") : f}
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
              ${e.highlight_current_text ? this.renderConfigColor("Aktuelles Fach: Text", "highlight_current_text_color", "#ff1744") : f}
              ${e.highlight_current_time_text && e.show_time_column !== !1 ? this.renderConfigColor("Aktuelle Zeit: Text", "highlight_current_time_text_color", "#ff9100") : f}
            </div>
          `
    )}
        ${this.renderSection(
      "Hintergründe & Linien",
      "appearance",
      c`
        <div class="hint">Optional für transparente Dashboards. Zurücksetzen verwendet wieder Theme oder CSS-Vorgaben. Eigene Fachfarben und Highlights bleiben erhalten.</div>
        <div class="stack">
          ${Xt.map((n) => this.renderAppearanceColor(n))}
        </div>
      `
    )}
      </div>
    `;
  }
};
Vt.properties = {
  hass: {},
  _config: { state: !0 }
}, Vt.styles = Yn`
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
let gi = Vt;
se([
  _e()
], gi.prototype, "_open", 2);
customElements.get("stundenplan-card") || customElements.define("stundenplan-card", Me);
customElements.get("stundenplan-card-editor") || customElements.define("stundenplan-card-editor", gi);
window.__STUNDENPLAN_CARD_VERSION = "v3.15.0";
console.info("Stundenplan Card loaded:", window.__STUNDENPLAN_CARD_VERSION);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "stundenplan-card",
  name: "Stundenplan Card",
  description: "Stundenplan Card v3.15.0 (marker: STUNDENPLAN_CARD_v3.15.0)",
  preview: !0
});
export {
  Me as StundenplanCard,
  gi as StundenplanCardEditor
};
