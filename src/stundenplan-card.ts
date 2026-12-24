import { collectEntries, applyDatedEntries, validateEntry, isPastEntry, dateKey, validDate, periodKey, isPeriodNote, entrySummary, pendingNotes } from "./dated-entries.js";
import { CalendarSource } from "./calendar-entries.js";
import { HolidaySource, holidayTitles, normalizeHolidayTitles, holidaysOnDate, holidayPeriod } from "./holiday-calendar.js";
import { normalizeSubjectColors, subjectColorStyle } from "./subject-colors.js";
import { parseTimeRange, timeLabelParts } from "./time-label.js";
import { suiteFilterInfo, timetableSourceAttributes } from "./suite-filters.js";
import { TimetableView, weekendOffset, weekKey, rowKey } from "./timetable-view.js";
import { FamilyView, familyGrid, familyMembers, isFamilySource, jsonFamilyViews } from "./family-view.js";
import { jsonFields } from "./family-json.js";
import { familyTargets, familyNoteError, collectFamilyNotes, familyCellNotes, sharedFamilyRows } from "./family-notes.js";
import { normalizeCellDetails, findCellDetails } from "./cell-details.js";
import cardBrandIcon from "./assets/icon-editor.png?inline";
import { displaySubject, normalizeSubjectAliases } from "./subject-aliases.js";
// Bundled Lit runtime: see THIRD_PARTY_NOTICES for its BSD-3-Clause license.
const Q = globalThis, $t = Q.ShadowRoot && (Q.ShadyCSS === void 0 || Q.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, vt = /* @__PURE__ */ Symbol(), Dt = /* @__PURE__ */ new WeakMap();
let Ft = class {
  constructor(t, e, s) {
    if (this._$cssResult$ = !0, s !== vt) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
    this.cssText = t, this.t = e;
  }
  get styleSheet() {
    let t = this.o;
    const e = this.t;
    if ($t && t === void 0) {
      const s = e !== void 0 && e.length === 1;
      s && (t = Dt.get(e)), t === void 0 && ((this.o = t = new CSSStyleSheet()).replaceSync(this.cssText), s && Dt.set(e, t));
    }
    return t;
  }
  toString() {
    return this.cssText;
  }
};
const ie = (r) => new Ft(typeof r == "string" ? r : r + "", void 0, vt), It = (r, ...t) => {
  const e = r.length === 1 ? r[0] : t.reduce((s, i, n) => s + ((o) => {
    if (o._$cssResult$ === !0) return o.cssText;
    if (typeof o == "number") return o;
    throw Error("Value passed to 'css' function must be a 'css' function result: " + o + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
  })(i) + r[n + 1], r[0]);
  return new Ft(e, r, vt);
}, re = (r, t) => {
  if ($t) r.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
  else for (const e of t) {
    const s = document.createElement("style"), i = Q.litNonce;
    i !== void 0 && s.setAttribute("nonce", i), s.textContent = e.cssText, r.appendChild(s);
  }
}, Mt = $t ? (r) => r : (r) => r instanceof CSSStyleSheet ? ((t) => {
  let e = "";
  for (const s of t.cssRules) e += s.cssText;
  return ie(e);
})(r) : r;
const { is: ne, defineProperty: oe, getOwnPropertyDescriptor: ae, getOwnPropertyNames: le, getOwnPropertySymbols: ce, getPrototypeOf: he } = Object, dt = globalThis, Tt = dt.trustedTypes, ue = Tt ? Tt.emptyScript : "", de = dt.reactiveElementPolyfillSupport, V = (r, t) => r, at = { toAttribute(r, t) {
  switch (t) {
    case Boolean:
      r = r ? ue : null;
      break;
    case Object:
    case Array:
      r = r == null ? r : JSON.stringify(r);
  }
  return r;
}, fromAttribute(r, t) {
  let e = r;
  switch (t) {
    case Boolean:
      e = r !== null;
      break;
    case Number:
      e = r === null ? null : Number(r);
      break;
    case Object:
    case Array:
      try {
        e = JSON.parse(r);
      } catch {
        e = null;
      }
  }
  return e;
} }, bt = (r, t) => !ne(r, t), Rt = { attribute: !0, type: String, converter: at, reflect: !1, useDefault: !1, hasChanged: bt };
Symbol.metadata ??= /* @__PURE__ */ Symbol("metadata"), dt.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
let N = class extends HTMLElement {
  static addInitializer(t) {
    this._$Ei(), (this.l ??= []).push(t);
  }
  static get observedAttributes() {
    return this.finalize(), this._$Eh && [...this._$Eh.keys()];
  }
  static createProperty(t, e = Rt) {
    if (e.state && (e.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(t) && ((e = Object.create(e)).wrapped = !0), this.elementProperties.set(t, e), !e.noAccessor) {
      const s = /* @__PURE__ */ Symbol(), i = this.getPropertyDescriptor(t, s, e);
      i !== void 0 && oe(this.prototype, t, i);
    }
  }
  static getPropertyDescriptor(t, e, s) {
    const { get: i, set: n } = ae(this.prototype, t) ?? { get() {
      return this[e];
    }, set(o) {
      this[e] = o;
    } };
    return { get: i, set(o) {
      const l = i?.call(this);
      n?.call(this, o), this.requestUpdate(t, l, s);
    }, configurable: !0, enumerable: !0 };
  }
  static getPropertyOptions(t) {
    return this.elementProperties.get(t) ?? Rt;
  }
  static _$Ei() {
    if (this.hasOwnProperty(V("elementProperties"))) return;
    const t = he(this);
    t.finalize(), t.l !== void 0 && (this.l = [...t.l]), this.elementProperties = new Map(t.elementProperties);
  }
  static finalize() {
    if (this.hasOwnProperty(V("finalized"))) return;
    if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(V("properties"))) {
      const e = this.properties, s = [...le(e), ...ce(e)];
      for (const i of s) this.createProperty(i, e[i]);
    }
    const t = this[Symbol.metadata];
    if (t !== null) {
      const e = litPropertyMetadata.get(t);
      if (e !== void 0) for (const [s, i] of e) this.elementProperties.set(s, i);
    }
    this._$Eh = /* @__PURE__ */ new Map();
    for (const [e, s] of this.elementProperties) {
      const i = this._$Eu(e, s);
      i !== void 0 && this._$Eh.set(i, e);
    }
    this.elementStyles = this.finalizeStyles(this.styles);
  }
  static finalizeStyles(t) {
    const e = [];
    if (Array.isArray(t)) {
      const s = new Set(t.flat(1 / 0).reverse());
      for (const i of s) e.unshift(Mt(i));
    } else t !== void 0 && e.push(Mt(t));
    return e;
  }
  static _$Eu(t, e) {
    const s = e.attribute;
    return s === !1 ? void 0 : typeof s == "string" ? s : typeof t == "string" ? t.toLowerCase() : void 0;
  }
  constructor() {
    super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
  }
  _$Ev() {
    this._$ES = new Promise((t) => this.enableUpdating = t), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((t) => t(this));
  }
  addController(t) {
    (this._$EO ??= /* @__PURE__ */ new Set()).add(t), this.renderRoot !== void 0 && this.isConnected && t.hostConnected?.();
  }
  removeController(t) {
    this._$EO?.delete(t);
  }
  _$E_() {
    const t = /* @__PURE__ */ new Map(), e = this.constructor.elementProperties;
    for (const s of e.keys()) this.hasOwnProperty(s) && (t.set(s, this[s]), delete this[s]);
    t.size > 0 && (this._$Ep = t);
  }
  createRenderRoot() {
    const t = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
    return re(t, this.constructor.elementStyles), t;
  }
  connectedCallback() {
    this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((t) => t.hostConnected?.());
  }
  enableUpdating(t) {
  }
  disconnectedCallback() {
    this._$EO?.forEach((t) => t.hostDisconnected?.());
  }
  attributeChangedCallback(t, e, s) {
    this._$AK(t, s);
  }
  _$ET(t, e) {
    const s = this.constructor.elementProperties.get(t), i = this.constructor._$Eu(t, s);
    if (i !== void 0 && s.reflect === !0) {
      const n = (s.converter?.toAttribute !== void 0 ? s.converter : at).toAttribute(e, s.type);
      this._$Em = t, n == null ? this.removeAttribute(i) : this.setAttribute(i, n), this._$Em = null;
    }
  }
  _$AK(t, e) {
    const s = this.constructor, i = s._$Eh.get(t);
    if (i !== void 0 && this._$Em !== i) {
      const n = s.getPropertyOptions(i), o = typeof n.converter == "function" ? { fromAttribute: n.converter } : n.converter?.fromAttribute !== void 0 ? n.converter : at;
      this._$Em = i;
      const l = o.fromAttribute(e, n.type);
      this[i] = l ?? this._$Ej?.get(i) ?? l, this._$Em = null;
    }
  }
  requestUpdate(t, e, s, i = !1, n) {
    if (t !== void 0) {
      const o = this.constructor;
      if (i === !1 && (n = this[t]), s ??= o.getPropertyOptions(t), !((s.hasChanged ?? bt)(n, e) || s.useDefault && s.reflect && n === this._$Ej?.get(t) && !this.hasAttribute(o._$Eu(t, s)))) return;
      this.C(t, e, s);
    }
    this.isUpdatePending === !1 && (this._$ES = this._$EP());
  }
  C(t, e, { useDefault: s, reflect: i, wrapped: n }, o) {
    s && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(t) && (this._$Ej.set(t, o ?? e ?? this[t]), n !== !0 || o !== void 0) || (this._$AL.has(t) || (this.hasUpdated || s || (e = void 0), this._$AL.set(t, e)), i === !0 && this._$Em !== t && (this._$Eq ??= /* @__PURE__ */ new Set()).add(t));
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
      if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
        for (const [i, n] of this._$Ep) this[i] = n;
        this._$Ep = void 0;
      }
      const s = this.constructor.elementProperties;
      if (s.size > 0) for (const [i, n] of s) {
        const { wrapped: o } = n, l = this[i];
        o !== !0 || this._$AL.has(i) || l === void 0 || this.C(i, void 0, n, l);
      }
    }
    let t = !1;
    const e = this._$AL;
    try {
      t = this.shouldUpdate(e), t ? (this.willUpdate(e), this._$EO?.forEach((s) => s.hostUpdate?.()), this.update(e)) : this._$EM();
    } catch (s) {
      throw t = !1, this._$EM(), s;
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
    this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
  }
  updated(t) {
  }
  firstUpdated(t) {
  }
};
N.elementStyles = [], N.shadowRootOptions = { mode: "open" }, N[V("elementProperties")] = /* @__PURE__ */ new Map(), N[V("finalized")] = /* @__PURE__ */ new Map(), de?.({ ReactiveElement: N }), (dt.reactiveElementVersions ??= []).push("2.1.2");
const xt = globalThis, jt = (r) => r, lt = xt.trustedTypes, Ot = lt ? lt.createPolicy("lit-html", { createHTML: (r) => r }) : void 0, Jt = "$lit$", C = `lit$${Math.random().toFixed(9).slice(2)}$`, Vt = "?" + C, _e = `<${Vt}>`, j = document, Y = () => j.createComment(""), K = (r) => r === null || typeof r != "object" && typeof r != "function", kt = Array.isArray, pe = (r) => kt(r) || typeof r?.[Symbol.iterator] == "function", ft = `[ 	
\f\r]`, J = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, Wt = /-->/g, Pt = />/g, T = RegExp(`>|${ft}(?:([^\\s"'>=/]+)(${ft}*=${ft}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), Nt = /'/g, Ut = /"/g, Yt = /^(?:script|style|textarea|title)$/i, ge = (r) => (t, ...e) => ({ _$litType$: r, strings: t, values: e }), d = ge(1), H = /* @__PURE__ */ Symbol.for("lit-noChange"), f = /* @__PURE__ */ Symbol.for("lit-nothing"), Ht = /* @__PURE__ */ new WeakMap(), R = j.createTreeWalker(j, 129);
function Kt(r, t) {
  if (!kt(r) || !r.hasOwnProperty("raw")) throw Error("invalid template strings array");
  return Ot !== void 0 ? Ot.createHTML(t) : t;
}
const fe = (r, t) => {
  const e = r.length - 1, s = [];
  let i, n = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = J;
  for (let l = 0; l < e; l++) {
    const a = r[l];
    let c, _, h = -1, p = 0;
    for (; p < a.length && (o.lastIndex = p, _ = o.exec(a), _ !== null); ) p = o.lastIndex, o === J ? _[1] === "!--" ? o = Wt : _[1] !== void 0 ? o = Pt : _[2] !== void 0 ? (Yt.test(_[2]) && (i = RegExp("</" + _[2], "g")), o = T) : _[3] !== void 0 && (o = T) : o === T ? _[0] === ">" ? (o = i ?? J, h = -1) : _[1] === void 0 ? h = -2 : (h = o.lastIndex - _[2].length, c = _[1], o = _[3] === void 0 ? T : _[3] === '"' ? Ut : Nt) : o === Ut || o === Nt ? o = T : o === Wt || o === Pt ? o = J : (o = T, i = void 0);
    const u = o === T && r[l + 1].startsWith("/>") ? " " : "";
    n += o === J ? a + _e : h >= 0 ? (s.push(c), a.slice(0, h) + Jt + a.slice(h) + C + u) : a + C + (h === -2 ? l : u);
  }
  return [Kt(r, n + (r[e] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), s];
};
class Z {
  constructor({ strings: t, _$litType$: e }, s) {
    let i;
    this.parts = [];
    let n = 0, o = 0;
    const l = t.length - 1, a = this.parts, [c, _] = fe(t, e);
    if (this.el = Z.createElement(c, s), R.currentNode = this.el.content, e === 2 || e === 3) {
      const h = this.el.content.firstChild;
      h.replaceWith(...h.childNodes);
    }
    for (; (i = R.nextNode()) !== null && a.length < l; ) {
      if (i.nodeType === 1) {
        if (i.hasAttributes()) for (const h of i.getAttributeNames()) if (h.endsWith(Jt)) {
          const p = _[o++], u = i.getAttribute(h).split(C), g = /([.?@])?(.*)/.exec(p);
          a.push({ type: 1, index: n, name: g[2], strings: u, ctor: g[1] === "." ? ye : g[1] === "?" ? we : g[1] === "@" ? $e : _t }), i.removeAttribute(h);
        } else h.startsWith(C) && (a.push({ type: 6, index: n }), i.removeAttribute(h));
        if (Yt.test(i.tagName)) {
          const h = i.textContent.split(C), p = h.length - 1;
          if (p > 0) {
            i.textContent = lt ? lt.emptyScript : "";
            for (let u = 0; u < p; u++) i.append(h[u], Y()), R.nextNode(), a.push({ type: 2, index: ++n });
            i.append(h[p], Y());
          }
        }
      } else if (i.nodeType === 8) if (i.data === Vt) a.push({ type: 2, index: n });
      else {
        let h = -1;
        for (; (h = i.data.indexOf(C, h + 1)) !== -1; ) a.push({ type: 7, index: n }), h += C.length - 1;
      }
      n++;
    }
  }
  static createElement(t, e) {
    const s = j.createElement("template");
    return s.innerHTML = t, s;
  }
}
function L(r, t, e = r, s) {
  if (t === H) return t;
  let i = s !== void 0 ? e._$Co?.[s] : e._$Cl;
  const n = K(t) ? void 0 : t._$litDirective$;
  return i?.constructor !== n && (i?._$AO?.(!1), n === void 0 ? i = void 0 : (i = new n(r), i._$AT(r, e, s)), s !== void 0 ? (e._$Co ??= [])[s] = i : e._$Cl = i), i !== void 0 && (t = L(r, i._$AS(r, t.values), i, s)), t;
}
class me {
  constructor(t, e) {
    this._$AV = [], this._$AN = void 0, this._$AD = t, this._$AM = e;
  }
  get parentNode() {
    return this._$AM.parentNode;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  u(t) {
    const { el: { content: e }, parts: s } = this._$AD, i = (t?.creationScope ?? j).importNode(e, !0);
    R.currentNode = i;
    let n = R.nextNode(), o = 0, l = 0, a = s[0];
    for (; a !== void 0; ) {
      if (o === a.index) {
        let c;
        a.type === 2 ? c = new q(n, n.nextSibling, this, t) : a.type === 1 ? c = new a.ctor(n, a.name, a.strings, this, t) : a.type === 6 && (c = new ve(n, this, t)), this._$AV.push(c), a = s[++l];
      }
      o !== a?.index && (n = R.nextNode(), o++);
    }
    return R.currentNode = j, i;
  }
  p(t) {
    let e = 0;
    for (const s of this._$AV) s !== void 0 && (s.strings !== void 0 ? (s._$AI(t, s, e), e += s.strings.length - 2) : s._$AI(t[e])), e++;
  }
}
class q {
  get _$AU() {
    return this._$AM?._$AU ?? this._$Cv;
  }
  constructor(t, e, s, i) {
    this.type = 2, this._$AH = f, this._$AN = void 0, this._$AA = t, this._$AB = e, this._$AM = s, this.options = i, this._$Cv = i?.isConnected ?? !0;
  }
  get parentNode() {
    let t = this._$AA.parentNode;
    const e = this._$AM;
    return e !== void 0 && t?.nodeType === 11 && (t = e.parentNode), t;
  }
  get startNode() {
    return this._$AA;
  }
  get endNode() {
    return this._$AB;
  }
  _$AI(t, e = this) {
    t = L(this, t, e), K(t) ? t === f || t == null || t === "" ? (this._$AH !== f && this._$AR(), this._$AH = f) : t !== this._$AH && t !== H && this._(t) : t._$litType$ !== void 0 ? this.$(t) : t.nodeType !== void 0 ? this.T(t) : pe(t) ? this.k(t) : this._(t);
  }
  O(t) {
    return this._$AA.parentNode.insertBefore(t, this._$AB);
  }
  T(t) {
    this._$AH !== t && (this._$AR(), this._$AH = this.O(t));
  }
  _(t) {
    this._$AH !== f && K(this._$AH) ? this._$AA.nextSibling.data = t : this.T(j.createTextNode(t)), this._$AH = t;
  }
  $(t) {
    const { values: e, _$litType$: s } = t, i = typeof s == "number" ? this._$AC(t) : (s.el === void 0 && (s.el = Z.createElement(Kt(s.h, s.h[0]), this.options)), s);
    if (this._$AH?._$AD === i) this._$AH.p(e);
    else {
      const n = new me(i, this), o = n.u(this.options);
      n.p(e), this.T(o), this._$AH = n;
    }
  }
  _$AC(t) {
    let e = Ht.get(t.strings);
    return e === void 0 && Ht.set(t.strings, e = new Z(t)), e;
  }
  k(t) {
    kt(this._$AH) || (this._$AH = [], this._$AR());
    const e = this._$AH;
    let s, i = 0;
    for (const n of t) i === e.length ? e.push(s = new q(this.O(Y()), this.O(Y()), this, this.options)) : s = e[i], s._$AI(n), i++;
    i < e.length && (this._$AR(s && s._$AB.nextSibling, i), e.length = i);
  }
  _$AR(t = this._$AA.nextSibling, e) {
    for (this._$AP?.(!1, !0, e); t !== this._$AB; ) {
      const s = jt(t).nextSibling;
      jt(t).remove(), t = s;
    }
  }
  setConnected(t) {
    this._$AM === void 0 && (this._$Cv = t, this._$AP?.(t));
  }
}
class _t {
  get tagName() {
    return this.element.tagName;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  constructor(t, e, s, i, n) {
    this.type = 1, this._$AH = f, this._$AN = void 0, this.element = t, this.name = e, this._$AM = i, this.options = n, s.length > 2 || s[0] !== "" || s[1] !== "" ? (this._$AH = Array(s.length - 1).fill(new String()), this.strings = s) : this._$AH = f;
  }
  _$AI(t, e = this, s, i) {
    const n = this.strings;
    let o = !1;
    if (n === void 0) t = L(this, t, e, 0), o = !K(t) || t !== this._$AH && t !== H, o && (this._$AH = t);
    else {
      const l = t;
      let a, c;
      for (t = n[0], a = 0; a < n.length - 1; a++) c = L(this, l[s + a], e, a), c === H && (c = this._$AH[a]), o ||= !K(c) || c !== this._$AH[a], c === f ? t = f : t !== f && (t += (c ?? "") + n[a + 1]), this._$AH[a] = c;
    }
    o && !i && this.j(t);
  }
  j(t) {
    t === f ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, t ?? "");
  }
}
class ye extends _t {
  constructor() {
    super(...arguments), this.type = 3;
  }
  j(t) {
    this.element[this.name] = t === f ? void 0 : t;
  }
}
class we extends _t {
  constructor() {
    super(...arguments), this.type = 4;
  }
  j(t) {
    this.element.toggleAttribute(this.name, !!t && t !== f);
  }
}
class $e extends _t {
  constructor(t, e, s, i, n) {
    super(t, e, s, i, n), this.type = 5;
  }
  _$AI(t, e = this) {
    if ((t = L(this, t, e, 0) ?? f) === H) return;
    const s = this._$AH, i = t === f && s !== f || t.capture !== s.capture || t.once !== s.once || t.passive !== s.passive, n = t !== f && (s === f || i);
    i && this.element.removeEventListener(this.name, this, s), n && this.element.addEventListener(this.name, this, t), this._$AH = t;
  }
  handleEvent(t) {
    typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, t) : this._$AH.handleEvent(t);
  }
}
class ve {
  constructor(t, e, s) {
    this.element = t, this.type = 6, this._$AN = void 0, this._$AM = e, this.options = s;
  }
  get _$AU() {
    return this._$AM._$AU;
  }
  _$AI(t) {
    L(this, t);
  }
}
const be = xt.litHtmlPolyfillSupport;
be?.(Z, q), (xt.litHtmlVersions ??= []).push("3.3.2");
const xe = (r, t, e) => {
  const s = e?.renderBefore ?? t;
  let i = s._$litPart$;
  if (i === void 0) {
    const n = e?.renderBefore ?? null;
    s._$litPart$ = i = new q(t.insertBefore(Y(), n), n, void 0, e ?? {});
  }
  return i._$AI(r), i;
};
const St = globalThis;
class U extends N {
  constructor() {
    super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
  }
  createRenderRoot() {
    const t = super.createRenderRoot();
    return this.renderOptions.renderBefore ??= t.firstChild, t;
  }
  update(t) {
    const e = this.render();
    this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(t), this._$Do = xe(e, this.renderRoot, this.renderOptions);
  }
  connectedCallback() {
    super.connectedCallback(), this._$Do?.setConnected(!0);
  }
  disconnectedCallback() {
    super.disconnectedCallback(), this._$Do?.setConnected(!1);
  }
  render() {
    return H;
  }
}
U._$litElement$ = !0, U.finalized = !0, St.litElementHydrateSupport?.({ LitElement: U });
const ke = St.litElementPolyfillSupport;
ke?.({ LitElement: U });
(St.litElementVersions ??= []).push("4.2.2");
const Se = { attribute: !0, type: String, converter: at, reflect: !1, hasChanged: bt }, Ae = (r = Se, t, e) => {
  const { kind: s, metadata: i } = e;
  let n = globalThis.litPropertyMetadata.get(i);
  if (n === void 0 && globalThis.litPropertyMetadata.set(i, n = /* @__PURE__ */ new Map()), s === "setter" && ((r = Object.create(r)).wrapped = !0), n.set(e.name, r), s === "accessor") {
    const { name: o } = e;
    return { set(l) {
      const a = t.get.call(this);
      t.set.call(this, l), this.requestUpdate(o, a, r, !0, l);
    }, init(l) {
      return l !== void 0 && this.C(o, void 0, r, l), l;
    } };
  }
  if (s === "setter") {
    const { name: o } = e;
    return function(l) {
      const a = this[o];
      t.call(this, l), this.requestUpdate(o, a, r, !0, l);
    };
  }
  throw Error("Unsupported decorator location: " + s);
};
function Zt(r) {
  return (t, e) => typeof e == "object" ? Ae(r, t, e) : ((s, i, n) => {
    const o = i.hasOwnProperty(n);
    return i.constructor.createProperty(n, s), o ? Object.getOwnPropertyDescriptor(i, n) : void 0;
  })(r, t, e);
}
function M(r) {
  return Zt({ ...r, state: !0, attribute: !1 });
}
var Ee = Object.defineProperty, Ce = Object.getOwnPropertyDescriptor, qt = (r) => {
  throw TypeError(r);
}, $ = (r, t, e, s) => {
  for (var i = s > 1 ? void 0 : s ? Ce(t, e) : t, n = r.length - 1, o; n >= 0; n--)
    (o = r[n]) && (i = (s ? o(t, e, i) : o(i)) || i);
  return s && i && Ee(t, e, i), i;
}, Gt = (r, t, e) => t.has(r) || qt("Cannot " + e), k = (r, t, e) => (Gt(r, t, "read from private field"), e ? e.call(r) : t.get(r)), S = (r, t, e) => t.has(r) ? qt("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(r) : t.set(r, e), A = (r, t, e, s) => (Gt(r, t, "write to private field"), t.set(r, e), e), X, tt, et, st, it, rt, nt, ot;
function ct(r) {
  return !!r && r.break === !0;
}
function At(r) {
  return Math.min(1, Math.max(0, r));
}
function Qt(r) {
  if (!r) return null;
  const t = r.replace("#", "").trim();
  if (t.length !== 6) return null;
  const e = parseInt(t.slice(0, 2), 16), s = parseInt(t.slice(2, 4), 16), i = parseInt(t.slice(4, 6), 16);
  return [e, s, i].some((n) => Number.isNaN(n)) ? null : { r: e, g: s, b: i };
}
function De(r) {
  if (!r || typeof r != "object") return null;
  const t = {};
  return typeof r.bg == "string" && r.bg.trim() && (t.bg = r.bg.trim()), typeof r.color == "string" && r.color.trim() && (t.color = r.color.trim()), typeof r.border == "string" && r.border.trim() && (t.border = r.border.trim()), typeof r.bg_alpha == "number" && !Number.isNaN(r.bg_alpha) && (t.bg_alpha = At(r.bg_alpha)), Object.keys(t).length ? t : null;
}
function normalizeRowsForDays(r, t) {
  return (Array.isArray(r) ? r : []).map((e) => {
    if (ct(e))
      return { break: !0, time: (e.time ?? "").toString(), label: (e.label ?? "Pause").toString() };
    const s = Array.isArray(e?.cells) ? e.cells : [], i = Array.from({ length: t.length }, (a, c) => (s[c] ?? "").toString()), n = Array.isArray(e?.cell_styles) ? e.cell_styles : [], o = Array.from({ length: t.length }, (a, c) => De(n[c])), a = Array.isArray(e?.cell_times) ? Array.from({ length: t.length }, (c, l) => normalizeCellTime(e.cell_times[l])) : [], l = (e?.time ?? "").toString(), h = mt(l), f = (e?.start ?? "").toString().trim(), p = (e?.end ?? "").toString().trim(), u = {
      time: l,
      start: f || h.start || void 0,
      end: p || h.end || void 0,
      cells: i
    };
    u.subject_changes = normalizeSubjectChanges(e?.subject_changes);
    return o.some((c) => !!c) && (u.cell_styles = o), a.some((c) => !!c) && (u.cell_times = a), u;
  });
}
function Me(r) {
  if (!r?.bg) return null;
  const t = r.bg.trim();
  if (t.startsWith("rgba(") || t.startsWith("rgb(") || t.startsWith("var(")) return t;
  const e = Qt(t);
  if (!e) return t;
  const s = typeof r.bg_alpha == "number" ? At(r.bg_alpha) : 0.18;
  return `rgba(${e.r}, ${e.g}, ${e.b}, ${s})`;
}
function editorColor(value, fallback = "#2196f3", defaultAlpha = 1) {
  const text = String(value ?? "").trim();
  if (text.toLowerCase() === "transparent") return { hex: fallback, alpha: 0 };
  const hex = text.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (hex) {
    const full = hex[1].length === 3 ? [...hex[1]].map(x => x + x).join("") : hex[1];
    return { hex: "#" + full.slice(0, 6), alpha: full.length === 8 ? parseInt(full.slice(6), 16) / 255 : defaultAlpha };
  }
  const rgb = text.match(/^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)$/i);
  if (rgb) return {
    hex: "#" + rgb.slice(1, 4).map(x => Math.min(255, Number(x)).toString(16).padStart(2, "0")).join(""),
    alpha: rgb[4] == null ? 1 : At(Number(rgb[4]))
  };
  return { hex: fallback, alpha: defaultAlpha };
}
function Te(r, t) {
  const e = [], s = Me(r);
  return s && e.push(`background:${s}`), r?.color && e.push(`color:${r.color}`), e.push(`border:${r?.border ?? t}`), e.join(";") + ";";
}
function Lt(r, t) {
  const e = (r ?? "").toString().trim();
  if (!e) return `rgba(0,0,0,${t})`;
  if (e.startsWith("rgba(") || e.startsWith("rgb(") || e.startsWith("var(")) return e;
  if (e.startsWith("#")) {
    const s = Qt(e);
    return s ? `rgba(${s.r}, ${s.g}, ${s.b}, ${At(t)})` : e;
  }
  return e;
}
function mt(r) {
  return parseTimeRange(r);
}
function normalizeCellTime(r) {
  if (r == null) return null;
  if (typeof r == "string") {
    const t = r.trim(), e = mt(t);
    return t ? { time: t, start: e.start, end: e.end } : null;
  }
  if (typeof r != "object") return null;
  const t = (r.time ?? "").toString().trim(), e = mt(t), s = (r.start ?? "").toString().trim() || e.start, i = (r.end ?? "").toString().trim() || e.end;
  return t || s || i ? { time: t || (s && i ? `${s}-${i}` : ""), start: s || void 0, end: i || void 0 } : null;
}
function wt(r) {
  return (r ?? "").toString().trim().toLowerCase().replace(/\./g, "").replace(/\s+/g, "");
}
function Re(r) {
  switch (r) {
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
function Bt(r) {
  const t = new Date(Date.UTC(r.getFullYear(), r.getMonth(), r.getDate())), e = t.getUTCDay() === 0 ? 7 : t.getUTCDay();
  t.setUTCDate(t.getUTCDate() + 4 - e);
  const s = t.getUTCFullYear(), i = new Date(Date.UTC(s, 0, 4)), n = i.getUTCDay() === 0 ? 7 : i.getUTCDay(), o = new Date(i);
  // ISO week 1 contains January 4, not necessarily January 1.
  o.setUTCDate(i.getUTCDate() + (4 - n));
  const l = t.getTime() - o.getTime();
  return { isoWeek: 1 + Math.round(l / (10080 * 60 * 1e3)), isoYear: s };
}
function zt(r) {
  const t = (r ?? "").toString().trim().toUpperCase();
  return t === "A" || t === "B" ? t : null;
}
function yt(r) {
  const t = (r ?? "").toString().trim();
  // Treat single dash variants as empty, but keep "---" (used by Indiware as a visible placeholder).
  return !t || t === "-" || t === "–" || t === "—";
}
function subjectKey(value) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}
function normalizeHiddenSubjects(value) {
  const entries = Array.isArray(value) ? value : [];
  const unique = new Map();
  for (const entry of entries) {
    if (typeof entry !== "string") continue;
    const label = entry.trim().replace(/\s+/g, " ");
    if (label) unique.set(subjectKey(label), label);
  }
  return [...unique.values()];
}
function cellSubject(block) {
  return block.trim().split(/\r?\n/, 1)[0].trim();
}
function normalizeSubjectChanges(value) {
  const result = {};
  for (const day of ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]) {
    if (!Array.isArray(value?.[day])) continue;
    const entries = value[day].filter(entry => typeof entry?.current === "string" &&
      typeof entry?.original === "string" && entry.current.trim() && entry.original.trim())
      .map(entry => ({ current: entry.current, original: entry.original }));
    if (entries.length) result[day] = entries;
  }
  return result;
}
function filterHiddenSubjects(text, subjects) {
  if (!subjects?.length) return text;
  const hidden = new Set(subjects.map(subjectKey));
  // Blank lines separate independent lessons; never match teacher/room/note text.
  return text.split(/\r?\n\s*\r?\n/)
    .filter(block => !hidden.has(subjectKey(cellSubject(block))))
    .join("\n\n").trim();
}
function trimTrailingEmptyRows(r, t, e = (s, i, n) => s?.cells?.[n] ?? "") {
  const rows = Array.isArray(r) ? r : [], days = Array.isArray(t) ? t : [];
  let lastUsed = -1;
  rows.forEach((row, rowIndex) => {
    if (ct(row)) return;
    if (days.some((dayIndex, visibleIndex) => !yt(e(row, rowIndex, dayIndex, visibleIndex))))
      lastUsed = rowIndex;
  });
  return lastUsed >= 0 ? rows.slice(0, lastUsed + 1) : [];
}
function mergedCellTextKey(r) {
  const lines = (r ?? "").toString().replace(/\r/g, "").split("\n").map((line) => line.trim());
  const normalized = [];
  for (const line of lines) {
    if (/^(—|–|-)$/.test(line)) continue;
    if (!line) {
      if (normalized.length && normalized[normalized.length - 1] !== "") normalized.push("");
      continue;
    }
    normalized.push(line.replace(/\s+/g, " "));
  }
  while (normalized[normalized.length - 1] === "") normalized.pop();
  return normalized.join("\n");
}
function mergedCellStyleKey(r) {
  const style = De(r);
  if (!style) return "";
  const visible = {};
  if (style.bg) {
    visible.bg = style.bg;
    visible.bg_alpha = typeof style.bg_alpha == "number" ? style.bg_alpha : 0.18;
  }
  if (style.color) visible.color = style.color;
  if (style.border) visible.border = style.border;
  return Object.keys(visible).length ? JSON.stringify(visible) : "";
}
function mergedCellInfo(r, t, e) {
  const rows = Array.isArray(r) ? r : [];
  if (t < 0 || t >= rows.length || ct(rows[t])) return { covered: !1, span: 1 };
  const signature = (index) => {
    if (index < 0 || index >= rows.length || ct(rows[index])) return null;
    const info = e(rows[index], index) ?? {};
    const text = mergedCellTextKey(info.text);
    if (yt(text)) return null;
    return JSON.stringify([text, mergedCellStyleKey(info.style), info.notes ?? [], info.subjectChanges ?? [], info.cellDetails ?? []]);
  };
  const current = signature(t);
  if (!current) return { covered: !1, span: 1 };
  if (signature(t - 1) === current) return { covered: !0, span: 0 };
  let span = 1;
  while (signature(t + span) === current) span += 1;
  return { covered: !1, span };
}
function je(r) {
  const t = (r ?? "").toString().trim();
  if (!t.startsWith("sensor.")) return "";
  const e = t.slice(7), s = e.match(/^(.+)_woche$/i);
  if (s?.[1]) return `number.${s[1]}_woche_offset`;
  const i = e.match(/^stundenplan_woche_(.+)$/i);
  return i?.[1] ? `number.${i[1]}_woche_offset` : "";
}
function Oe(r) {
  const t = wt(r);
  return ["mo", "montag", "mon", "monday"].includes(t) ? 1 : ["di", "dienstag", "tue", "tues", "tuesday"].includes(t) ? 2 : ["mi", "mittwoch", "wed", "wednesday"].includes(t) ? 3 : ["do", "donnerstag", "thu", "thurs", "thursday"].includes(t) ? 4 : ["fr", "freitag", "fri", "friday"].includes(t) ? 5 : ["sa", "samstag", "sat", "saturday"].includes(t) ? 6 : ["so", "sonntag", "sun", "sunday"].includes(t) ? 7 : null;
}
const appearanceFields = [
  { key: "card_background", variable: "--stundenplan-card-background", label: "Kartenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "header_background", variable: "--stundenplan-header-background", label: "Tabellenkopf & Navigation", theme: "--secondary-background-color", fallback: "#eeeeee" },
  { key: "row_background", variable: "--stundenplan-row-background", label: "Zeilenhintergrund", theme: "--card-background-color", fallback: "#ffffff" },
  { key: "divider_color", variable: "--stundenplan-divider-color", label: "Trennlinien", theme: "--divider-color", fallback: "#e0e0e0" }
];
const lessonColorFields = {
  cancelled: { label: "Ausfall", background: "cancelled_background", color: "cancelled_text_color", bg: "#d32f2f", fg: "#ff5252", alpha: 0.20 },
  changed: { label: "Änderung", background: "changed_background", color: "changed_text_color", bg: "#f9a825", fg: "#ffb300", alpha: 0.18 }
};
function normalizeCssColor(value) {
  const color = typeof value === "string" ? value.trim() : "";
  return color && !/[;{}]/.test(color) && CSS.supports("color", color) ? color : "";
}
function normalizeLessonColors(config) {
  const result = {};
  for (const { background, color } of Object.values(lessonColorFields)) {
    for (const key of [background, color]) {
      const value = normalizeCssColor(config[key]);
      if (value) result[key] = value.toLowerCase() === "transparent" ? "transparent" : value;
    }
  }
  return result;
}
function cancelledSubjectParts(label) {
  return /^(Entfällt:\s*)(\S.*)$/iu.exec(label);
}
function lessonBlockStatus(block, changes) {
  const head = block.trim().split(/\r?\n/, 1)[0];
  if (cancelledSubjectParts(head)) return "cancelled";
  if (/\s*\(geändert\)$/iu.test(head) || changes.some(change => mergedCellTextKey(change.current) === mergedCellTextKey(block))) return "changed";
  return null;
}
function lessonCellAppearance(text, changes, style, config) {
  if (!Object.values(lessonColorFields).some(({ background, color }) => config[background] || config[color])) return { style, colors: {} };
  const statuses = new Set(text.split(/\n\s*\n/).map(block => lessonBlockStatus(block, changes)).filter(Boolean));
  const status = statuses.has("cancelled") ? "cancelled" : statuses.has("changed") ? "changed" : null;
  if (!status) return { style, colors: {} };
  const colors = {};
  for (const key of statuses) {
    const color = config[lessonColorFields[key].color];
    if (color) colors[key] = color;
  }
  const background = config[lessonColorFields[status].background];
  const adjusted = { ...style };
  if (background === "transparent") delete adjusted.bg;
  else if (background) Object.assign(adjusted, { bg: background, bg_alpha: 1 });
  if (Object.keys(colors).length && style?.color) {
    // The Suite styles the whole cell; custom text colors belong to individual entries.
    colors[status] ??= normalizeCssColor(style.color);
    delete adjusted.color;
  }
  return { style: adjusted, colors };
}
function datedNoteStyle(note) {
  const color = normalizeCssColor(note.color), background = normalizeCssColor(note.background);
  return `${color ? `color:${color};` : ""}${background ? `background-color:${background};` : ""}`;
}
function normalizeAppearance(config) {
  const values = {};
  for (const { key } of appearanceFields) {
    const value = normalizeCssColor(config[key]);
    if (value) values[key] = value;
  }
  return values;
}
const typographyFields = [
  { key: "font_size_subject", variable: "--stundenplan-font-size-subject", label: "Fächer (px)", min: 8, max: 64 },
  { key: "font_size_time", variable: "--stundenplan-font-size-time", label: "Stunden & Uhrzeiten (px)", min: 8, max: 64 },
  { key: "font_size_header", variable: "--stundenplan-font-size-header", label: "Wochentage / Tabellenkopf (px)", min: 8, max: 64 },
  { key: "font_size_details", variable: "--stundenplan-font-size-details", label: "Raum, Lehrer & Hinweise (px)", min: 8, max: 64 },
  { key: "row_height", variable: "--stundenplan-row-height", label: "Mindesthöhe der Stundenzeilen (px)", min: 24, max: 240 },
  { key: "header_table_gap", variable: "--stundenplan-header-table-gap", label: "Abstand Kopfzeile / Tabelle (px)", min: 0, max: 64 },
  { key: "font_size_title_compact", variable: "--stundenplan-font-size-title-compact", label: "Titelgröße kompakt (px)", min: 8, max: 64 }
];
function normalizeTypography(config) {
  const values = {};
  for (const { key, min, max } of typographyFields) {
    const raw = config[key];
    if ((typeof raw !== "number" && typeof raw !== "string") || String(raw).trim() === "") continue;
    const value = Number(raw);
    if (Number.isFinite(value) && (value > 0 || (min === 0 && value === 0))) values[key] = Math.max(min, Math.min(max, value));
  }
  return values;
}
var D;
const v = (D = class extends U {
  constructor() {
    super(...arguments), S(this, X), S(this, tt), S(this, et, []), S(this, st, !1), S(this, it, ""), S(this, rt, null), S(this, nt, "idle"), S(this, ot, ""), this._jsonUrlLast = "", this._lastWatchSig = null, this._lastWeekOffset = null, this._uiViewMode = null, this._uiPopupOpen = !1;
  }
  getGridOptions() {
    return { columns: "full" };
  }
  syncCalendar() {
    this.syncTimetable();
    this._calendar ??= new CalendarSource(() => this.requestUpdate());
    if (this.isConnected) void this._calendar.update(this.hass, isFamilySource(this.config?.source_type) ? "" : this.config?.calendar_entity ?? "");
    this._holidays ??= new HolidaySource(() => this.requestUpdate());
    if (this.isConnected && this.config) void this._holidays.update(this.hass,
      this.config.holiday_calendar_entity ?? "", this.getHolidayDates(this.config), this.config.holiday_extra_titles);
  }
  getColumnDates(config, rollingDates = null) {
    if (rollingDates?.length) return rollingDates;
    const header = this.hasTimetableView(config) || this.autoWeekend(config) ? null : this.getHeaderDaysFromEntity(config);
    const dates = header && header.length >= (config.days?.length ?? 0) ? header : null;
    const monday = this.mondayOfWeek(this.getBaseDate(config));
    return (config.days ?? []).map(label => {
      const weekday = Oe(label);
      if (!weekday) return null;
      if (dates) return dates.find(date => (date.getDay() || 7) === weekday) ?? null;
      const date = new Date(monday); date.setDate(date.getDate() + weekday - 1); return date;
    });
  }
  getHolidayDates(config) {
    const type = config.source_type ?? "manual";
    const hasPager = isFamilySource(type) || (!!config.week_offset_entity && (type === "entity" || (type === "sensor" && config.week_mode !== "off")));
    const rolling = (this._uiViewMode ?? config.view_mode) === "rolling" && (!hasPager || (this.getWeekOffsetValue(config) ?? 0) === 0);
    const dates = this.getColumnDates(config, rolling ? this.getRollingVisibleSlots(config, config.days_ahead ?? 0).map(slot => slot.date) : null);
    return this._uiPopupOpen ? [...dates, ...this.getColumnDates(config)] : dates;
  }
  collectDatedEntries(config) {
    const result = collectEntries({ ...config, dated_entries: [...(config.dated_entries ?? []), ...(this._calendar?.entries ?? [])] }, this.hass);
    result.warnings.push(...(this._calendar?.displayWarnings(!!cardEditDialog(this)) ?? []));
    return result;
  }
  timetableEntity(config) {
    if (!["entity", "sensor"].includes(config?.source_type)) return "";
    return (config.source_type === "entity" ? config.source_entity_integration || config.source_entity
      : config.source_entity_legacy || config.source_entity) ?? "";
  }
  hasTimetableView(config) {
    if (config?.week_mode !== "off" && (config?.source_entity_a || config?.source_entity_b)) return false;
    return this.hass?.states?.[this.timetableEntity(config)]?.attributes?.view_service === 1;
  }
  autoWeekend(config) {
    return (this.getWeekOffsetValue(config) ?? 0) === 0 ? weekendOffset(config.weekend_switch) : 0;
  }
  syncTimetable() {
    if (!this.config || !this.isConnected) return;
    const family = this.config.source_type === "family";
    if (!family && this._family) {
      this._family.reset();
      this._family = null;
      this._familyOffset = 0;
    }
    if (family || !this.hasTimetableView(this.config)) {
      if (this._timetable) { this._timetable.reset(); this._timetable = null; }
      if (!family) return;
    }
    let dates = this.getHolidayDates(this.config);
    if ((this._uiViewMode ?? this.config.view_mode) === "rolling" && !(this.getWeekOffsetValue(this.config) ?? 0)) {
      // Keep the request stable when the last lesson advances the visible day.
      const monday = this.mondayOfWeek(new Date());
      dates = Array.from({ length: 21 }, (_, index) => {
        const date = new Date(monday); date.setDate(date.getDate() + index); return date;
      });
    }
    if (family) {
      this._family ??= new FamilyView(() => this.requestUpdate());
      this._family.update(this.hass, this.config.family_members, dates);
    } else {
      this._timetable ??= new TimetableView(() => { this.recomputeRows(); this.requestUpdate(); });
      void this._timetable.update(this.hass, this.timetableEntity(this.config), dates);
    }
  }
  familyTable(config, dates) {
    // Suite arrays are always in weekday order, even if the user hides or reorders days.
    const source = { days:["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"], source_time_key:"time" };
    const views = config.source_type === "family_json" ? jsonFamilyViews(this.hass, config) : this._family?.views;
    return familyGrid(config.family_members, dates, views, rows => this.buildRowsFromArray(source, rows));
  }
  timetableRows(config) {
    const data = this._timetable?.data;
    const templates = new Map();
    const visibleWeeks = new Set(this.getHolidayDates(config).filter(Boolean).map(weekKey));
    for (const [week, rows] of Object.entries(data?.weeks ?? {})) {
      if (!visibleWeeks.has(week)) continue;
      for (const row of this.buildRowsFromArray(config, rows) ?? []) templates.set(rowKey(row), row);
    }
    return [...templates.values()].sort((a, b) => (a.start ?? a.time).localeCompare(b.start ?? b.time));
  }
  viewWarning(config, dates) {
    if (this.hasTimetableView(config)) {
      if (!this._timetable?.data) return this._timetable?.error || "Stundenplandaten für diese Ansicht werden geladen.";
      if (dates.some(day => day && !this._timetable.data.loaded_days.includes(dateKey(day))))
        return "Für einen Teil dieser Ansicht liegen noch keine aktuellen Stundenplandaten vor.";
    } else if (this.timetableEntity(config)) {
      const known = this.getHeaderDaysFromEntity(config);
      if (known && dates.some(day => day && !known.some(value => dateKey(value) === dateKey(day))))
        return "Die Datenquelle liefert diese Tage noch nicht. Bitte die Datenwoche auswählen oder die Suite aktualisieren.";
    }
    return "";
  }
  get hass() {
    return k(this, X);
  }
  set hass(t) {
    A(this, X, t);

    // Autokick für Stundenplan24: wenn der Wochensensor noch "Kein Plan"/leer ist,
    // einmal den passenden week_offset (number.*_woche_offset) "antippen" und Sensor aktualisieren.
    try {
      const cfg = this.config;
      const st = (cfg?.source_type ?? "manual").toString();
      if (st === "entity") {
        // "Heute"-Ansicht (rolling + days_ahead=0): erzwinge aktuelle Woche (week_offset=0)
        // damit "days_ahead: 0" zuverlässig "heute" zeigt.
        try {
          const vm = (cfg?.view_mode ?? "week").toString();
          const da = Number(cfg?.days_ahead);
          const daysAhead = Number.isFinite(da) ? Math.max(0, Math.min(6, Math.floor(da))) : 0;
          if (vm === "rolling" && daysAhead === 0 && !this.hasTimetableView(cfg)) {
            const offEnt = ((cfg?.week_offset_entity ?? "") + "").toString().trim();
            if (offEnt && t?.states?.[offEnt]) {
              const cur = Number(t.states[offEnt].state);
              if (Number.isFinite(cur) && cur !== 0) {
                t.callService("number", "set_value", { entity_id: offEnt, value: 0 }).catch?.(() => {});
                window.setTimeout(() => {
                  try {
                    const sensorId2 = ((cfg?.source_entity_integration ?? cfg?.source_entity ?? "") + "").toString().trim();
                    if (sensorId2) this.hass?.callService("homeassistant", "update_entity", { entity_id: sensorId2 });
                  } catch {}
                }, 400);
              }
            }
          }
        } catch {}

        const sensorId = ((cfg?.source_entity_integration ?? cfg?.source_entity ?? "") + "").toString().trim();
        const hass = t;
        const sensorState = sensorId ? hass?.states?.[sensorId] : void 0;
        const a = sensorState?.attributes ?? {};
        const isEmpty =
          a?.no_plan === !0 ||
          (Array.isArray(a?.rows_table_json) && a.rows_table_json.length === 0) ||
          (Array.isArray(a?.rows_json) && a.rows_json.length === 0);

        if (sensorId && isEmpty && !this.hasTimetableView(cfg)) {
          let offEnt = ((cfg?.week_offset_entity ?? "") + "").toString().trim();
          if (!offEnt) offEnt = sensorId.replace(/^sensor\./, "number.") + "_offset";
          const hasOff = offEnt && hass?.states && offEnt in hass.states;
          const sig = sensorId + "|" + offEnt;

          if (hasOff && this.__autokickSig !== sig) {
            this.__autokickSig = sig;

            const curRaw = hass.states[offEnt]?.state;
            const cur = Number(curRaw);
            const value = Number.isFinite(cur) ? cur : 0;

            hass.callService("number", "set_value", { entity_id: offEnt, value }).catch?.(() => {});
            window.setTimeout(() => {
              try {
                this.hass?.callService("homeassistant", "update_entity", { entity_id: sensorId });
              } catch {}
            }, 600);
          }
        }
      }
    } catch {}
  }
  get config() {
    return k(this, tt);
  }
  set config(t) {
    A(this, tt, t);
  }
  get _rowsCache() {
    return k(this, et);
  }
  set _rowsCache(t) {
    A(this, et, t);
  }
  get _noData() {
    return k(this, st);
  }
  set _noData(t) {
    A(this, st, t);
  }
  get _noDataMsg() {
    return k(this, it);
  }
  set _noDataMsg(t) {
    A(this, it, t);
  }
  get _jsonRows() {
    return k(this, rt);
  }
  set _jsonRows(t) {
    A(this, rt, t);
  }
  get _jsonStatus() {
    return k(this, nt);
  }
  set _jsonStatus(t) {
    A(this, nt, t);
  }
  get _jsonError() {
    return k(this, ot);
  }
  set _jsonError(t) {
    A(this, ot, t);
  }
  getWatchedEntities(t) {
    const e = /* @__PURE__ */ new Set(), s = (i) => {
      const n = (i ?? "").toString().trim();
      n && e.add(n);
    };
    if (isFamilySource(t.source_type)) {
      t.family_members.forEach(member => s(member.entity));
      return Array.from(e);
    }
    return s(t.dated_entries_entity), s(t.week_offset_entity), s(t.source_entity), s(t.source_entity_integration), s(t.source_entity_legacy), s(t.source_entity_a), s(t.source_entity_b), s(t.week_map_entity), Array.from(e);
  }
  getEntitySig(t) {
    const e = this.hass?.states?.[t];
    if (!e) return `${t}:<missing>`;
    const s = e.last_updated ?? "", i = e.last_changed ?? "", n = e.state ?? "", o = e.attributes ?? {}, l = o.plan ?? o.rows ?? o.rows_table ?? o.rows_json ?? o.rows_ha, a = Array.isArray(l) || typeof l == "string" ? l.length : 0;
    return `${t}|${s}|${i}|${n}|rowsLen=${a}`;
  }
  computeWatchSig(t) {
    const s = this.getWatchedEntities(t).map((o) => this.getEntitySig(o)), i = t.week_mode !== "off" ? this.getActiveWeek(t) : "off", n = this.getWeekOffsetValue(t);
    return `week=${i}|off=${n ?? "null"}::` + s.join("::");
  }
  recomputeRowsIfWatchedChanged() {
    if (!this.config) return;
    const t = this.computeWatchSig(this.config);
    t !== this._lastWatchSig && (this._lastWatchSig = t, this.recomputeRows());
  }
  getWeekOffsetValue(t) {
    if (isFamilySource(t.source_type)) return this._familyOffset ?? 0;
    const e = (t.week_offset_entity ?? "").trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const s = this.hass.states[e], i = (t.week_offset_attribute ?? "").trim(), n = i ? s.attributes?.[i] : s.state, o = Number(n);
    return Number.isFinite(o) ? o : null;
  }
  async setWeekOffset(t, e) {
    if (isFamilySource(t.source_type)) {
      this._familyOffset = Math.max(-1, Math.min(1, e));
      this.requestUpdate();
      return;
    }
    const s = (t.week_offset_entity ?? "").trim();
    if (!s) return;
    const i = this.hass?.states?.[s], n = i?.attributes?.min, o = i?.attributes?.max, l = Number.isFinite(Number(n)) ? Number(n) : -52, a = Number.isFinite(Number(o)) ? Number(o) : 52;
    let c = e;
    c = Math.max(l, c), c = Math.min(a, c), await this.hass.callService("number", "set_value", { entity_id: s, value: c });
  }
  connectedCallback() {
    this.syncCalendar();
    super.connectedCallback(), this._tick = window.setInterval(() => {
      this.syncCalendar();
      if (this.hasTimetableView(this.config)) this.recomputeRows();
      this.requestUpdate();
    }, 3e4);
  }
  disconnectedCallback() {
    this._family?.reset();
    this._timetable?.reset();
    this._calendar?.reset();
    this._holidays?.reset();
    super.disconnectedCallback(), this._tick && window.clearInterval(this._tick), this._tick = void 0;
  }
  updated(t) {
    this.syncCalendar();
    if (super.updated(t), t.has("config")) {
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
    const e = D.getStubConfig(), s = ((t?.type ?? e.type) + "").toString();
    if (!(s === "custom:stundenplan-card" || s === "stundenplan-card")) {
      this.config = this.normalizeConfig(e), this.recomputeRows();
      return;
    }
    if (this.config?.source_type !== t.source_type || t.show_week_navigation === false) this._familyOffset = 0;
    this.config = this.normalizeConfig({ ...e, ...t, type: s }), this.recomputeRows(), this._lastWatchSig = null;
  }
  getCardSize() {
    const t = this.config?.rows?.length ?? 3;
    return Math.max(3, t);
  }
  normalizeTapAction(t) {
    const e = typeof t == "object" && t ? t : {};
    const s = ((e.action ?? "none") + "").toString().trim();
    const i = s === "toggle_view" || s === "popup_week" || s === "navigate" || s === "url" || s === "more-info" ? s : "none";
    return {
      action: i,
      navigation_path: (e.navigation_path ?? "").toString(),
      url_path: (e.url_path ?? "").toString(),
      entity: (e.entity ?? "").toString(),
      target: (e.target ?? "").toString()
    };
  }
  normalizeConfig(t) {
    const e = D.getStubConfig(), s = Array.isArray(t.days) && t.days.length ? t.days.map((h) => (h ?? "").toString()) : ["Mo", "Di", "Mi", "Do", "Fr"], n = normalizeRowsForDays(t.rows, s), nB = normalizeRowsForDays(t.rows_b, s), vmRaw = ((t.view_mode ?? "week") + "").toString().trim(), vm = vmRaw === "rolling" ? "rolling" : "week", displayModeRaw = ((t.display_mode ?? "default") + "").toString().trim(), displayMode = displayModeRaw === "compact" ? "compact" : "default", da = Number(t.days_ahead), daysAhead = Number.isFinite(da) ? Math.max(0, Math.min(6, Math.floor(da))) : 0, rollingSwitchRaw = ((t.rolling_switch_mode ?? e.rolling_switch_mode ?? "midnight") + "").toString().trim(), rollingSwitchMode = rollingSwitchRaw === "after_last_lesson" || rollingSwitchRaw === "fixed_time" ? rollingSwitchRaw : "midnight", rollingSwitchTime = ((t.rolling_switch_time ?? e.rolling_switch_time ?? "") + "").toString().trim(), o = ((t.week_mode ?? e.week_mode) + "").toString().trim(), l = o === "kw_parity" || o === "week_map" || o === "off" ? o : "off", f = (() => {
      const raw = ((t.source_type ?? "") + "").toString().trim();
      if (raw === "manual" || raw === "entity" || raw === "json" || raw === "sensor" || isFamilySource(raw)) return raw;
      const a_guess = ((t.source_entity ?? e.source_entity) + "").toString().trim();
      if (a_guess) {
        const attr = ((t.source_attribute ?? "") + "").toString().trim();
        const tk = ((t.source_time_key ?? "") + "").toString().trim();
        const looksIntegration = /_woche$/i.test(a_guess) && (attr === "" || attr === "rows_table") && (tk === "" || tk === "time");
        if (!looksIntegration && (attr || tk)) return "legacy";
        return "entity";
      }
      return "manual";
    })(),
    a0 = (t.source_entity ?? e.source_entity).toString().trim(),
    a_int = (t.source_entity_integration ?? "").toString().trim(),
    a_leg = (t.source_entity_legacy ?? "").toString().trim(),
    a = (f === "sensor" ? (a_leg || a0) : (f === "entity" ? (a_int || a0) : a0)),
    _ = (t.week_offset_entity ?? "").toString().trim() || je(a);
    return {
      type: (t.type ?? e.type).toString(),
      title: (t.title ?? e.title).toString(),
      show_title: t.show_title ?? e.show_title,
      title_font_size: Number.isFinite(Number(t.title_font_size)) ? Math.max(0, Math.min(40, Number(t.title_font_size))) : e.title_font_size,
      title_font_family: (t.title_font_family ?? e.title_font_family ?? "").toString(),
      ...normalizeTypography(t),
      ...normalizeAppearance(t),
      ...normalizeLessonColors(t),
      show_header_date: t.show_header_date ?? e.show_header_date,
      show_time_column: t.show_time_column ?? e.show_time_column,
      show_week_navigation: t.show_week_navigation ?? e.show_week_navigation,
      trim_empty_rows: t.trim_empty_rows ?? e.trim_empty_rows,
      hidden_subjects: normalizeHiddenSubjects(t.hidden_subjects),
      subject_aliases: normalizeSubjectAliases(t.subject_aliases),
      show_subject_label: E(t.show_subject_label, !1),
      strike_cancelled_subject: E(t.strike_cancelled_subject, !1),
      subject_colors: normalizeSubjectColors(t.subject_colors),
      dated_entries: Array.isArray(t.dated_entries) ? t.dated_entries : [],
      ...(isFamilySource(f) || Array.isArray(t.family_notes) ? {family_notes:Array.isArray(t.family_notes) ? t.family_notes : []} : {}),
      show_upcoming_notes: E(t.show_upcoming_notes, !1),
      dated_entries_entity: typeof t.dated_entries_entity === "string" ? t.dated_entries_entity.trim() : "",
      calendar_entity: typeof t.calendar_entity === "string" ? t.calendar_entity.trim() : "",
      holiday_calendar_entity: typeof t.holiday_calendar_entity === "string" ? t.holiday_calendar_entity.trim() : "",
      holiday_extra_titles: normalizeHolidayTitles(t.holiday_extra_titles),
      dated_entries_attribute: typeof t.dated_entries_attribute === "string" ? t.dated_entries_attribute.trim() || "entries" : "entries",
      merge_double_lessons: t.merge_double_lessons ?? e.merge_double_lessons,
      equal_column_widths: t.equal_column_widths ?? e.equal_column_widths,
      days: s,
      view_mode: vm,
      display_mode: displayMode,
      days_ahead: daysAhead,
      rolling_switch_mode: rollingSwitchMode,
      rolling_week_only: t.rolling_week_only === !0,
      weekend_switch: ["saturday", "sunday"].includes(t.weekend_switch) ? t.weekend_switch : "off",
      rolling_switch_time: rollingSwitchTime,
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
      source_entity: a,
      source_entity_integration: a_int || "",
      source_entity_legacy: a_leg || "",
      source_attribute: (f === "entity")
      ? "rows_table"
      : ((t.source_attribute ?? e.source_attribute ?? "plan") + "").toString(),
      source_time_key: (f === "entity")
      ? "time"
      : ((t.source_time_key ?? e.source_time_key ?? "Stunde") + "").toString(),
      source_type: f,
      ...(isFamilySource(f) || Array.isArray(t.family_members) ? { family_members: familyMembers(t.family_members) } : {}),
      ...(f === "family_json" || t.family_json ? {family_json:jsonFields(t.family_json)} : {}),
      json_url: (t.json_url ?? "").toString(),
      week_offset_entity: _,
      week_offset_attribute: (t.week_offset_attribute ?? "").toString(),
      week_mode: l,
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
      rows_b: nB
    };
  }
  getTodayIndex(t, metaDays) {
    const today = (/* @__PURE__ */ new Date());
    const ymd = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
    // If meta-days are provided by an integration, they may be either
    // - strings in YYYYMMDD (preferred), or
    // - strings in YYYY-MM-DD, or
    // - Date objects (this card uses Date objects for header rendering).
    // Make the comparison robust so the today-column highlight works reliably.
    if (Array.isArray(metaDays) && metaDays.length) {
      const n = metaDays.map((o) => {
        if (o instanceof Date && !Number.isNaN(o.getTime())) {
          return `${o.getFullYear()}${String(o.getMonth() + 1).padStart(2, "0")}${String(o.getDate()).padStart(2, "0")}`;
        }
        const s = (o ?? "").toString().trim();
        const m = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (m) return `${m[1]}${m[2]}${m[3]}`;
        return s;
      });
      const i = n.indexOf(ymd);
      return i >= 0 ? i : -1;
    }
    const e = today.getDay(), s = new Set(Re(e).map(wt));
    if (!s.size) return -1;
    const i = (t ?? []).map((n) => wt(n));
    for (let n = 0; n < i.length; n++) if (s.has(i[n])) return n;
    return -1;
  }
  toMinutes(t) {
    if (!t) return null;
    const [e, s] = t.split(":").map((i) => Number(i));
    return [e, s].some((i) => Number.isNaN(i)) ? null : e * 60 + s;
  }
  isNowBetween(t, e) {
    const s = this.toMinutes(t), i = this.toMinutes(e);
    if (s == null || i == null) return !1;
    const n = /* @__PURE__ */ new Date(), o = n.getHours() * 60 + n.getMinutes();
    return o >= s && o < i;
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
    const s = (t ?? "").toString().trim();
    if (!s || !this.hass?.states?.[s]) return null;
    const i = this.hass.states[s], n = (e ?? "").toString().trim(), o = n ? i.attributes?.[n] : i.state;
    return this.parseAnyJson(o);
  }
  buildRowsFromArray(t, e) {
    if (!Array.isArray(e)) return null;
    const s = t.days ?? [];
    const tkCfg = (t.source_time_key ?? "time").toString().trim();
    const tkAlt1 = "Stunde";
    const tkAlt2 = "time";
    const n = e.map((o) => {
      if (o?.break === !0)
        return {
          break: !0,
          time: (o?.time ?? o?.[tkCfg] ?? o?.[tkAlt1] ?? o?.[tkAlt2] ?? "").toString(),
          label: (o.label ?? "Pause").toString()
        };
      const l = (o?.time ?? o?.[tkCfg] ?? o?.[tkAlt1] ?? o?.[tkAlt2] ?? "").toString(), a = mt(l), c = Array.isArray(o?.cells) ? Array.from({ length: s.length }, (u, g) => (o?.cells?.[g] ?? "").toString()) : Array.from({ length: s.length }, (u, g) => {
        const O = (s[g] ?? "").toString();
        return (o?.[O] ?? "").toString();
      }), _ = Array.isArray(o?.cell_styles) ? Array.from({ length: s.length }, (u, g) => De(o?.cell_styles?.[g])) : [], h = Array.isArray(o?.cell_times) ? Array.from({ length: s.length }, (u, g) => normalizeCellTime(o.cell_times[g])) : [], f = (o?.start ?? "").toString().trim() || a.start, p = (o?.end ?? "").toString().trim() || a.end, x = { time: l, start: f || void 0, end: p || void 0, cells: c };
      x.subject_changes = normalizeSubjectChanges(o?.subject_changes);
      const details = normalizeCellDetails(o?.cell_details);
      if (Object.keys(details).length) x.cell_details = details;
      return _.some((u) => !!u) && (x.cell_styles = _), h.some((u) => !!u) && (x.cell_times = h), x;
    });
    return n.length ? n : null;
  }
  getRowsFromEntity(t, e, s) {
    let i = this.readEntityJson(e, s);
    // Common REST patterns
    if (i == null && s && (s + "").toString().trim() && (s + "").toString().trim() !== "plan") {
      i = this.readEntityJson(e, "plan");
    }
    if (i == null) i = this.readEntityJson(e, "rows_ha");
    if (i == null) i = this.readEntityJson(e, "rows");
    if (i == null) i = this.readEntityJson(e, "rows_table");
    if (i == null) i = this.readEntityJson(e, "rows_json");

    // Unwrap object envelopes: { plan: [...] } or { rows: [...] }
    if (i && typeof i === "object" && !Array.isArray(i)) {
      const maybePlan = i.plan;
      const maybeRows = i.rows;
      if (Array.isArray(maybePlan)) i = maybePlan;
      else if (Array.isArray(maybeRows)) i = maybeRows;
    }

    return Array.isArray(i) ? this.buildRowsFromArray(t, i) : null;
  }
  async loadJsonRows(t, e) {
    const s = (e ?? "").toString().trim();
    if (!s) {
      this._jsonRows = null, this._jsonStatus = "idle", this._jsonError = "";
      return;
    }
    this._jsonStatus = "loading", this._jsonError = "";
    try {
      const i = await fetch(s, { cache: "no-store" });
      if (!i.ok) throw new Error(`HTTP ${i.status}`);
      const n = await i.json(), o = Array.isArray(n) ? n : Array.isArray(n?.rows) ? n.rows : null, l = o ? this.buildRowsFromArray(t, o) : null;
      this._jsonRows = l ?? [], this._jsonStatus = "ok";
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
    const { isoWeek: s } = Bt(e), i = s % 2 === 0, n = !!t.week_a_is_even_kw;
    return i === n ? "A" : "B";
  }
  weekFromMap(t, date = this.getBaseDate(t)) {
    const e = (t.week_map_entity ?? "").toString().trim();
    if (!e) return null;
    const s = (t.week_map_attribute ?? "").toString().trim(), i = this.readEntityJson(e, s);
    if (!i || typeof i != "object") return null;
    const { isoWeek: n, isoYear: o } = Bt(date), l = String(n), a = String(o);
    if (i?.[a] && typeof i[a] == "object") {
      const _ = zt(i[a][l]);
      if (_) return _;
    }
    const c = zt(i?.[l]);
    return c || null;
  }
  getActiveWeek(t, date) {
    if (t.week_mode !== "kw_parity" && t.week_mode !== "week_map") return "A";
    const mapped = t.week_mode === "week_map" ? this.weekFromMap(t, date) : null;
    return mapped ?? (date ? this.weekFromParityAtDate(t, date) : this.weekFromParity(t));
  }
  filterCellText(t, e) {
    return filterHiddenSubjects((t ?? "").toString().trim(), e.hidden_subjects);
  }
  getDatedCell(config, row, day, date, entries) {
    if (this.timetableEntity(config)) row = this.getManualRowForDate(config, row, -1, date);
    const original = this.filterCellText(row?.cells?.[day], config);
    if (!entries?.length || ct(row)) return { text: original, notes: [] };
    if (row?.family_entities) return {text:original, notes:familyCellNotes(row, day, date, entries)};
    const notes = new Map(), blocks = [];
    applyDatedEntries("", row, day, date, entries).notes.forEach(note => notes.set(JSON.stringify(note), note));
    for (const block of original.split(/\r?\n\s*\r?\n/)) {
      const result = applyDatedEntries(block, row, day, date, entries);
      const text = this.filterCellText(result.text, config);
      if (text) { blocks.push(text); result.notes.forEach(note => notes.set(JSON.stringify(note), note)); }
    }
    return { text: blocks.join("\n\n"), notes: [...notes.values()] };
  }
  getTitleStyle(t) {
    const e = [];
    const s = Number(t.title_font_size);
    Number.isFinite(s) && s > 0 && e.push(`font-size:${Math.max(10, Math.min(40, s))}px`);
    const i = (t.title_font_family ?? "").toString().trim();
    i && e.push(`font-family:${i}`);
    return e.join(";");
  }
  getDatedCellDetails(config, row, day, date, entries) {
    const details = row?.cell_details?.[isFamilySource(config.source_type) ? day : config.days[day]] ?? [];
    if (!entries?.length || isFamilySource(config.source_type)) return details;
    return details.map(detail => {
      const text = applyDatedEntries(detail.text, row, day, date, entries).text;
      const subject = text.split("\n")[0];
      // A dated replacement must not be hidden by the source's course label.
      return { ...detail, text, subject, ...(subject !== detail.subject ? {subject_label:""} : {}) };
    });
  }
  getTypographyStyle(t) {
    const values = normalizeTypography(t);
    return typographyFields.filter(({ key }) => values[key] != null)
      .map(({ key, variable }) => `${variable}:${values[key]}px`).join(";");
  }
  getAppearanceStyle(t) {
    const values = normalizeAppearance(t);
    return appearanceFields.filter(({ key }) => values[key] != null)
      .map(({ key, variable }) => `${variable}:${values[key]}`).join(";");
  }
  fmtYMD(t) {
    return `${t.getFullYear()}${String(t.getMonth() + 1).padStart(2, "0")}${String(t.getDate()).padStart(2, "0")}`;
  }
  findConfiguredDayIndexForDate(t, e) {
    const s = t.getDay() === 0 ? 7 : t.getDay();
    return (e ?? []).findIndex((i) => Oe(i) === s);
  }
  isConfiguredSchoolday(t, e) {
    return this.findConfiguredDayIndexForDate(t, e) >= 0;
  }
  nextConfiguredSchoolday(t, e) {
    const s = new Date(t);
    for (let i = 0; i < 14; i++) {
      s.setDate(s.getDate() + 1);
      if (this.isConfiguredSchoolday(s, e)) return s;
    }
    return s;
  }
  getLastLessonEnd(config = this.config, date = new Date()) {
    if (isFamilySource(config?.source_type)) {
      const {rows, columns} = this.familyTable(config, [date]);
      if (columns.some(col => !col.loaded)) return "";
      let end = "";
      for (const row of rows) {
        if (ct(row) || !row.cells.some(cell => !yt(this.filterCellText(cell, config)))) continue;
        if (!/^\d\d:\d\d$/.test(row.end)) return "";
        if (row.end > end) end = row.end;
      }
      return end;
    }
    if (this.hasTimetableView(config)) {
      const data = this._timetable?.data, day = this.findConfiguredDayIndexForDate(date, config.days);
      if (day < 0 || !data?.loaded_days.includes(dateKey(date))) return "";
      let latest = "";
      for (const row of this.buildRowsFromArray(config, data.weeks[weekKey(date)] ?? []) ?? []) {
        if (ct(row) || yt(this.filterCellText(row.cells?.[day], config))) continue;
        const end = row.cell_times?.[day]?.end || row.end;
        if (!/^\d{2}:\d{2}$/.test(end ?? "")) return "";
        if (end > latest) latest = end;
      }
      return latest;
    }
    const t = this._rowsCache ?? [];
    if (config?.hidden_subjects?.length) {
      const entries = this.collectDatedEntries(config).entries;
      const day = this.findConfiguredDayIndexForDate(date, config.days);
      if (day < 0) return "";
      let latest = "";
      for (let index = 0; index < t.length; index++) {
        const row = this.getManualRowForDate(config, t[index], index, date);
        if (ct(row) || yt(this.getDatedCell(config, row, day, date, entries).text)) continue;
        const end = row?.cell_times?.[day]?.end || row?.end;
        // Unknown end times must not make the card advance before a remaining lesson.
        if (!/^\d{1,2}:\d{2}$/.test(end ?? "")) return "";
        const [hours, minutes] = end.split(":").map(Number);
        if (hours > 23 || minutes > 59) return "";
        const normalized = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
        if (normalized > latest) latest = normalized;
      }
      return latest;
    }
    for (let e = t.length - 1; e >= 0; e--) {
      const s = t[e];
      if (!ct(s) && s?.end) return (s.end + "").toString().trim();
    }
    return "";
  }
  shouldAdvanceRollingDay(t, e) {
    if (!this.isConfiguredSchoolday(e, t.days ?? [])) return !0;
    const s = ((t.rolling_switch_mode ?? "midnight") + "").toString();
    if (s === "after_last_lesson") {
      const i = this.getLastLessonEnd(t, e);
      if (!i) return !1;
      const [n, o] = i.split(":").map(Number);
      return Number.isFinite(n) && Number.isFinite(o) ? (e.getHours() > n || e.getHours() === n && e.getMinutes() >= o) : !1;
    }
    if (s === "fixed_time") {
      const i = ((t.rolling_switch_time ?? "") + "").toString().trim();
      const [n, o] = i.split(":").map(Number);
      return Number.isFinite(n) && Number.isFinite(o) ? (e.getHours() > n || e.getHours() === n && e.getMinutes() >= o) : !1;
    }
    return !1;
  }
  getRollingVisibleSlots(t, e, now = new Date()) {
    const s = t.days ?? [];
    if (!s.length) return [];
    const i = now;
    let n = new Date(i.getFullYear(), i.getMonth(), i.getDate(), 12, 0, 0, 0);
    if (!this.isConfiguredSchoolday(n, s)) {
      n = this.nextConfiguredSchoolday(n, s);
    } else if (this.shouldAdvanceRollingDay(t, i)) {
      n = this.nextConfiguredSchoolday(n, s);
    }
    const o = [];
    const l = Math.max(0, Math.min(6, e));
    let a = new Date(n);
    const weekEnd = new Date(n);
    weekEnd.setDate(n.getDate() + (7 - (n.getDay() || 7)));
    weekEnd.setHours(23, 59, 59, 999);
    for (let c = 0; c <= l; c++) {
      if (t.rolling_week_only && a > weekEnd) break;
      const _ = this.findConfiguredDayIndexForDate(a, s);
      if (_ >= 0) o.push({ orig: _, date: new Date(a) });
      a = this.nextConfiguredSchoolday(a, s);
    }
    return o;
  }
  async handleCardAction(t, e) {
    if (!e || e.defaultPrevented) return;
    if (cardEditDialog(this)) return;
    const s = e.composedPath?.() ?? [];
    if (s.some((l) => l instanceof HTMLElement && (l.closest?.(".offsetInline") || l.closest?.(".btnMini")))) return;
    const i = this.normalizeTapAction(t.tap_action);
    if (!i || i.action === "none") return;
    if (i.action === "toggle_view") {
      const l = ((this._uiViewMode ?? t.view_mode ?? "week") + "").toString();
      this._uiViewMode = l === "rolling" ? "week" : "rolling";
      if (this.hasTimetableView(t)) this.recomputeRows();
      this.requestUpdate();
      return;
    }
    if (i.action === "popup_week") {
      this._uiPopupOpen = !0;
      if (this.hasTimetableView(t)) this.recomputeRows();
      this.requestUpdate();
      return;
    }
    if (i.action === "navigate") {
      const l = (i.navigation_path ?? "").toString().trim();
      if (!l) return;
      history.pushState(null, "", l);
      We(window, "location-changed", { replace: !1 });
      return;
    }
    if (i.action === "url") {
      const l = (i.url_path ?? "").toString().trim();
      if (!l) return;
      window.open(l, i.target || "_blank");
      return;
    }
    if (i.action === "more-info") {
      const l = (i.entity ?? t.source_entity ?? t.source_entity_integration ?? "").toString().trim();
      if (!l) return;
      We(this, "hass-more-info", { entityId: l });
    }
  }
  closeWeekPopup(e) {
    e?.stopPropagation?.();
    this._uiPopupOpen = !1;
    this.requestUpdate();
  }
  handlePreviewNote(t, event, row, dayIndex, date, note) {
    if (!cardEditDialog(this)) return;
    event.stopPropagation();
    this.dispatchEvent(new CustomEvent("stundenplan-add-note", { bubbles: true, composed: true, cancelable: true,
      detail: { config: this.config, date: dateKey(date), period: periodKey(row?.cell_times?.[dayIndex]?.time || row?.time),
        note, sourceText: row?.cells?.[dayIndex] ?? "" } }));
  }
  updatePreviewTooltip(t, event, entity) {
    if (!cardEditDialog(this) || (isFamilySource(t.source_type) && !entity)) return;
    const detail = { config: this.config, text: t.source_type === "manual" ? "Fach bearbeiten" : "Termin oder Hinweis hinzufügen" };
    // Ask the editor on hover: opening an accordion does not rerender the preview.
    this.dispatchEvent(new CustomEvent("stundenplan-preview-tooltip", { bubbles: true, composed: true, detail }));
    event.currentTarget.title = detail.text;
  }
  handlePreviewCell(t, event, rowIndex, dayIndex, date, span = 1, familyRows = null) {
    if (!cardEditDialog(this)) return;
    event.stopPropagation();
    // A merged cell still represents multiple editable source rows.
    let tr = event.currentTarget.parentElement;
    for (let offset = 1; offset < span; offset++) {
      tr = tr?.nextElementSibling;
      if (tr?.classList.contains("familyNotesRow")) tr = tr.nextElementSibling;
      if (tr && event.clientY >= tr.getBoundingClientRect().top) rowIndex++;
      else break;
    }
    const targetRow = familyRows ? familyRows[rowIndex] : this.getManualRowForDate(t, this._rowsCache[rowIndex], rowIndex, date);
    const target = targetRow?.family_entities?.[dayIndex];
    if (isFamilySource(t.source_type) && !target) return;
    const period = periodKey(targetRow?.cell_times?.[dayIndex]?.time || targetRow?.time);
    if (dayIndex >= 0 && targetRow && !ct(targetRow) && period && dateKey(date)) {
      const noteEvent = new CustomEvent("stundenplan-add-note", { bubbles: true, composed: true, cancelable: true,
        detail: { config: this.config, date: dateKey(date), period, target } });
      if (!this.dispatchEvent(noteEvent)) return;
    }
    if (t.source_type !== "manual") return;
    let week = t.week_mode === "kw_parity"
      ? (date instanceof Date ? this.weekFromParityAtDate(t, date) : this.getActiveWeek(t)) : "A";
    if (week === "B" && !t.rows_b?.length) week = "A";
    const rows = week === "B" ? t.rows_b : t.rows;
    const row = this.getManualRowForDate(t, this._rowsCache[rowIndex], rowIndex, date);
    const sourceIndex = rows.indexOf(row);
    if (sourceIndex < 0) return;
    We(this, "stundenplan-edit-cell", { config: this.config, rowIndex: sourceIndex, dayIndex, week });
  }
  getBaseDate(t) {
    const e = (this.getWeekOffsetValue(t) ?? 0) || this.autoWeekend(t), s = /* @__PURE__ */ new Date();
    return s.setHours(12, 0, 0, 0), s.setDate(s.getDate() + e * 7), s;
  }
  mondayOfWeek(t) {
    const e = new Date(t), s = e.getDay() === 0 ? 7 : e.getDay();
    return e.setDate(e.getDate() - (s - 1)), e.setHours(12, 0, 0, 0), e;
  }
  fmtDDMMYYYY(t) {
    const e = String(t.getDate()).padStart(2, "0"), s = String(t.getMonth() + 1).padStart(2, "0"), i = String(t.getFullYear());
    return `${e}.${s}.${i}`;
  }
  // Prefer meta.days from source_entity for header dates (YYYYMMDD)
  getHeaderDaysFromEntity(t) {
    if (isFamilySource(t.source_type)) return null;
    const e = (
      (t.source_type ?? "manual") === "entity"
        ? ((t.source_entity_integration || t.source_entity) ?? "")
        : (t.source_type ?? "manual") === "sensor"
          ? ((t.source_entity_legacy || t.source_entity) ?? "")
          : (t.source_entity ?? "")
    ).toString().trim();
    if (!e || !this.hass?.states?.[e]) return null;
    const i = this.hass.states[e].attributes ?? {}, n = i?.meta_ha?.days ?? i?.meta?.days ?? i?.days ?? (typeof i?.meta_json == "string" ? this.parseAnyJson(i.meta_json)?.days : null) ?? null;
    if (!Array.isArray(n) || n.length < 3) return null;
    const o = [];
    for (const l of n) {
      const c = (l ?? "").toString().trim().match(/^(\d{4})(\d{2})(\d{2})$/);
      if (!c) continue;
      const _ = Number(c[1]), h = Number(c[2]), p = Number(c[3]), u = new Date(_, h - 1, p, 12, 0, 0, 0);
      Number.isNaN(u.getTime()) || o.push(u);
    }
    return o.length ? o : null;
  }
  
  // Extract "aktualisiert" timestamps from Stundenplan24 integration (wplan HTML),
  // exposed via sensor attributes meta / meta_ha / meta_json.
  // Returns either one value per day (Mo..Fr) or null.
  getHeaderUpdatedFromEntity(t) {
    const sourceType = ((t.source_type ?? "manual") + "").toString().trim();
    if (sourceType !== "entity" && sourceType !== "sensor") return null;
    const e = (
      sourceType === "entity"
        ? ((t.source_entity_integration || t.source_entity) ?? "")
        : sourceType === "sensor"
          ? ((t.source_entity_legacy || t.source_entity) ?? "")
          : (t.source_entity ?? "")
    ).toString().trim();
    if (!e || !this.hass?.states?.[e]) return null;

    const a = this.hass.states[e].attributes ?? {};
    const meta =
      a?.meta_ha ??
      a?.meta ??
      (typeof a?.meta_json === "string" ? this.parseAnyJson(a.meta_json) : null) ??
      null;

    if (!meta) return null;

    const daysLen = (t.days?.length ?? 0) || 5;

    const updDays = meta?.updated_days;
    if (Array.isArray(updDays) && updDays.length) {
      // Normalize to at least daysLen, pad with first value
      const first = (updDays[0] ?? "").toString().trim();
      const norm = Array.from({ length: daysLen }, (_, i) => (updDays[i] ?? first ?? "").toString().trim());
      return norm;
    }

    const updRaw = (meta?.updated_raw ?? meta?.updated ?? "").toString().trim();
    if (updRaw) {
      return Array.from({ length: daysLen }, () => updRaw);
    }

    return null;
  }
  getRowsResolved(t) {
    if (isFamilySource(t.source_type)) return [];
    if (this.hasTimetableView(t)) return this.timetableRows(t);
    const e = t.source_type ?? "manual";
    const effEntity = (
      e === "entity"
        ? ((t.source_entity_integration || t.source_entity) ?? "")
        : e === "sensor"
          ? ((t.source_entity_legacy || t.source_entity) ?? "")
          : (t.source_entity ?? "")
    ).toString().trim();

    if (e === "manual") {
      if (t.week_mode === "kw_parity" && this.getActiveWeek(t) === "B")
        return Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [];
      return t.rows ?? [];
    }
    if (e === "json")
      return this.ensureJsonLoaded(t), this._jsonRows ?? [];
    if (t.week_mode !== "off") {
      const i = this.getActiveWeek(t), n = (t.source_entity_a ?? "").trim(), o = (t.source_entity_b ?? "").trim(), l = (t.source_attribute_a ?? "").trim(), a = (t.source_attribute_b ?? "").trim();
      if (i === "A" && n)
        return this.getRowsFromEntity(t, n, l) ?? [];
      if (i === "B" && o)
        return this.getRowsFromEntity(t, o, a) ?? [];
      const c = effEntity;
      return c ? this.getRowsFromEntity(t, c, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
    }
    const s = effEntity;
    return s ? this.getRowsFromEntity(t, s, ((t.source_attribute ?? "") + "").toString().trim() || "plan") ?? [] : [];
  }
  getManualRowForDate(t, e, s, i) {
    if (i instanceof Date && this.hasTimetableView(t)) {
      const data = this._timetable?.data;
      const rows = data?.loaded_days?.includes(dateKey(i)) ? this.buildRowsFromArray(t, data.weeks[weekKey(i)] ?? []) ?? [] : [];
      return rows.find(row => rowKey(row) === rowKey(e)) ?? { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if (i instanceof Date && this.timetableEntity(t)) {
      const dates = this.getHeaderDaysFromEntity(t);
      if (dates && !dates.some(day => dateKey(day) === dateKey(i)))
        return { ...e, cells: [], cell_styles: [], cell_times: [], subject_changes: {}, cell_details: {} };
    }
    if ((t.source_type ?? "manual") !== "manual" || t.week_mode !== "kw_parity" || !(i instanceof Date)) return e;
    const n = this.weekFromParityAtDate(t, i), o = n === "B" && Array.isArray(t.rows_b) && t.rows_b.length ? t.rows_b : t.rows ?? [];
    const l = (e?.time ?? "").toString(), a = o.find((c) => ct(c) === ct(e) && (c?.time ?? "").toString() === l);
    return a ?? o[s] ?? e;
  }
  emptyTimetableMessage(config) {
    const dates = this.getHolidayDates(config).filter(Boolean);
    const warning = this.viewWarning(config, dates);
    if (warning) return warning;
    if (!dates.length) return "Keine Unterrichtseinträge für diese Ansicht verfügbar.";
    return (this._uiViewMode ?? config.view_mode) === "rolling"
      ? "Kein Unterricht im angezeigten Zeitraum."
      : "Kein Unterricht in dieser Woche.";
  }
  recomputeRows() {
    if (!this.config) {
      this._rowsCache = [], this._noData = !1, this._noDataMsg = "";
      return;
    }
    const t = this.config, e = t.source_type ?? "manual", s = this.getRowsResolved(t);
    if (this._rowsCache = s, e === "manual" || isFamilySource(e)) {
      this._noData = !1, this._noDataMsg = "";
      return;
    }
    const i = this.hasTimetableView(t) ? this.emptyTimetableMessage(t) : "Keine Daten für diesen Zeitraum (Ferien/Feiertag).";
    !s || s.length === 0 ? (this._noData = !0, e === "json" && this._jsonStatus === "error" ? this._noDataMsg = `JSON: ${this._jsonError || i}` : e === "json" && this._jsonStatus === "loading" ? this._noDataMsg = "JSON wird geladen…" : this._noDataMsg = i) : (this._noData = !1, this._noDataMsg = "");
  }
  // Parse to Fach (bold) + Raum + Lehrer + Info/Notes
  parseCellTriplet(t) {
    const e = (t ?? "").toString().replace(/\r/g, "").trim();
    if (!e) return null;
    const s = e.split(`
`).map((u) => u.trim()).filter((u) => u.length > 0);
    if (!s.length) return null;
    const i = s.join(" ").trim();
    if (/^(—|\-|–|---|\s)+$/.test(i)) return null;
    const n = s[0];
    if (/^(—|\-|–|---)$/.test(n)) return null;
    const o = (u) => {
      const x = (u ?? "").toString().trim();
      return /^[🟠🔴🟡🟢⚪️🟣🟤]/.test(x)
        || /\bfällt\s+aus\b/i.test(x)
        || /\bverlegt\b/i.test(x)
        || /\bentfällt\b/i.test(x)
        || /\bvertretung\b/i.test(x)
        || /\bstatt\b/i.test(x)
        || /\bgehalten\b/i.test(x)
        || /\bAufgaben\b/i.test(x)
        || /^für\b/i.test(x);
    }, l = (u) => {
      const x = (u ?? "").toString().trim();

      // Räume:
      // 134, 131       -> reine Nummer
      // U04, E18, SH2  -> Buchstaben direkt gefolgt von Zahlen
      // IT 4, Ph 1     -> Buchstaben, Leerzeichen, Zahlen
      // KuWe 25        -> längeres Fachraum-Kürzel mit Leerzeichen
      // SH2-A, SH2/B   -> zusammengesetzte Raumbezeichnungen
      // 044 Aula       -> Nummer plus Bezeichnung
      return /^\d{1,4}$/.test(x)
        || /^[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}$/i.test(x)
        || /^[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}$/i.test(x)
        || /^\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12}$/i.test(x);
    }, a = s.slice(1);
    let c = -1;
    for (let u = 0; u < a.length; u++)
      if (!o(a[u]) && l(a[u])) {
        c = u;
        break;
      }
    if (c < 0) {
      for (let u = a.length - 1; u >= 0; u--)
        if (l(a[u])) {
          c = u;
          break;
        }
    }
    if (c < 0) return null;
    const _ = a[c];
    let h;
    for (let u = c + 1; u < a.length; u++) {
      const g = a[u];
      if (!o(g) && !l(g)) {
        h = g;
        break;
      }
    }
    if (!h) {
      const u = a.filter((g) => !o(g) && !l(g));
      h = u.length ? u[u.length - 1] : void 0;
    }
    const p = s.slice(1).filter((u) => o(u));
    return { fach: n, raum: _, lehrer: h, notes: p.length ? p : void 0 };
  }
  renderCell(t, e, cellOverride = false, currentColor = "", subjectChanges = [], cellDetails = [], statusColors = {}) {
    const raw = (t ?? "").toString();
    const filtered0 = this.filterCellText(raw, e);
    if (yt(filtered0)) return d``;

    // Platzhalter-Zeilen wie "—" am Anfang entfernen ("---" soll sichtbar bleiben)
    // WICHTIG: Leerzeilen NICHT entfernen – sie trennen gesplittete Unterzellen (z.B. 07INFd1 <blank> 07INFd2)
    const filtered = (() => {
      let ls = filtered0
        .replace(/\r/g, "")
        .split(`\n`)
        .map((c) => (c ?? "").toString().trim());

      // führende reine Platzhalter entfernen (nicht "---")
      while (ls.length && /^(—|–|-)$/.test(ls[0])) ls.shift();

      // Mehrfach-Leerzeilen auf eine reduzieren, aber Leerzeilen behalten
      const out: string[] = [];
      for (const line of ls) {
        const isBlank = line.length === 0;
        const isDashOnly = /^(—|–|-)$/.test(line);
        if (isDashOnly) continue; // mittige Platzhalter raus
        if (isBlank) {
          if (out.length === 0) continue; // keine führende Leerzeile
          if (out[out.length - 1] === "") continue; // keine doppelten Leerzeilen
          out.push("");
          continue;
        }
        out.push(line);
      }
      // keine trailing Leerzeile
      while (out.length && out[out.length - 1] === "") out.pop();
      return out.join("\n");
    })();

    if (yt(filtered)) return d``;

    const partsByBlank = filtered.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

    // Helfer: Note-Klasse bestimmen (Emoji oder Keywords)
    const noteClass = (line) => {
      if (line.startsWith("🔴")) return "note noteRed";
      if (line.startsWith("🟠")) return "note noteOrange";
      if (line.startsWith("🟡")) return "note noteYellow";
      const x = line;
      if (/\bfällt\s+aus\b/i.test(x) || /\bverlegt\b/i.test(x) || /\bstatt\b/i.test(x) || /\bgehalten\b/i.test(x) || /\bentfällt\b/i.test(x)) {
        return "note noteRed";
      }
      return "note";
    };

    const noteText = (line) =>
      (line ?? "")
        .toString()
        // führende Emojis/Icons entfernen (verhindert "�" / Fragezeichen-Raute)
        .replace(/^\p{Extended_Pictographic}+\s*/u, "")
        // manchmal bleibt ein Replacement-Char übrig
        .replace(/^[�]+\s*/, "")
        .trim();

    // Multi-Block (z.B. geteilte Gruppen nebeneinander): entweder durch Leerzeile getrennt
    // oder als 3er-Gruppen (Fach / Raum / Lehrer) hintereinander.
    const renderSubjectName = (label, preferred = "") => {
      const shown = displaySubject(label, e.subject_aliases, preferred);
      const parts = e.strike_cancelled_subject ? cancelledSubjectParts(shown) : null;
      return parts ? d`${parts[1]}<s class="cancelledSubject">${parts[2]}</s>` : shown;
    };
    const renderDetails = (val: string, explicit = null) => {
      const v = (val ?? "").toString().trim();
      if (!v) return d``;
      const detail = explicit ?? findCellDetails(v, cellDetails);
      if (detail) return d`<div class="cellWrap">
        <div class="fach">${renderSubjectName(detail.subject, e.show_subject_label ? detail.subject_label : "")}</div>
        ${detail.teachers.map(value => d`<div class="lehrer">${value}</div>`)}
        ${detail.rooms.map(value => d`<div class="raum">${value}</div>`)}
        ${detail.notes.length ? d`<div class="notes">${detail.notes.map(line =>
          d`<div class=${noteClass(line)}><span class="txt">${noteText(line) || line}</span></div>`)}</div>` : d``}
      </div>`;

      // Erst normal versuchen (Fach + Lehrer + Raum + Notes)
      const p = this.parseCellTriplet(v);
      if (p?.fach && p?.raum && p?.lehrer) {
        // Keep extra rooms, teachers and plain notes instead of discarding them.
        p.notes = v.split("\n").slice(1).map(line => line.trim()).filter(line =>
          line && line !== p.raum && line !== p.lehrer);
        return d`
          <div class="cellWrap">
            <div class="fach">${renderSubjectName(p.fach)}</div>
            <div class="lehrer">${p.lehrer}</div>
            <div class="raum">${p.raum}</div>

            ${p.notes?.length
              ? d`
                  <div class="notes">
                    ${p.notes.map((line) => {
                      const cls = noteClass(line);
                      const txt = noteText(line) || line;
                      return d`<div class=${cls}><span class="txt">${txt}</span></div>`;
                    })}
                  </div>
                `
              : d``}
          </div>
        `;
      }

      // Fallback: erste Zeile als Fach, Rest als Notes
      const lines = v.split(`\n`).map((c) => c.trim()).filter(Boolean);
      const head = (lines[0] ?? "").trim();
      const rest = lines.slice(1);

      if (head && rest.length) {
        return d`
          <div class="cellWrap">
            <div class="fach">${renderSubjectName(head)}</div>
            <div class="notes">
              ${rest.map((line) => {
                const cls = noteClass(line);
                const txt = noteText(line) || line;
                return d`<div class=${cls}><span class="txt">${txt}</span></div>`;
              })}
            </div>
          </div>
        `;
      }

      return d`<span class="cellText">${renderSubjectName(v)}</span>`;
    };

    const renderOneContent = (part) => {
      const matches = subjectChanges.filter(change =>
        mergedCellTextKey(change.current) === mergedCellTextKey(part));
      if (matches.length !== 1) return renderDetails(part);
      const originalDetail = findCellDetails(part, cellDetails)?.original;
      return d`<div class="subjectChange" role="group" aria-label="Fachwechsel">
        <div class="subjectChangeOriginal"><div class="subjectChangeLabel">Bisher</div>${renderDetails(matches[0].original, originalDetail?.text === matches[0].original ? originalDetail : null)}</div>
        <div><div class="subjectChangeLabel">Jetzt</div>${renderDetails(part)}</div>
      </div>`;
    };
    const renderOne = (part) => {
      const color = Object.keys(statusColors).length ? statusColors[lessonBlockStatus(part, subjectChanges)] : "";
      const content = renderOneContent(part);
      return color ? d`<div style=${`color:${color};`}>${content}</div>` : content;
    };
    const renderColoredBlock = (part) => {
      const style = cellOverride ? "" : subjectColorStyle(part, e.subject_colors);
      return style ? d`<div class="subjectColorBlock" style=${style + (currentColor ? `color:${currentColor};` : "")}>${renderOne(part)}</div>` : renderOne(part);
    };
    if (partsByBlank.length > 1) {
      const list = d`<div class="cellMulti">${partsByBlank.map(renderColoredBlock)}</div>`;
      if (!isFamilySource(e.source_type) || e.display_mode !== "compact" || partsByBlank.length < 3) return list;
      // Some plans include the entire year group's parallel courses in every period.
      const cancelled = partsByBlank.filter(part => /^Entfällt:/iu.test(part) ||
        (/^---\s/.test(part) && /fällt aus/iu.test(part))).length;
      const total = partsByBlank.length;
      return d`<details class="familyCourses" @click=${event => event.stopPropagation()}>
        <summary>${total} ${cancelled === total ? "Ausfälle" : "Einträge"}${cancelled && cancelled < total
          ? d`<small>${cancelled} ${cancelled === 1 ? "Ausfall" : "Ausfälle"}</small>` : f}</summary>
        ${list}
      </details>`;
    }
    if (findCellDetails(filtered, cellDetails)) return renderOne(filtered);
    // Explicit source metadata takes precedence over the legacy line-count heuristic.
    if (subjectChanges.some(change => mergedCellTextKey(change.current) === mergedCellTextKey(filtered))) {
      return renderOne(filtered);
    }

    // Heuristik: 6/9/12… Zeilen ohne Notes => als 2+ Spalten rendern (typisch: Fach/Raum/Lehrer je Block)
    const flatLines = (filtered ?? "").split(`\n`).map((c) => c.trim()).filter(Boolean);
    const roomRe = /^(?:\d{1,4}|[A-Za-zÄÖÜäöüß]{1,8}\s*\d{1,4}|[A-ZÄÖÜ]{1,4}\d{0,3}[-/][A-ZÄÖÜ0-9]{1,4}|\d{1,4}\s+[A-Za-zÄÖÜäöüß]{2,12})$/i;
    const teacherRe = /^[A-Za-zÄÖÜäöüß]{2,12}$/i;
    const looksLikeSubject = (s: string) => {
      const x = (s ?? "").trim();
      if (!x) return false;
      // Subject and teacher abbreviations overlap; validate teachers by position.
      if (roomRe.test(x)) return false;
      const lx = x.toLowerCase();
      if (lx.startsWith("statt ") || lx.includes("fällt aus") || lx.includes("verlegt") || lx.includes("gehalten")) return false;
      // Icons/Marker eher Notes
      if (/^[🔴🟠🟡🟢🟣🟤🟦🟥🟧🟨🟩🟪🟫]/.test(x)) return false;
      return /[a-z0-9äöü]/i.test(x);
    };

    if (flatLines.length >= 6 && flatLines.length % 3 === 0) {
      const blocks: string[] = [];
      for (let i = 0; i < flatLines.length; i += 3) {
        const a = flatLines[i] ?? "";
        const b = flatLines[i + 1] ?? "";
        const c = flatLines[i + 2] ?? "";
        if (!looksLikeSubject(a) || !roomRe.test(b) || !teacherRe.test(c)) {
          blocks.length = 0;
          break;
        }
        blocks.push([a, b, c].join(`\n`));
      }
      if (blocks.length >= 2) {
        return d`<div class="cellMulti">${blocks.map((p) => renderOne(p))}</div>`;
      }
    }

    // Default: single block
    return renderOne(filtered);
  }

  renderCellNote(t, row, column, date, note) {
    const editing = cardEditDialog(this);
    return d`<div class="datedNote" style=${datedNoteStyle(note)}
      title=${editing ? "Hinweis bearbeiten" : f}
      role=${editing ? "button" : f} tabindex=${editing ? "0" : f}
      @click=${event => this.handlePreviewNote(t, event, row, column, date, note)}
      @keydown=${event => { if (editing && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); this.handlePreviewNote(t, event, row, column, date, note); } }}>${note.text}</div>`;
  }
  renderCardLayout(t, vmOverride = null, popup = !1) {
    const family = isFamilySource(t.source_type);
    const u = this.getHeaderDaysFromEntity(t), s = this.getTodayIndex(t.days ?? [], u), vm = ((vmOverride ?? this._uiViewMode ?? t.view_mode ?? "week") + "").toString(), da = Number(t.days_ahead), daysAhead = Number.isFinite(da) ? Math.max(0, Math.min(6, Math.floor(da))) : 0, i = "1px solid var(--stundenplan-divider-color, var(--divider-color))", n = Lt(t.highlight_today_color ?? "", 0.12), o = Lt(t.highlight_current_color ?? "", 0.18), l = (t.highlight_current_text_color ?? "").toString().trim(), a = (t.highlight_current_time_text_color ?? "").toString().trim(), h = this.getWeekOffsetValue(t), sourceType = (t.source_type ?? "manual").toString(), showTimeColumn = t.show_time_column !== !1,
        p = !popup && (family || (t.week_offset_entity ?? "").trim().length > 0),
        hasPager = p && (family || sourceType === "entity" || (sourceType === "sensor" && (t.week_mode ?? "off") !== "off")), showPager = hasPager && t.show_week_navigation !== !1, g = u && u.length >= (t.days?.length ?? 0) ? u : null, upd = family ? null : this.getHeaderUpdatedFromEntity(t), O = this.getBaseDate(t), B = this.mondayOfWeek(O), tapAction = this.normalizeTapAction(t.tap_action), displayMode = popup ? "default" : (t.display_mode ?? "default"), cardClass = `${displayMode === "compact" ? "compact" : ""}${!popup && tapAction.action !== "none" ? " tappable" : ""}${popup ? " popupCard" : ""}${t.header_table_gap != null ? " customHeaderGap" : ""}`, showTitle = t.show_title !== !1 && ((t.title ?? "").toString().trim().length > 0), titleStyle = this.getTitleStyle(t),
        rollingActive = vm === "rolling" && (popup || !hasPager || (h ?? 0) === 0),
        rollingSlots = rollingActive ? this.getRollingVisibleSlots(t, daysAhead) : [],
        idxs = rollingSlots.length ? rollingSlots.map((y) => y.orig) : Array.from({ length: t.days?.length ?? 0 }, (y, m) => m),
        daysVis = idxs.map((y) => t.days[y]),
        rollingDates = rollingSlots.length ? rollingSlots.map((y) => y.date) : null,
        dated = family ? collectFamilyNotes(t) : this.collectDatedEntries(t),
        columnDates = this.getColumnDates(t, rollingDates),
        // Rolling may start in the next week or show two different weeks at once.
        familyWeeks = family && t.week_mode !== "off"
          ? columnDates.map(date => dateKey(date) ? this.getActiveWeek(t, date) : null) : [],
        mixedWeeks = new Set(familyWeeks.filter(Boolean)).size > 1,
        weekBadge = family ? (mixedWeeks ? null : familyWeeks.find(Boolean))
          : t.week_mode !== "off" ? this.getActiveWeek(t) : null,
        showHeaderRow = showTitle || weekBadge || showPager,
        grid = family ? this.familyTable(t, columnDates) : null,
        e = grid?.rows ?? this._rowsCache,
        span = family ? t.family_members.length : 1,
        slots = grid ? grid.columns.map((_, index) => index) : idxs,
        slotDates = grid ? grid.columns.map(col => col.date) : columnDates,
        dateForColumn = (visibleIndex) => slotDates[visibleIndex] ?? null,
        holidays = t.holiday_calendar_entity ? this._holidays?.entries ?? [] : [],
        columnHolidays = columnDates.map(date => holidaysOnDate(holidays, date)),
        visibleHolidays = [...new Set(columnHolidays.flat())],
        focusVisibleIndex = rollingSlots.length ? 0 : Math.max(0, idxs.indexOf(s)),
        focusDayIndex = grid ? focusVisibleIndex * span : idxs[focusVisibleIndex] ?? 0,
        focusDate = columnDates?.[focusVisibleIndex] ?? null,
        focusIsToday = focusDate instanceof Date ? this.fmtYMD(focusDate) === this.fmtYMD(new Date()) : focusDayIndex === s,
        visibleRows = t.trim_empty_rows || t.hidden_subjects?.length ? trimTrailingEmptyRows(e, slots, (row, rowIndex, dayIndex, visibleIndex) => {
          const resolved = this.getManualRowForDate(t, row, rowIndex, slotDates?.[visibleIndex]);
          const cell = this.getDatedCell(t, resolved ?? row, dayIndex, dateForColumn(visibleIndex), dated.entries);
          return cell.text + cell.notes.map(note => note.text).join(" ");
        }) : e,
        sharedRows = family ? sharedFamilyRows(visibleRows, columnDates, span, dated.entries) : null,
        represented = new Set(),
        upcoming = (() => {
          if (family || !t.show_upcoming_notes) return [];
          if (!this._noData) visibleRows.forEach((row, rowIndex) => {
            if (ct(row)) return;
            idxs.forEach((dayIndex, visibleIndex) => {
              const resolved = this.getManualRowForDate(t, row, rowIndex, dateForColumn(visibleIndex)) ?? row;
              represented.add(`${dateKey(dateForColumn(visibleIndex))}/${periodKey(resolved.cell_times?.[dayIndex]?.time || resolved.time)}`);
            });
          });
          return pendingNotes(dated.entries, represented);
        })(),
        updMap = (() => {
          const y = /* @__PURE__ */ new Map();
          if (!g || !upd) return y;
          g.forEach((m, W) => {
            const b = upd[W];
            if (m instanceof Date && b) y.set(this.fmtYMD(m), b);
          });
          return y;
        })();
    return d`
      <ha-card class=${cardClass} style=${[this.getTypographyStyle(t), this.getAppearanceStyle(t)].filter(Boolean).join(";")} @click=${popup ? (y) => this.closeWeekPopup(y) : (y) => this.handleCardAction(t, y)}>
        ${showHeaderRow ? d`<div class="headerRow">
          ${showTitle ? d`<div class="title" style=${titleStyle}>${t.title ?? ""}</div>` : d`<div class="titleSpacer"></div>`}

          <div class="headRight">
            ${weekBadge ? d`<div class="weekBadgeInline">Woche <b>${weekBadge}</b></div>` : d``}

            ${showPager ? d`
                  <div class="offsetInline">
                    <button class="btnMini" ?disabled=${family && h <= -1} @click=${(y) => { y.stopPropagation(), h != null && this.setWeekOffset(t, h - 1); }}>&lt;</button>
                    <div class="offsetVal">${h ?? "?"}</div>
                    <button class="btnMini" ?disabled=${family && h >= 1} @click=${(y) => { y.stopPropagation(), h != null && this.setWeekOffset(t, h + 1); }}>&gt;</button>
                  </div>
                ` : d``}
          </div>
        </div>` : d``}

        <div class="card">
          ${visibleHolidays.length ? d`<div class="holidayBanner" role="note" aria-label="Ferien im angezeigten Zeitraum">
            ${visibleHolidays.map(holiday => d`<div><strong>${holiday.title}</strong><span>${holidayPeriod(holiday)}</span></div>`)}
          </div>` : f}
          <table class=${family ? "familyTable" : t.equal_column_widths ? "equalColumns" : ""} style=${family ? `--family-width:${slots.length * 74 + (showTimeColumn ? 96 : 0)}px` : f}>
            <thead>
              <tr>
                ${showTimeColumn ? d`<th class="time" rowspan=${family ? 2 : 1}>Stunde</th>` : d``}
                ${daysVis.map((y, m) => { const orig = idxs[m];
      const W = t.highlight_today && columnDates[m] && this.fmtYMD(columnDates[m]) === this.fmtYMD(new Date()) ? "today" : "";
      let b = "";
      if (columnDates?.[m] instanceof Date)
        b = this.fmtDDMMYYYY(columnDates[m]);
      else if (g)
        b = this.fmtDDMMYYYY(g[orig]);
      else {
        const w = Oe(y);
        if (w) {
          const x = new Date(B);
          x.setDate(B.getDate() + (w - 1)), b = this.fmtDDMMYYYY(x);
        }
      }
      return d`
                    <th colspan=${span} scope=${family ? "colgroup" : "col"} class=${W} style=${`--sp-hl:${n};`}>
                      <div>${y}${mixedWeeks && familyWeeks[m] ? d`<span class="familyWeek">Woche ${familyWeeks[m]}</span>` : f}</div>
                      ${t.show_header_date !== !1 ? d`<div class="thDate">${b}</div>` : d``}
                      ${columnHolidays[m]?.length ? d`<div class="holidayDay" title=${columnHolidays[m].map(holiday => holiday.title).join(", ")}>Ferien</div>` : f}
                      ${rollingDates?.[m] ? (updMap.get(this.fmtYMD(rollingDates[m])) ? d`<div class="thUpdated">(aktualisiert: ${updMap.get(this.fmtYMD(rollingDates[m]))})</div>` : d``) : (upd?.[orig] ? d`<div class="thUpdated">(aktualisiert: ${upd[orig]})</div>` : d``)}
                    </th>
                  `;
    })}
              </tr>
              ${grid ? d`<tr class="childNames">
                ${grid.columns.map((child, index) => d`<th scope="col" ?data-day-start=${index > 0 && index % span === 0}
                  class=${t.highlight_today && dateKey(child.date) === dateKey(new Date()) ? "today" : ""} style=${`--sp-hl:${n};`}>
                  ${child.label}${child.loaded ? f : d`<small>Kein Plan</small>`}
                </th>`)}
              </tr>` : f}
            </thead>

            <tbody>
              ${grid && !visibleRows.length ? d`<tr class="nodata"><td class="nodataCell" colspan=${slots.length + (showTimeColumn ? 1 : 0)}>${grid.columns.every(col => col.loaded) ? "Kein sichtbarer Unterricht im angezeigten Zeitraum." : "Kein gemeinsamer Plan verfügbar."}</td></tr>` : this._noData ? d`<tr class="nodata"><td class="nodataCell" colspan=${slots.length + (showTimeColumn ? 1 : 0)}>${this._noDataMsg}</td></tr>` : t.hidden_subjects?.length && e.length && !visibleRows.length ? d`<tr class="nodata"><td class="nodataCell" colspan=${slots.length + (showTimeColumn ? 1 : 0)}>Keine Einträge nach Filterung.</td></tr>` : visibleRows.map((y, rowIndex) => {
      if (ct(y)) {
        const z = mt(y.time), P = !!z.start && !!z.end && this.isNowBetween(z.start, z.end), F = !!t.highlight_breaks && P;
        let I = `--sp-hl:${o};`, G = "";
        return F && (I += "box-shadow: inset 0 0 0 9999px var(--sp-hl);", G += `--sp-hl:${o}; box-shadow: inset 0 0 0 9999px var(--sp-hl);`), F && t.highlight_current_time_text && a && (I += `color:${a};`), d`
                    <tr class="break">
                      ${showTimeColumn ? d`<td class="time" style=${I}>${Object.values(timeLabelParts(y.time)).filter(Boolean).join(" ")}</td>` : d``}
                      <td colspan=${slots.length} style=${G} @click=${(event) => this.handlePreviewCell(t, event, rowIndex, -1, focusDate)}>${y.label ?? ""}</td>
                    </tr>
                  `;
      }
      const m = y, W = m.cells ?? [], b = m.cell_styles ?? [], focusedRow = this.getManualRowForDate(t, m, rowIndex, focusDate), cellTime = (focusedRow?.cell_times ?? m.cell_times)?.[focusDayIndex] ?? null, displayTime = cellTime?.time || focusedRow?.time || m.time, displayStart = cellTime?.start || focusedRow?.start || m.start, displayEnd = cellTime?.end || focusedRow?.end || m.end, w = focusIsToday && !!displayStart && !!displayEnd && this.isNowBetween(displayStart, displayEnd), x = s >= 0 ? W[s] ?? "" : "", te = dated.entries.length ? this.getDatedCell(t, focusedRow ?? m, focusDayIndex, dateForColumn(focusVisibleIndex), dated.entries).text : s >= 0 ? this.filterCellText(x, t) : "", ee = family ? W.slice(focusDayIndex, focusDayIndex + span).every(cell => yt(this.filterCellText(cell, t))) : s >= 0 ? yt(te) : !1, pt = !(!!t.free_only_column_highlight && ee), __rng = mt(displayTime),
      timeParts = timeLabelParts(displayTime, displayStart, displayEnd), Et = timeParts.range;
      const shared = sharedRows?.get(rowIndex);
      let gt = `--sp-hl:${o};`;
      return pt && t.highlight_current && w && (gt += "box-shadow: inset 0 0 0 9999px var(--sp-hl);"), pt && w && t.highlight_current_time_text && a && (gt += `color:${a};`), d`
                  <tr>
                    ${showTimeColumn ? d`<td class="time" style=${gt} rowspan=${shared ? 2 : f}>
                      <div class="timeWrap">
                        <div class="timeSt">${timeParts.label}</div>
                        ${Et ? d`<div class="timeHm">${Et}</div>` : d``}
                      </div>
                    </td>` : d``}

                    ${slots.map((orig, P) => { const rowForDay = this.getManualRowForDate(t, m, rowIndex, slotDates?.[P]), rowCells = rowForDay?.cells ?? W, rowStyles = rowForDay?.cell_styles ?? b;
        // Rolling can contain the same weekday twice; only the actual date is today.
        const isToday = slotDates[P] && this.fmtYMD(slotDates[P]) === this.fmtYMD(new Date());
        const groupStart = P - P % span;
        const datedCell = this.getDatedCell(t, rowForDay ?? m, orig, dateForColumn(P), dated.entries), F = datedCell.text, I = rowStyles[orig] ?? null, G = t.highlight_today && isToday ? "today" : "", merge = t.merge_double_lessons ? mergedCellInfo(visibleRows, rowIndex, (candidate, candidateIndex) => {
          if (sharedRows?.get(candidateIndex)?.has(groupStart)) return null;
          const resolved = this.getManualRowForDate(t, candidate, candidateIndex, slotDates?.[P]);
          const cell = this.getDatedCell(t, resolved ?? candidate, orig, dateForColumn(P), dated.entries);
          return { text: cell.text, notes: cell.notes, style: (resolved?.cell_styles ?? candidate?.cell_styles ?? [])[orig] ?? null,
            subjectChanges: (resolved ?? candidate)?.subject_changes?.[family ? orig : t.days[orig]] ?? [],
            cellDetails: this.getDatedCellDetails(t, resolved ?? candidate, orig, dateForColumn(P), dated.entries) };
        }) : { covered: !1, span: 1 };
        if (merge.covered) return f;
        const changes = (rowForDay ?? m)?.subject_changes?.[family ? orig : t.days[orig]] ?? [];
        const statusAppearance = lessonCellAppearance(F, changes, I, t);
        const subjectStyle = /\n\s*\n/.test(F) ? "" : subjectColorStyle(F, t.subject_colors);
        let Ct = `--sp-hl:${n};` + subjectStyle + Te(statusAppearance.style, i);
        const se = !yt(F), mergedCurrent = (() => {
          if (!isToday || !focusIsToday || (!family && orig !== focusDayIndex) || merge.span <= 1) return !1;
          const firstTime = (rowForDay?.cell_times ?? m.cell_times)?.[orig] ?? null;
          const lastIndex = rowIndex + merge.span - 1, lastBase = visibleRows[lastIndex], lastRow = this.getManualRowForDate(t, lastBase, lastIndex, slotDates?.[P]), lastTime = (lastRow?.cell_times ?? lastBase?.cell_times)?.[orig] ?? null;
          const start = firstTime?.start || rowForDay?.start || m.start, end = lastTime?.end || lastRow?.end || lastBase?.end;
          return !!start && !!end && this.isNowBetween(start, end);
        })(), cellCurrent = isToday && (w || mergedCurrent);
        const currentColor = pt && se && cellCurrent && t.highlight_current_text && l && (family || (s >= 0 && orig === s)) ? l : "";
        // Other dates and double lessons must span the extra note rows too.
        const grouped = shared?.has(groupStart);
        let rowSpan = merge.span;
        if (!grouped && sharedRows?.size) {
          for (let k = rowIndex; k < rowIndex + merge.span; k++) if (sharedRows.has(k)) rowSpan++;
        }
        return currentColor && (Ct += `color:${currentColor};`), d`<td ?data-day-start=${family && P > 0 && P % span === 0} class=${G} style=${Ct} rowspan=${rowSpan} @mouseenter=${event => this.updatePreviewTooltip(t, event, m.family_entities?.[orig])} @click=${(event) => this.handlePreviewCell(t, event, rowIndex, orig, dateForColumn(P), merge.span, grid?.rows)}>${this.renderCell(F, t, !!I, currentColor, changes, this.getDatedCellDetails(t, rowForDay ?? m, orig, dateForColumn(P), dated.entries), statusAppearance.colors)}${grouped ? f : datedCell.notes.map(note => this.renderCellNote(t, rowForDay ?? m, orig, dateForColumn(P), note))}</td>`;
      })}
                  </tr>
                  ${shared ? d`<tr class="familyNotesRow">
                    ${Array.from(shared, ([first, notes]) => d`<td colspan=${span} ?data-day-start=${first > 0}
                      class=${t.highlight_today && dateKey(slotDates[first]) === dateKey(new Date()) ? "today" : ""}
                      style=${`--sp-hl:${n};`}>
                      ${notes.map(note => this.renderCellNote(t, m, first, slotDates[first], note))}
                    </td>`)}
                  </tr>` : f}
                `;
    })}
            </tbody>
          </table>
          ${upcoming.length ? d`<div class="upcomingNotes"><strong>Anstehende Termine</strong>
            ${upcoming.map(note => d`<div class="datedNote" style=${datedNoteStyle(note)}
              title=${cardEditDialog(this) ? "Hinweis bearbeiten" : f}
              role=${cardEditDialog(this) ? "button" : f} tabindex=${cardEditDialog(this) ? "0" : f}
              @click=${event => this.handlePreviewNote(t, event, { time: note.periods[0] }, 0, new Date(`${note.date}T12:00:00`), note)}
              @keydown=${event => { if (cardEditDialog(this) && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); this.handlePreviewNote(t, event, { time: note.periods[0] }, 0, new Date(`${note.date}T12:00:00`), note); } }}><strong>${note.text}</strong><br>${entrySummary(note).detail}</div>`)}
          </div>` : f}
          ${grid?.warnings.map(warning => d`<div class="datedWarning" role="status">${warning}</div>`)}
          ${dated.warnings.map(warning => d`<div class="datedWarning" role="status">${warning}</div>`)}
          ${this.viewWarning(t, columnDates) ? d`<div class="datedWarning" role="status">${this.viewWarning(t, columnDates)}</div>` : f}
          ${t.holiday_calendar_entity ? (this._holidays?.displayWarnings(true) ?? []).map(warning => d`<div class="datedWarning" role="status">${warning}</div>`) : f}
        </div>
      </ha-card>
    `;
  }
  render() {
    if (!this.config) return d``;
    const t = this.config;
    return d`
      ${this.renderCardLayout(t)}
      ${this._uiPopupOpen ? d`
        <div class="popupBackdrop" @click=${(e) => this.closeWeekPopup(e)}>
          <div class="popupShell">
            ${this.renderCardLayout(t, "week", !0)}
          </div>
        </div>
      ` : d``}
    `;
  }
}, D.styles = It`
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
`, D);
X = /* @__PURE__ */ new WeakMap();
tt = /* @__PURE__ */ new WeakMap();
et = /* @__PURE__ */ new WeakMap();
st = /* @__PURE__ */ new WeakMap();
it = /* @__PURE__ */ new WeakMap();
rt = /* @__PURE__ */ new WeakMap();
nt = /* @__PURE__ */ new WeakMap();
ot = /* @__PURE__ */ new WeakMap();
$([
  Zt({ attribute: !1 })
], v.prototype, "hass", 1);
$([
  M()
], v.prototype, "config", 1);
$([
  M()
], v.prototype, "_rowsCache", 1);
$([
  M()
], v.prototype, "_noData", 1);
$([
  M()
], v.prototype, "_noDataMsg", 1);
$([
  M()
], v.prototype, "_jsonRows", 1);
$([
  M()
], v.prototype, "_jsonStatus", 1);
$([
  M()
], v.prototype, "_jsonError", 1);
let Xt = v;
function cardEditDialog(element) {
  // Cross HA's shadow roots, but never bind unrelated dashboard cards globally.
  for (let node = element; node; node = node.parentNode ?? node.host) {
    if (node.localName === "hui-dialog-edit-card") return node;
  }
  return null;
}
function We(r, t, e) {
  r.dispatchEvent(
    new CustomEvent(t, {
      detail: e,
      bubbles: !0,
      composed: !0
    })
  );
}
function E(r, t = !1) {
  if (typeof r == "boolean") return r;
  if (r == null) return t;
  const e = String(r).trim().toLowerCase();
  return ["1", "true", "yes", "on"].includes(e) ? !0 : ["0", "false", "no", "off"].includes(e) ? !1 : t;
}
function Pe(r) {
  return (r ?? "").split(",").map((t) => t.trim()).filter((t) => t.length > 0);
}
function Ne(r) {
  return (r ?? []).map((t) => (t ?? "").toString().trim()).filter(Boolean).join(", ");
}
const ut = class ut extends U {
  constructor() {
    super(...arguments);
    this._unsubEntities = null;
    this._didSubEntities = !1;
    this._open = {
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
    }, this._uiLoaded = !1, this._stopEvent = (t) => {
      try {
        t?.stopPropagation?.();
      } catch {
      }
    };
    this._rowOpen = {};
    this._showCellStyles = !1;
    this._manualWeek = "A";
    this._onPreviewCell = (event) => this.openPreviewCell(event);
    this._onPreviewNote = (event) => this.openPreviewNote(event);
    this._onPreviewTooltip = (event) => {
      if (JSON.stringify(event.detail.config) !== JSON.stringify(this._config)) return;
      if (this._open.dates) event.detail.text = "Termin oder Hinweis hinzufügen";
      event.stopPropagation();
    };
    this._datedToday = dateKey(new Date());
  }
  connectedCallback() {
    super.connectedCallback();
    this._previewDialog = cardEditDialog(this);
    this._previewDialog?.addEventListener("stundenplan-edit-cell", this._onPreviewCell);
    this._previewDialog?.addEventListener("stundenplan-add-note", this._onPreviewNote);
    this._previewDialog?.addEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip);
    this.ensureUiLoaded();
    this.ensureEntitySubscription();
    this.refreshDatedDay();
    this._datedDayTimer = window.setInterval(() => this.refreshDatedDay(), 60000);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._previewDialog?.removeEventListener("stundenplan-edit-cell", this._onPreviewCell);
    this._previewDialog?.removeEventListener("stundenplan-add-note", this._onPreviewNote);
    this._previewDialog?.removeEventListener("stundenplan-preview-tooltip", this._onPreviewTooltip);
    this._previewDialog = null;
    this._datedDraftEntry = null;
    this._datedReplacementDraft = null;
    window.clearInterval(this._datedDayTimer);
    this._datedDayTimer = undefined;
    try {
      this._unsubEntities?.();
    } catch {
    }
    this._unsubEntities = null;
    this._didSubEntities = !1;
  }
  refreshDatedDay() {
    const today = dateKey(new Date());
    if (today !== this._datedToday) {
      this._datedToday = today;
      this.requestUpdate();
    }
  }
  noteKey() {
    return isFamilySource(this._config.source_type) ? "family_notes" : "dated_entries";
  }
  async openPreviewNote(event) {
    const { config, date, period, note, sourceText, target } = event.detail ?? {};
    if (!this._config || JSON.stringify(config) !== JSON.stringify(this._config) || !validDate(date) || !period) return;
    if (!note && this._config.source_type === "manual" && !this._open.dates) return;
    event.preventDefault();
    event.stopPropagation();
    this._open = { ...this._open, dates: true };
    this._datedReadOnly = false;
    if (note) {
      const when = new Date(`${date}T12:00:00`);
      const index = isFamilySource(config.source_type) ? note.index : (this._config.dated_entries ?? []).findIndex(entry => {
        const entries = collectEntries({ dated_entries: [entry] }).entries;
        return applyDatedEntries(sourceText, { time: period }, 0, when, entries).notes.some(candidate =>
          candidate.text === note.text && (candidate.color || "") === (note.color || "") && (candidate.background || "") === (note.background || ""));
      });
      if (!Number.isInteger(index) || index < 0) { this._datedReadOnly = true; this.requestUpdate(); return; }
      this._datedOpen = index;
      this.requestUpdate(); await this.updateComplete;
      const panel = this.shadowRoot.querySelector(`[data-entry-index="${index}"]`);
      const archive = panel?.closest(".pastDatedEntries"); if (archive) archive.open = true;
      const input = panel?.querySelector("input[data-note-text]");
      input?.scrollIntoView({ block: "nearest" }); input?.focus({ preventScroll: true });
      return;
    }
    await this.addDatedNote(date, period, target);
  }
  async addDatedNote(date, period, target) {
    // A draft is editor-only; clicking the preview must not dirty the card config.
    this._datedDraftEntry ??= { action: "note", match: "period", text: "", dates: [], periods: [] };
    this._datedOpen = -1;
    this.updateDatedEntry(-1, { ...(date ? { dates: [date] } : {}), ...(period ? { periods: [period] } : {}), ...(target ? {target} : {}) });
    await this.updateComplete;
    const input = this.shadowRoot.querySelector(`[data-entry-index="${this._datedOpen}"] input[data-note-text]`);
    input?.scrollIntoView({ block: "nearest" }); input?.focus({ preventScroll: true });
  }
  async openPreviewCell(event) {
    const { config, rowIndex, dayIndex, week } = event.detail ?? {};
    if (!this._config || this._config.source_type !== "manual" ||
        JSON.stringify(config) !== JSON.stringify(this._config)) return;
    const rows = week === "B" ? this._config.rows_b : this._config.rows;
    const row = rows?.[rowIndex];
    if (!row || !Number.isInteger(rowIndex) ||
        (!ct(row) && (!Number.isInteger(dayIndex) || dayIndex < 0 || dayIndex >= this._config.days.length))) return;
    event.stopPropagation();
    this._manualWeek = week === "B" ? "B" : "A";
    this._open = { ...this._open, manual: !0 };
    this._rowOpen = { [rowIndex]: !0 };
    this.requestUpdate();
    await this.updateComplete;
    if (!this.isConnected) return;
    const panel = this.shadowRoot.querySelectorAll(".rowPanel")[rowIndex];
    const input = ct(row) ? panel?.querySelector('ha-input[label="Pausentext"]')
      : panel?.querySelectorAll(".lessonArea")[dayIndex];
    input?.scrollIntoView({ block: "nearest", inline: "nearest" });
    input?.focus({ preventScroll: !0 });
  }
  async ensureEntitySubscription() {
    if (this._didSubEntities) return;
    const hass = this.hass;
    if (!hass || !hass.connection) return;
    try {
      const sub = hass.connection.subscribeEntities;
      if (typeof sub === "function") {
        this._didSubEntities = !0;
        this._unsubEntities = await sub(() => {
          // no-op
        });
      }
    } catch {
      this._didSubEntities = !0;
      this._unsubEntities = null;
    }
  }
  async ensureUiLoaded() {
    if (!this._uiLoaded) {
      this._uiLoaded = !0;
      try {
        await window.loadCardHelpers?.();
      } catch {
      }
      setTimeout(() => this.requestUpdate(), 0);
      this.ensureEntitySubscription();
    }
  }
  setConfig(t) {
    this.ensureUiLoaded();
    const e = ((t?.type ?? "") + "").toString();
    if (e !== "custom:stundenplan-card" && e !== "stundenplan-card")
      throw new Error(`Unsupported editor type: ${e}`);
    const next = this.normalizeConfig(this.clone(t));
    this.resetNoteDraftOnSourceChange(next);
    this._config = next;
  }
  resetNoteDraftOnSourceChange(next) {
    if (isFamilySource(this._config?.source_type) !== isFamilySource(next.source_type)) {
      this._datedDraftEntry = null;
      this._datedOpen = null;
      this._datedReadOnly = false;
    }
  }
  normalizeConfig(t) {
    return new Xt().normalizeConfig(t);
  }
  clone(t) {
    try {
      return structuredClone(t);
    } catch {
      return JSON.parse(JSON.stringify(t));
    }
  }
  emit(t) {
    this._config = t, We(this, "config-changed", { config: t });
  }
  setValue(t, e) {
    this._config && this.emit({ ...this._config, [t]: e });
  }
  toggleOpen(t) {
    this._open = { ...this._open, [t]: !this._open[t] };
  }
  findBestRowsAttribute(t) {
    const s = this.hass?.states?.[t]?.attributes ?? {};
    return s.rows_ha != null ? { attr: "rows_ha", timeKey: "time" } : s.rows != null ? { attr: "rows", timeKey: "time" } : s.rows_table != null ? { attr: "rows_table", timeKey: "time" } : s.rows_json != null ? { attr: "rows_json", timeKey: "time" } : { attr: "rows_ha", timeKey: "time" };
  }
  setSourceType(t) {
    if (!this._config) return;
    const e = t === "entity" || t === "json" || t === "manual" || t === "sensor" || isFamilySource(t) ? t : "manual", s = { ...this._config, source_type: e };
    const fromJsonSensor = e === "family_json" && this._config.source_type === "sensor";
    this.resetNoteDraftOnSourceChange(s);
    if (e === "family_json" && !s.family_json) {
      s.family_json = jsonFields(fromJsonSensor ? {attribute:s.source_attribute, time_key:s.source_time_key} : {});
    }
    if (isFamilySource(e) && !s.family_members) {
      const entity = fromJsonSensor ? s.source_entity_legacy || s.source_entity :
        e === "family" && this._config.source_type === "entity" ? s.source_entity_integration || s.source_entity : "";
      s.family_members = familyMembers([{entity}]);
    }
    if (isFamilySource(e)) {
      // Emit the same normalized field order the preview uses for its editor identity check.
      this.emit(this.normalizeConfig(s));
      return;
    }
    if (e === "json" && s.json_url == null && (s.json_url = ""));
    if (e === "entity") {
      s.source_entity == null && (s.source_entity = "");
      // Stundenplan24-Integration: Attribute/Time-Key sind fest verdrahtet
      s.source_attribute = "rows_table";
      s.source_time_key = "time";
    }
    if (e === "sensor") {
      s.source_entity == null && (s.source_entity = "");
      s.source_entity_integration = "";
      s.source_attribute = (s.source_attribute ?? "").toString().trim() || "plan";
      s.source_time_key = (s.source_time_key ?? "").toString().trim() || "Stunde";
    }
    this.emit(s);
  }
  setSourceEntity(t) {
    if (!this._config) return;
    const e = (t ?? "").toString().trim();
    const st = (this._config.source_type ?? "manual").toString();

    if (st === "sensor") {
      // Single-Source: keep its own field + effective source_entity
      this.emit({
        ...this._config,
        source_type: "sensor",
        source_entity: e,
        source_entity_legacy: e
      });
      return;
    }

    if (st === "entity") {
      // Stundenplan24 (Integration): keep its own field + fixed attr/time + effective source_entity
      // Zusätzlich: passenden week_offset_entity automatisch ableiten (sensor.X_woche -> number.X_woche_offset),
      // damit Blättern immer funktioniert.
      const sid = (e ?? "").toString().trim();
      let derivedOffset = "";
      if (sid) {
        // sensor.07d_woche -> number.07d_woche_offset
        derivedOffset = this.hass?.states?.[sid]?.attributes?.week_offset_entity || je(sid);
      }

      this.emit({
        ...this._config,
        source_type: "entity",
        source_entity: e,
        source_entity_integration: e,
        source_attribute: "rows_table",
        source_time_key: "time",
        week_offset_entity: derivedOffset
      });
      return;
    }

    // fallback: just set effective
    this.emit({
      ...this._config,
      source_entity: e
    });
  }
  setJsonUrl(t) {
    this._config && this.emit({
      ...this._config,
      source_type: "json",
      json_url: (t ?? "").toString()
    });
  }
  renderSection(t, e, s) {
    const i = !!this._open[e];
    const sections = {
      general: ["Titel, Schultage und die grundlegende Ansicht.", "M4 5h16M4 12h16M4 19h16M8 3v4M16 10v4M10 17v4"],
      sources: ["Woher dein Stundenplan kommt.", "M4 4h16v5H4zM4 15h16v5H4zM8 9v6M16 9v6"],
      manual: ["Fächer, Zeiten und Pausen selbst eintragen.", "M4 4h16v16H4zM4 9h16M9 4v16M9 14h11"],
      filters: ["Fächer/Angebote gezielt ausblenden.", "M3 4h18l-7 8v7l-4 2v-9z"],
      dates: ["Klassenarbeiten und Erinnerungen nach Datum und Stunde.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15h8M12 12v6"],
      holidays: ["Ferien aus einem Kalender im Stundenplan kennzeichnen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M8 15l3 3 5-5"],
      replacements: [isFamilySource(this._config.source_type) ? "Fächer für alle Kinder umbenennen." : "Fächer dauerhaft umbenennen oder an einzelnen Tagen ersetzen.", "M4 7h14l-3-3M20 17H6l3 3M18 7l-3 3M6 17l3-3"],
      rolling: ["Ganze Woche oder ab heute: Ansicht und Zeitraum wählen.", "M4 5h16v16H4zM8 3v4M16 3v4M4 10h16M9 15h6M13 13l2 2-2 2"],
      typography: ["Textgrößen und Abstände deiner Karte.", "M3 5h12M9 5v15M6 20h6M15 12h6M18 12v8"],
      highlights: ["Heute, aktuellen Unterricht und Pausen hervorheben.", "M12 3l3 6 6 1-4 5 1 6-6-3-6 3 1-6-4-5 6-1z"],
      colors: ["Farben und Transparenz der Hervorhebungen.", "M12 3C8 8 5 11 5 15a7 7 0 0 0 14 0c0-4-3-7-7-12zM8 15a4 4 0 0 0 4 4"],
      appearance: ["Kartenflächen, Tabellenlinien und Transparenz.", "M3 4h18v16H3zM3 9h18M3 14h18M9 9v11"]
    };
    const [description, icon] = sections[e] ?? ["", "M4 4h16v16H4z"];
    return d`
      <div class="section" data-section=${e}>
        <button type="button" class="sectionHead" aria-expanded=${String(i)} aria-controls=${`section-${e}`} @click=${() => this.toggleOpen(e)}>
          <svg class="sectionIcon" viewBox="0 0 24 24" aria-hidden="true"><path d=${icon}></path></svg>
          <span class="sectionLabels"><span class="sectionTitle">${t}</span><span class="sectionDescription">${description}</span></span>
          <svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d=${i ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}></path></svg>
        </button>
        ${i ? d`<div class="sectionBody" id=${`section-${e}`}>${s}</div>` : d``}
      </div>
    `;
  }
  getFilterSubjects() {
    const config = this._config;
    let rows = [];
    if ((config.source_type ?? "manual") === "manual") {
      rows = [...(config.rows ?? []), ...(config.week_mode === "kw_parity" ? config.rows_b ?? [] : [])];
    } else if (config.source_type !== "json") {
      // Read existing HA state only; opening the editor must not trigger HTTP requests.
      const reader = new Xt();
      reader.hass = this.hass;
      if (config.source_type === "family_json") {
        rows = [...jsonFamilyViews(this.hass, config).values()].flatMap(view =>
          Object.values(view.data?.weeks ?? {}).flatMap(table =>
            reader.buildRowsFromArray({...config, source_time_key:"time"}, table) ?? []));
      } else {
        rows = config.source_type === "family" ? config.family_members.flatMap(member =>
          reader.getRowsFromEntity({...config, source_time_key:"time"}, member.entity, "rows_table") ?? []) : reader.getRowsResolved(config);
      }
    }
    const labels = [...(config.hidden_subjects ?? [])];
    for (const row of rows ?? []) {
      if (ct(row)) continue;
      for (const cell of row.cells ?? []) {
        for (const block of String(cell).split(/\r?\n\s*\r?\n/)) {
          const subject = cellSubject(block);
          if (subject && !/^[\s—–-]+$/.test(subject)) labels.push(subject);
        }
      }
    }
    return normalizeHiddenSubjects(labels).sort((a, b) => a.localeCompare(b, "de"));
  }
  renderSubjectAliases() {
    const rules = this._config.subject_aliases ?? [];
    const draft = this._aliasDraft;
    const showLabelOption = (this._config.source_type ?? "manual") !== "manual" || this._config.show_subject_label;
    let legacySchulmanager = false;
    if (showLabelOption) {
      const reader = new Xt();
      reader.hass = this.hass;
      const attrs = timetableSourceAttributes(this.hass, this._config, reader.getActiveWeek(this._config));
      legacySchulmanager = attrs?.view_service === 1 && attrs.provider === "schulmanager" &&
        !attrs.loading && !attrs.meta?.source_interface;
    }
    const edit = async rule => {
      this._aliasDraft = { original: rule?.subject, subject: rule?.subject ?? "", name: rule?.name ?? "" };
      this.requestUpdate();
      await this.updateComplete;
      this.shadowRoot.querySelector('.aliasForm input')?.focus();
    };
    return d`<div class="datedFields">
      ${showLabelOption ? d`
        ${this.renderToggle("show_subject_label", "Kursbezeichnung anzeigen")}
        ${legacySchulmanager ? d`<div class="infoBox" data-legacy-course-label-source>
          <strong>Die bisherige Schulmanager-Anbindung liefert keine Kursbezeichnungen.</strong>
          <div>Öffne in der <a href="/config/integrations/integration/stundenplan24_week" target="_blank" rel="noopener">Stundenplan Suite</a> beim verwendeten Eintrag <strong>Konfigurieren</strong> und wähle <strong>Neue Schulmanager-Schnittstelle verwenden</strong>. Der Schalter hier stellt die Datenquelle nicht um.</div>
        </div>` : f}
        <div class="hint">Die Anzeige ändert sich nur, wenn die Schule eine andere Kursbezeichnung liefert. Voraussetzung: Suite ab v0.5.0 mit neuer Schulmanager-Schnittstelle und Schulmanager Online ab v0.14.0. Eigene Umbenennungen haben Vorrang; Filter und Fachfarben bleiben unverändert.</div><hr>` : f}
      <strong>Dauerhaft umbenennen</strong>
      <div class="hint">In jeder Woche einen anderen Namen anzeigen, z. B. BSS → Sport. Filter und Fachfarben verwenden weiterhin das ursprüngliche Kürzel.</div>
      ${rules.map(rule => d`<div class="aliasRule"><button type="button" class="spBtn" aria-label=${"Umbenennung bearbeiten: " + rule.subject} @click=${() => edit(rule)}>${rule.subject} → ${rule.name}</button>
        <button type="button" class="datedRemove" aria-label=${"Umbenennung entfernen: " + rule.subject}
          @click=${() => { if (draft?.original === rule.subject) this._aliasDraft = null; this.setValue("subject_aliases", rules.filter(item => item !== rule)); }}>×</button></div>`)}
      ${draft ? d`<form class="datedFields aliasForm" @submit=${event => {
        event.preventDefault();
        const form = event.currentTarget;
        const subject = form.elements.subject.value.trim(), name = form.elements.alias.value.trim();
        if (!subject || !name) return;
        this._aliasDraft = null;
        this.setValue("subject_aliases", normalizeSubjectAliases([...rules.filter(rule => rule.subject !== draft.original), {subject, name}]));
      }}>
        <datalist id="alias-subjects">${this.getFilterSubjects().map(subject => d`<option value=${subject}></option>`)}</datalist>
        <label>Fach / Kürzel<input required name="subject" list="alias-subjects" placeholder="z. B. BSS" .value=${draft.subject} @input=${e => draft.subject = e.target.value}></label>
        <label>Anzeigen als<input required name="alias" placeholder="z. B. Sport" .value=${draft.name} @input=${e => draft.name = e.target.value}></label>
        <button type="submit" class="spBtn">Zuordnung übernehmen</button>
        <button type="button" class="spBtn" @click=${() => { this._aliasDraft = null; this.requestUpdate(); }}>Abbrechen</button>
      </form>` : d`<button type="button" class="spBtn" @click=${() => edit(null)}>+ Umbenennung hinzufügen</button>`}
    </div>`;
  }
  renderFilterSettings() {
    if (!this._open.filters) return this.renderSection("Inhalte filtern", "filters", f);
    const selected = this._config.hidden_subjects ?? [];
    const subjects = this.getFilterSubjects();
    const reader = new Xt();
    reader.hass = this.hass;
    const suite = suiteFilterInfo(this.hass, this._config, reader.getActiveWeek(this._config));
    const localFilters = this.renderCardSubjectFilters(selected, subjects, !!suite);
    return this.renderSection("Inhalte filtern", "filters", d`
      ${suite ? d`<div class="infoBox suiteFilters" data-suite-filters>
        <strong>Bereits durch die Suite ausgeblendet</strong>
        ${suite.courses === null ? d`<p>Diese Suite-Version übermittelt noch keine Liste der ausgeblendeten Kurse.</p>`
          : suite.courses.length ? d`<ul style="margin:8px 0;padding-left:20px;overflow-wrap:anywhere">
            ${suite.courses.map(course => d`<li>${course.label}</li>`)}
          </ul>` : d`<p>In der Suite sind keine Kurse ausgeblendet.</p>`}
        <div>Die Kursauswahl verwaltest du in den Einstellungen der Stundenplan Suite. Sie gilt für alle Karten mit dieser Quelle.</div>
      </div>
      <details class="additionalCardFilters">
        <summary>Zusätzliche Filter nur für diese Karte${selected.length ? d`<span class="hint">${selected.length} Fächer/Angebote zusätzlich ausgeblendet</span>` : f}</summary>
        ${localFilters}
      </details>` : localFilters}
    `);
  }
  renderCardSubjectFilters(selected, subjects, isSuite) {
    return d`
      <div class="hint">Wähle die Fächer/Angebote aus, an denen dein Kind nicht teilnimmt. Nur diese Karte wird gefiltert; die Quelldaten bleiben unverändert.</div>
      ${subjects.length ? d`<div class="subjectChoices" role="group" aria-label="Zum Ausblenden auswählen">
        ${subjects.map(subject => d`<label class="subjectChoice">
          <input type="checkbox" .checked=${selected.some(value => subjectKey(value) === subjectKey(subject))}
            @change=${event => this.setValue("hidden_subjects", event.target.checked
              ? normalizeHiddenSubjects([...selected, subject])
              : selected.filter(value => subjectKey(value) !== subjectKey(subject)))}>
          <span>${subject}</span>
        </label>`)}
      </div>` : d`<div class="hint">Keine Fächer/Angebote in der aktuellen Quelle gefunden. Du kannst sie unten selbst ergänzen.</div>`}
      <form class="subjectAdd" @submit=${event => {
        event.preventDefault();
        const input = event.currentTarget.elements.namedItem("subject");
        if (!input.value.trim()) return;
        this.setValue("hidden_subjects", normalizeHiddenSubjects([...selected, input.value]));
        input.value = "";
      }}>
        <label>Fächer/Angebote ergänzen<input name="subject" type="text" placeholder="z. B. Ess/Spi GT" autocomplete="off"></label>
        <button type="submit" class="spBtn">Hinzufügen</button>
      </form>
      <div class="hint">Verglichen wird der vollständige Fachname in der ersten Zeile, nicht Raum, Lehrkraft oder Hinweise. Groß-/Kleinschreibung spielt keine Rolle. Neue Namen werden nicht automatisch ausgewählt.</div>
      ${selected.length ? d`<div class="infoBox slim">${selected.length} Fächer/Angebote ausgeblendet. Vollständig leere Endzeilen werden gekürzt. „Nach der letzten Stunde“ berücksichtigt nur die verbleibenden Einträge des jeweiligen Tages.</div>
        <button type="button" class="spBtn" @click=${() => this.setValue("hidden_subjects", [])}>${isSuite ? "Kartenfilter zurücksetzen" : "Alle Einträge wieder anzeigen"}</button>` : f}
    `;
  }
  updateDatedEntry(index, patch) {
    const key = this.noteKey();
    if (index === -1 || index === -2) {
      const draftKey = index === -1 ? "_datedDraftEntry" : "_datedReplacementDraft";
      if (!this[draftKey]) return;
      this[draftKey] = { ...this[draftKey], ...patch };
      const draft = { ...this[draftKey], enabled: true };
      if (key === "family_notes" ? familyNoteError(draft, familyTargets(this._config.family_members)) : validateEntry(draft)) {
        this.requestUpdate(); return;
      }
      const entries = this._config[key] ?? [];
      const completed = this[draftKey];
      this[draftKey] = null;
      this._datedOpen = entries.length;
      this.setValue(key, [...entries, completed]);
      return;
    }
    const entries = [...(this._config[key] ?? [])];
    entries[index] = { ...entries[index], ...patch };
    this.setValue(key, entries);
  }
  renderDatedSettings(action = "note") {
    const replacement = action === "replace", section = replacement ? "replacements" : "dates",
      title = replacement ? "Fachnamen & Abweichungen" : "Termine und Hinweise eintragen";
    if (!this._open[section]) return this.renderSection(title, section, f);
    const config = this._config, key = this.noteKey(), entries = config[key] ?? [];
    const family = key === "family_notes", targets = family ? familyTargets(config.family_members) : null;
    const visibleEntries = entries.map((raw, index) => ({ raw, index })).filter(({ raw }) => (raw?.action === "replace") === replacement);
    const currentEntries = visibleEntries.filter(({ raw }) => !isPastEntry(raw, this._datedToday));
    if (!replacement && this._datedDraftEntry) currentEntries.push({ raw: this._datedDraftEntry, index: -1 });
    if (replacement && this._datedReplacementDraft) currentEntries.push({ raw: this._datedReplacementDraft, index: -2 });
    const pastEntries = visibleEntries.filter(({ raw }) => isPastEntry(raw, this._datedToday));
    const formatList = value => Array.isArray(value) ? value.join(", ") : typeof value === "string" ? value : "";
    const renderEntry = ({ raw, index }) => {
        const entry = raw && typeof raw === "object" ? raw : {}, error = family ? familyNoteError(raw, targets) : validateEntry(raw),
          byPeriod = isPeriodNote(entry), summary = entrySummary(entry, this._datedToday);
        return d`<details class="datedEntry" data-entry-index=${index} .open=${this._datedOpen === index}>
          <summary><span class="datedTitle">${replacement ? `${entry.subject || "Fach"} → ${entry.text || "Neuer Fachname"}` : summary.title}</span><span class="datedMeta">${family ? (targets.get(entry.target) ?? "Kind auswählen") + " · " : ""}${index < 0 ? "Entwurf · " : ""}${summary.detail}</span>
            <button type="button" class="datedRemove" aria-label=${index < 0 ? "Entwurf verwerfen" : "Eintrag entfernen"}
              title=${index < 0 ? "Entwurf verwerfen" : `${summary.title} entfernen`} @click=${event => {
                event.preventDefault(); event.stopPropagation();
                this._datedOpen = -1;
                if (index < 0) { this[index === -1 ? "_datedDraftEntry" : "_datedReplacementDraft"] = null; this.requestUpdate(); return; }
                this.setValue(key, entries.filter((_, i) => i !== index));
              }}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"></path></svg></button>
          </summary>
          <div class="datedFields">
            ${index < 0 ? d`<div class="hint">${replacement ? "Noch nicht übernommen. Erst mit ursprünglichem Fach, neuem Fachnamen und Datum wird daraus eine Abweichung." : "Noch nicht übernommen. Erst mit Text, Datum und Stunde wird daraus ein Termin. Weitere Fachklicks ändern nur diesen Entwurf."}</div>` : f}
            <label class="subjectChoice"><input type="checkbox" .checked=${entry.enabled !== false}
              @change=${event => this.updateDatedEntry(index, { enabled: event.target.checked })}><span>Aktiv</span></label>
            ${family ? d`<label>Für wen?<select aria-label="Für wen?" @change=${event => this.updateDatedEntry(index, {target:event.target.value})}>
              <option value="" disabled .selected=${!targets.has(entry.target)}>${entry.target ? "Kind nicht mehr verfügbar" : "Kind auswählen"}</option>
              ${[...targets].map(([value,label]) => d`<option value=${value} .selected=${entry.target === value}>${label}</option>`)}
            </select></label>` : f}
            ${replacement ? d`<label>Ursprüngliches Fach<input type="text" .value=${entry.subject ?? ""} placeholder="z. B. Sport oder Mathe"
              @change=${event => this.updateDatedEntry(index, { subject: event.target.value })}></label>` : !byPeriod ? d`<details class="legacyAssignment"><summary>Bisherige Fachzuordnung: ${entry.subject || "nicht angegeben"}</summary>
              <div class="datedFields"><div class="hint">Dieser ältere Eintrag gilt weiterhin nur beim gewählten Fach. Für die Umstellung Unterrichtsstunden angeben; danach gilt er dort unabhängig vom Fachnamen.</div>
              <label>Fach für bisherigen Eintrag<input type="text" .value=${entry.subject ?? ""} @change=${event => this.updateDatedEntry(index, { subject: event.target.value })}></label>
              <button type="button" class="spBtn" ?disabled=${!formatList(entry.periods).trim()} @click=${() => {
                const converted = { ...entry, match: "period" }; delete converted.subject;
                const next = [...entries]; next[index] = converted; this.setValue(this.noteKey(), next);
              }}>Auf Datum und Stunde umstellen</button></div>
            </details>` : f}
            <label>${entry.action === "replace" ? "Neuer Fachname" : "Termin / Hinweis"}<input type="text" data-note-text .value=${entry.text ?? ""}
              placeholder=${entry.action === "replace" ? "z. B. Schwimmen" : "z. B. Schulaufgabe"}
              @change=${event => this.updateDatedEntry(index, { text: event.target.value })}></label>
            <label>${byPeriod ? "Unterrichtsstunden" : "Stunden (optional)"}<input type="text" .value=${formatList(entry.periods)} placeholder="z. B. 1, 2"
              @change=${event => this.updateDatedEntry(index, { periods: event.target.value })}></label>
            <div class="hint">${byPeriod ? "Nummern der Unterrichtsstunden, z. B. 1 oder 1, 2. Der Termin gilt dort unabhängig vom Fachnamen." : "Leer lassen = alle Stunden des gewählten Fachs. Für einzelne Unterrichtsstunden z. B. 1, 2 eintragen."}</div>
            <div class="dateAdd"><label>Datum auswählen<input type="date" aria-label="Datum auswählen"></label>
              <button type="button" class="spBtn" @click=${event => {
                const input = event.currentTarget.parentElement.querySelector('input');
                if (!input.value || !input.checkValidity()) { input.reportValidity(); return; }
                const dates = formatList(entry.dates ?? entry.date).split(/[,;\n]/).map(value => value.trim()).filter(Boolean);
                this.updateDatedEntry(index, { dates: [...new Set([...dates, input.value])] });
              }}>Datum hinzufügen</button>
            </div>
            <label>Termine (JJJJ-MM-TT, mit Komma getrennt)<textarea rows="2" .value=${formatList(entry.dates ?? entry.date)}
              @change=${event => this.updateDatedEntry(index, { dates: event.target.value })}></textarea></label>
            ${entry.action !== "replace" ? d`<details class="datedColors"><summary>Hinweisfarben (optional)</summary>
              <div class="datedFields">
                <div class="hint">Färbt nur den Hinweis, nicht die Fachzelle. Ohne Auswahl bleibt die bisherige Darstellung erhalten.</div>
                ${this.renderColorPicker("Hinweis: Text", normalizeCssColor(entry.color), value => this.updateDatedEntry(index, { color: normalizeCssColor(value) }), "#ffffff")}
                ${this.renderColorPicker("Hinweis: Hintergrund", normalizeCssColor(entry.background), value => this.updateDatedEntry(index, { background: normalizeCssColor(value) }), "#ffeb3b", 0.25)}
              </div>
            </details>` : f}
            ${error ? d`<div class="hint" role="status">${error} Dieser Eintrag wird noch nicht angewendet.</div>` : f}
          </div>
        </details>`;
    };
    return this.renderSection(title, section, d`
      ${replacement ? d`${this.renderSubjectAliases()}<hr><strong>An bestimmten Tagen ersetzen</strong>` : f}
      ${family ? d`<div class="hint">Klicke auf eine Stunde in der Vorschau oder auf „+ Termin hinzufügen“. Für gemeinsame Hinweise wähle „Alle Kinder“. Die Zuordnung folgt dem Wochensensor, auch wenn du das Kind umbenennst.</div>` : f}
      ${!replacement && !family ? d`<div class="datedFields">
        ${this.isHaEntityPickerAvailable() ? d`<ha-entity-picker
          .hass=${this.hass} .value=${config.calendar_entity ?? ""} .includeDomains=${["calendar"]}
          .label=${"Kalender für Termine (optional)"} .allowCustomEntity=${false}
          @value-changed=${event => { event.stopPropagation(); this.setValue("calendar_entity", event.detail?.value ?? ""); }}
        ></ha-entity-picker>` : d`<label>Kalender für Termine (optional)<select aria-label="Kalender für Termine (optional)"
          .value=${config.calendar_entity ?? ""} @change=${event => this.setValue("calendar_entity", event.target.value)}>
          <option value="">Kein Kalender</option>
          ${Object.keys(this.hass?.states ?? {}).filter(id => id.startsWith("calendar.")).sort().map(id => d`<option value=${id} ?selected=${config.calendar_entity === id}>${this.hass.states[id].attributes?.friendly_name ?? id}</option>`)}
        </select></label>`}
        <div class="hint">Ganztägige Einzeltermine im Kalender anlegen, z. B. „Mathearbeit [3,4]“ oder „Pasta [Essen]“. Andere Termine bleiben im Kalender. Nur die Editorvorschau zeigt, wie viele übersprungen wurden. Die Karte prüft die nächsten 60 Tage alle 5 Minuten.</div>
      </div>` : f}
      ${!replacement && !family ? d`${this.renderToggle("show_upcoming_notes", "Anstehende Termine unter der Tabelle anzeigen")}
        <div class="hint">Standardmäßig aus. Hinweise in den Unterrichtsstunden bleiben sichtbar; gespeicherte Termine werden nicht gelöscht.</div>` : f}
      ${family ? f : d`<div class="hint">${replacement ? "Gib das ursprüngliche Fach und den neuen Fachnamen ein, z. B. Schwimmen → Sport. Wähle die Tage, an denen die Änderung gelten soll. Die Quelldaten bleiben unverändert; kein automatischer Zweiwochenwechsel." : "Klicke auf „+ Termin hinzufügen“ oder auf ein Fach in der Vorschau, um einen Termin oder Hinweis anzulegen. Zukünftige Termine sind auch ohne geladenen Stundenplan über die Datumseingabe möglich. Vorhandene Hinweise kannst du zum Bearbeiten anklicken."}</div>`}
      ${!replacement && this._datedReadOnly ? d`<div class="hint" role="status">Dieser Hinweis gehört zu keinem lokalen Termin. Hinweise aus einem Kalender oder einer Sensorquelle bitte dort bearbeiten.</div>` : f}
      ${!replacement && config.source_type === "manual" ? d`<div class="hint">Solange dieser Bereich geöffnet ist, legt ein Vorschauklick einen Termin an. Zum Bearbeiten der Fächer diesen Bereich schließen.</div>` : f}
      ${!currentEntries.length ? d`<div class="infoBox slim">${replacement ? "Keine aktuellen oder zukünftigen Abweichungen." : !family && (config.calendar_entity || config.dated_entries_entity) ? "Keine aktuellen oder zukünftigen manuell eingetragenen Hinweise." : "Keine aktuellen oder zukünftigen Hinweise."}</div>` : f}
      ${currentEntries.map(renderEntry)}
      <button type="button" class="spBtn" @click=${async () => {
        if (!replacement) { await this.addDatedNote(); return; }
        this._datedReplacementDraft ??= { action, subject: "", text: "", dates: [] };
        this._datedOpen = -2;
        this.requestUpdate();
        await this.updateComplete;
        const input = this.shadowRoot.querySelector('[data-entry-index="-2"] input[type="text"]');
        input?.focus(); input?.scrollIntoView({ block: "nearest" });
      }}>${replacement ? "+ Abweichung hinzufügen" : "+ Termin hinzufügen"}</button>
      ${pastEntries.length ? d`<details class="pastDatedEntries">
        <summary>Vergangene Termine (${pastEntries.length})</summary>
        <div class="hint">Alle Termine dieser Einträge liegen vor heute. Sie bleiben bearbeitbar und im früheren Stundenplan sichtbar. Ein neuer zukünftiger Termin macht einen Eintrag wieder aktuell.</div>
        ${pastEntries.map(renderEntry)}
      </details>` : f}
      ${replacement ? d`<div class="hint">Erkennbare Ausfall- und Vertretungshinweise werden nicht ersetzt. Bei widersprüchlichen Abweichungen bleibt das Original stehen.</div>` : f}
      ${(family ? collectFamilyNotes(config) : collectEntries(config, this.hass)).warnings.map(warning => d`<div class="hint" role="status">${warning}</div>`)}
    `);
  }
  renderHolidaySettings() {
    const config = this._config;
    if (!this._open.holidays) return this.renderSection("Ferien", "holidays", f);
    return this.renderSection("Ferien", "holidays", d`<div class="datedFields">
      ${this.isHaEntityPickerAvailable() ? d`<ha-entity-picker
        .hass=${this.hass} .value=${config.holiday_calendar_entity ?? ""} .includeDomains=${["calendar"]}
        .label=${"Ferienkalender (optional)"} .allowCustomEntity=${false}
        @value-changed=${event => { event.stopPropagation(); this.setValue("holiday_calendar_entity", event.detail?.value ?? ""); }}
      ></ha-entity-picker>` : d`<label>Ferienkalender (optional)<select aria-label="Ferienkalender (optional)"
        .value=${config.holiday_calendar_entity ?? ""} @change=${event => this.setValue("holiday_calendar_entity", event.target.value)}>
        <option value="">Kein Ferienkalender</option>
        ${Object.keys(this.hass?.states ?? {}).filter(id => id.startsWith("calendar.")).sort().map(id => d`<option value=${id} ?selected=${config.holiday_calendar_entity === id}>${this.hass.states[id].attributes?.friendly_name ?? id}</option>`)}
      </select></label>`}
      <div class="hint">Wähle z. B. den Schulmanager-Kalender. Ganztägige Ferieneinträge erscheinen über der Tabelle und an den passenden Tagen, auch wenn sie mehrere Tage dauern. Unterricht und Termine bleiben unverändert.</div>
      <details><summary>Welche Einträge zählen als Ferien?</summary>
        <div class="hint">Nur diese vollständigen Namen werden erkannt (Groß-/Kleinschreibung egal): ${holidayTitles.join(", ")}. Elternabende, Ferienbetreuung und andere Schultermine zählen nicht dazu. Der Kalender wird alle 5 Minuten für den angezeigten Zeitraum geprüft.</div>
        <label>Zusätzliche Ferienbezeichnungen<textarea rows="2" aria-label="Zusätzliche Ferienbezeichnungen"
          placeholder="Ein vollständiger Terminname pro Zeile"
          .value=${normalizeHolidayTitles(config.holiday_extra_titles).join("\n")}
          @change=${event => this.setValue("holiday_extra_titles", normalizeHolidayTitles(event.target.value))}></textarea></label>
        <div class="hint">Nur eindeutige Bezeichnungen für schulfreie Tage ergänzen. Keine Teilwörter oder allgemeinen Schultermine.</div>
      </details>
    </div>`);
  }
  onToggle(t, e) {
    const s = !!t?.target?.checked;
    this.setValue(e, s);
  }
  onText(ev, key) {
  if (!this._config) return;

  const value =
    ev?.detail?.value ??
    ev?.target?.value ??
    ev?.currentTarget?.value ??
    ev?.target?.checked ??
    "";

  this.emit({
    ...this._config,
    [key]: value
  });
}
  getManualRowsKey() {
    return this._config?.week_mode === "kw_parity" && this._manualWeek === "B" ? "rows_b" : "rows";
  }
  getManualRows() {
    const key = this.getManualRowsKey();
    return Array.isArray(this._config?.[key]) ? this.clone(this._config[key]) : [];
  }
  emitManualRows(rows) {
    if (!this._config) return;
    const key = this.getManualRowsKey();
    this.emit({ ...this._config, [key]: rows });
  }
  async scrollToManualRow(index, rowsKey) {
    await this.updateComplete;
    if (!this.isConnected || this._config?.source_type !== "manual" ||
        this.getManualRowsKey() !== rowsKey || !this._open.manual) return;
    const panel = this.shadowRoot?.querySelectorAll(".rowPanel")[index];
    if (!panel?.open) return;
    const heading = panel.querySelector("summary");
    heading?.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" });
    // Focus the heading, not a text field: keep keyboard access without opening a mobile keyboard.
    heading?.focus({ preventScroll: !0 });
  }
  addManualRow() {
    if (!this._config) return;
    const t = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"], e = this.getManualRows(), s = { time: `${e.length + 1}.`, cells: Array.from({ length: t.length }, () => "") };
    this._rowOpen = { ...this._rowOpen, [e.length]: !0 };
    e.push(s), this.emitManualRows(e);
    void this.scrollToManualRow(e.length - 1, this.getManualRowsKey());
  }
  insertManualRowBelow(t) {
    if (!this._config) return;
    const days = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"];
    const rows = this.getManualRows();
    const newRow = { time: `${t + 2}.`, start: "", end: "", cells: Array.from({ length: days.length }, () => "") };
    rows.splice(t + 1, 0, newRow);
    this.emitManualRows(rows);
  }
  insertManualBreakBelow(t) {
    if (!this._config) return;
    const rows = this.getManualRows();
    rows.splice(t + 1, 0, { break: !0, time: "", label: "Pause" });
    this.emitManualRows(rows);
  }

  removeManualRow(t) {
    if (!this._config) return;
    const e = this.getManualRows();
    e.splice(t, 1), this.emitManualRows(e);
  }
  updateManualRow(t, e) {
    if (!this._config) return;
    const s = this.getManualRows(), i = s[t];
    s[t] = { ...i, ...e }, this.emitManualRows(s);
  }
  updateManualCell(t, e, s) {
    if (!this._config) return;
    const i = this.getManualRows(), n = i[t];
    if (!n || ct(n)) return;
    const o = n, l = Array.isArray(o.cells) ? o.cells.slice() : [];
    l[e] = s, i[t] = { ...o, cells: l }, this.emitManualRows(i);
  }

  addLessonRow() {
    this.addManualRow();
  }
  addBreakRow() {
    if (!this._config) return;
    const e = this.getManualRows();
    this._rowOpen = { ...this._rowOpen, [e.length]: !0 };
    e.push({ break: !0, time: "", label: "Pause" });
    this.emitManualRows(e);
    void this.scrollToManualRow(e.length - 1, this.getManualRowsKey());
  }
  toggleManualBreak(t, e) {
    if (!this._config) return;
    const s = this._config.days ?? ["Mo", "Di", "Mi", "Do", "Fr"];
    const i = this.getManualRows();
    const n = i[t];
    if (!n) return;
    if (e) {
      const time = (n.time ?? "").toString();
      const label = (n.label ?? "Pause").toString();
      i[t] = { break: !0, time, label };
    } else {
      const time = (n.time ?? "").toString();
      i[t] = { time, start: "", end: "", cells: Array.from({ length: s.length }, () => "") };
    }
    this.emitManualRows(i);
  }
  updateManualCellStyle(t, e, s) {
    if (!this._config) return;
    const i = this.getManualRows();
    const n = i[t];
    if (!n || ct(n)) return;
    const o = n;
    const l = Array.isArray(o.cell_styles) ? o.cell_styles.slice() : [];
    const a = l[e] ?? {};
    l[e] = { ...a, ...s };
    i[t] = { ...o, cell_styles: l };
    this.emitManualRows(i);
  }
  
  renderManualRows() {
    if (!this._config) return d``;
    const c = this._config;
    const days = c.days ?? ["Mo", "Di", "Mi", "Do", "Fr"];
    const alternating = c.week_mode === "kw_parity";
    const activeWeek = alternating && this._manualWeek === "B" ? "B" : "A";
    const rows = activeWeek === "B" && Array.isArray(c.rows_b) ? c.rows_b : Array.isArray(c.rows) ? c.rows : [];
    return d`
      <div class="manualWeekBox">
        <div class="optRow">
          <div>
            <div class="optTitle">Wechselwochen A/B</div>
            <div class="sub">Zwei manuelle Pläne automatisch nach Kalenderwoche wechseln.</div>
          </div>
          <ha-switch
            .checked=${alternating}
            @change=${(e) => {
              const enabled = !!e?.target?.checked;
              const rowsB = Array.isArray(c.rows_b) && c.rows_b.length ? c.rows_b : this.clone(c.rows ?? []);
              this._manualWeek = "A";
              this._rowOpen = {};
              this.emit({ ...c, week_mode: enabled ? "kw_parity" : "off", rows_b: rowsB });
            }}
          ></ha-switch>
        </div>

        ${alternating ? d`
          <ha-form
            .hass=${this.hass}
            .data=${{ week_a_is_even_kw: E(c.week_a_is_even_kw, !0) }}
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
            @value-changed=${(e) => {
              const value = e?.detail?.value?.week_a_is_even_kw;
              if (typeof value === "boolean") this.setValue("week_a_is_even_kw", value);
            }}
          ></ha-form>

          <div class="manualWeekTabs">
            ${["A", "B"].map((week) => d`
              <button
                type="button"
                class=${`spBtn ${activeWeek === week ? "spBtnActive" : ""}`}
                @click=${() => {
                  this._manualWeek = week;
                  this._rowOpen = {};
                  this.requestUpdate();
                }}
              >Woche ${week} bearbeiten</button>
            `)}
          </div>
          <div class="hint">Aktuell bearbeitest du Woche ${activeWeek}. Die Karte zeigt automatisch den zur Kalenderwoche passenden Plan.</div>
        ` : d``}
      </div>

      ${rows.length ? d`<div class="rowsTop">
        <div class="rowsTitle">Stundenplan${alternating ? ` · Woche ${activeWeek}` : ""}</div>

        <div class="btnBar">
          <div class="toggleInline">
            <div class="toggleText">Zellfarben</div>
            <ha-switch
              .checked=${!!this._showCellStyles}
              @change=${(e) => {
                this._showCellStyles = !!e?.target?.checked;
                this.requestUpdate();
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
      ` : d`<div class="manualEmpty">
        <div class="rowsTitle">${alternating ? `Woche ${activeWeek}: Noch keine Einträge` : "Noch keine Stunden angelegt"}</div>
        <div class="hint">Lege zuerst eine Stunde an, um Zeiten und Fächer einzutragen. Die Eingabefelder öffnen sich automatisch.</div>
        <div class="btnBar">
          <button type="button" class="spBtn manualAdd manualAddPrimary" @click=${this.addLessonRow}>Erste Stunde hinzufügen</button>
          <button type="button" class="spBtn manualAdd" @click=${this.addBreakRow}>+ Pause</button>
        </div>
      </div>`}

      ${rows.map((r, idx) => {
        const isBreak = ct(r);
        const header = isBreak ? `Pause · ${(r.time ?? "").toString()}` : `Stunde · ${(r.time ?? "").toString()}`;
        const lr = r;
        const start = (lr.start ?? "").toString();
        const end = (lr.end ?? "").toString();
        const label = (r.label ?? "Pause").toString();

        return d`
          <details
            class="rowPanel"
            ?open=${this._rowOpen?.[idx] ?? !1}
            @toggle=${(e) => {
              try {
                this._rowOpen[idx] = !!e?.target?.open;
              } catch {}
            }}
          >
            <summary>
              <div class="rowHead">
                <div class="rowHeadTitle">${header || `Zeile ${idx + 1}`}</div>
                <div class="rowHeadMeta">${isBreak ? label : `${start || "Start?"} – ${end || "Ende?"}`}</div>
              </div>
            </summary>

            <div class="rowBody">
              <div class="grid2">
                <ha-input
                  label="Zeit / Stunde"
                  .value=${(r.time ?? "").toString()}
                  placeholder="z. B. 1. 08:00–08:45"
                  @input=${(e) => this.updateManualRow(idx, { time: e?.target?.value ?? "" })}
                ></ha-input>

                <div class="optRow">
                  <div>
                    <div class="optTitle">Pause</div>
                    <div class="sub">Zeile als Pause rendern (colspan).</div>
                  </div>
                  <ha-switch .checked=${isBreak} @change=${(e) => this.toggleManualBreak(idx, !!e?.target?.checked)}></ha-switch>
                </div>
              </div>

              ${isBreak
                ? d`
                    <ha-input
                      label="Pausentext"
                      .value=${label}
                      placeholder="z. B. Große Pause"
                      @input=${(e) => this.updateManualRow(idx, { label: e?.target?.value ?? "" })}
                    ></ha-input>
                  `
                : d`
                    <div class="grid2" style="margin-top:10px;">
                      <ha-input
                        label="Start (HH:MM)"
                        .value=${start}
                        @input=${(e) => this.updateManualRow(idx, { start: e?.target?.value ?? "" })}
                      ></ha-input>
                      <ha-input
                        label="Ende (HH:MM)"
                        .value=${end}
                        @input=${(e) => this.updateManualRow(idx, { end: e?.target?.value ?? "" })}
                      ></ha-input>
                    </div>

                    <div class="cellsGrid">
                      ${days.map((day, i) => {
                        const val = (lr.cells?.[i] ?? "").toString();
                        const st = (Array.isArray(lr.cell_styles) ? lr.cell_styles?.[i] : void 0) ?? {};
                        const a = typeof st?.bg_alpha === "number" && !Number.isNaN(st.bg_alpha) ? st.bg_alpha : 0.18;

                        return d`
                          <div class="cellEditor">
                            <div class="cellEditorHead">${day}</div>

                            <textarea
                              class="lessonArea" rows="2"
                              .value=${val}
                              @input=${(e) => this.updateManualCell(idx, i, e?.target?.value ?? "")}
                              placeholder="Fach&#10;Raum&#10;Lehrer + Info-Zeilen"
                            ></textarea>

                            <div class=${this._showCellStyles ? "cellStyles" : "cellStyles cellStyles--hidden"}>
                              ${this.renderColorPicker("Hintergrund", Me(st) ?? "", value => {
                                const parsed = editorColor(value);
                                this.updateManualCellStyle(idx, i, value ? { bg: value, bg_alpha: parsed.alpha } : { bg: "", bg_alpha: 0.18 });
                              }, "#2196f3", a)}
                              ${this.renderColorPicker("Text", st.color ?? "", value => this.updateManualCellStyle(idx, i, { color: value }), "#ffffff")}
                            </div>
                          </div>
                        `;
                      })}
                    </div>
                  `}

              <div class="rowFoot">
                <div class="rowActions">
                  <button type="button" class="spBtn" @click=${() => this.insertManualRowBelow(idx)}>+ Stunde darunter</button>
                  <button type="button" class="spBtn" @click=${() => this.insertManualBreakBelow(idx)}>+ Pause darunter</button>
                </div>
                <button type="button" class="spBtn spBtnDanger" @click=${() => this.removeManualRow(idx)}>Löschen</button>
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
  renderToggle(key, label, fallback = !1) {
    return d`<label class="toggleRow"><span>${label}</span><ha-switch
      .checked=${E(this._config[key], fallback)}
      @change=${(event) => this.onToggle(event, key)}></ha-switch></label>`;
  }
  renderColorPicker(label, value, onChange, fallback = "#2196f3", defaultAlpha = 1, allowNoBackground = false) {
    const color = editorColor(value, fallback, defaultAlpha);
    const pickAlpha = allowNoBackground && color.alpha === 0 ? defaultAlpha : color.alpha;
    const palette = [["#03a9f4", "Blau"], ["#009688", "Türkis"], ["#4caf50", "Grün"],
      ["#ffeb3b", "Gelb"], ["#ff9800", "Orange"], ["#f44336", "Rot"],
      ["#e91e63", "Pink"], ["#9c27b0", "Violett"], ["#ffffff", "Weiß"], ["#212121", "Dunkel"]];
    const change = (hex, alpha) => {
      const rgb = Qt(hex);
      if (rgb) onChange(`rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Math.round(alpha * 100) / 100})`);
    };
    return d`<fieldset class="colorPicker">
      <legend>${label}</legend>
      <div class="palette">
        ${palette.map(([hex, name]) => d`<button type="button" class="swatch"
          style=${`--swatch:${hex}`} title=${name} aria-label=${`${label}: ${name}`}
          aria-pressed=${color.hex.toLowerCase() === hex}
          @click=${() => change(hex, pickAlpha)}></button>`)}
        <input type="color" class="customColor" aria-label=${`${label}: eigene Farbe`}
          title="Eigene Farbe" .value=${color.hex} @input=${event => change(event.target.value, pickAlpha)} />
      </div>
      <label class="opacityControl"><span>Transparenz</span>
        <input type="range" min="0" max="100" aria-label=${`${label}: Transparenz`}
          .value=${String(Math.round((1 - color.alpha) * 100))}
          @input=${event => change(color.hex, 1 - Number(event.target.value) / 100)} />
        <output>${Math.round((1 - color.alpha) * 100)}%</output>
      </label>
      <div class="colorFooter"><span class="colorPreview" style=${`background:${value || fallback}`}></span>
        ${allowNoBackground ? d`<button type="button" class="resetColor" aria-label=${`${label}: Kein Hintergrund`}
          aria-pressed=${value === "transparent"} @click=${() => onChange("transparent")}>Kein Hintergrund</button>` : f}
        <button type="button" class="resetColor" @click=${() => onChange("")}>Zurücksetzen</button>
        <details class="colorAdvanced"><summary>Farbcode</summary>
          <input aria-label=${`${label}: Farbcode`} .value=${value ?? ""}
            @change=${event => onChange(event.target.value)} />
        </details>
      </div>
    </fieldset>`;
  }
  renderConfigColor(label, key, fallback, alpha = 1) {
    return this.renderColorPicker(label, this._config[key], value => {
      this.setValue(key, value || Xt.getStubConfig()[key]);
    }, fallback, alpha);
  }
  renderLessonStatusColors() {
    const picker = (label, key, fallback, alpha = 1, allowNoBackground = false) =>
      this.renderColorPicker(label, this._config[key] ?? "", value => {
        const next = { ...this._config };
        const normalized = normalizeLessonColors({ [key]: value })[key];
        if (normalized) next[key] = normalized;
        else delete next[key];
        this.emit(next);
      }, fallback, alpha, allowNoBackground);
    return d`<details class="subjectColors" data-lesson-status-colors>
      <summary>Ausfall & Änderungen</summary>
      <div class="hint">Gilt nur für diese Karte. Keine eigene Farbe bedeutet: Farben der Datenquelle verwenden. Bei Ausfall und Änderung in derselben Zelle hat der Ausfall beim Hintergrund Vorrang.</div>
      ${this.renderToggle("strike_cancelled_subject", "Ausgefallenes Fach durchstreichen")}
      <div class="stack">
        ${Object.values(lessonColorFields).map(field => d`
          ${picker(`${field.label}: Hintergrund`, field.background, field.bg, field.alpha, true)}
          ${picker(`${field.label}: Text`, field.color, field.fg)}`)}
      </div>
    </details>`;
  }
  updateSubjectColor(index, patch) {
    const rules = [...this._config.subject_colors];
    rules[index] = { ...rules[index], ...patch };
    this.setValue("subject_colors", normalizeSubjectColors(rules));
  }
  renderSubjectColors() {
    const rules = this._config.subject_colors ?? [];
    return d`<details class="subjectColors">
      <summary>Farben pro Fach</summary>
      <div class="hint">Wähle ein Fach oder trage sein Kürzel wie im Stundenplan ein. Die Farben gelten für alle Datenquellen und bleiben beim Wochenwechsel erhalten. Eigene Zellfarben und Highlights haben Vorrang.</div>
      <datalist id="subject-color-options">${this.getFilterSubjects().map(subject => d`<option value=${subject}></option>`)}</datalist>
      <div class="stack">
        ${rules.map((rule, index) => d`<details class="subjectColorRule" open>
          <summary>${rule.subject || "Neues Fach"}</summary>
          <label>Fach / Kürzel<input class="subjectColorName" list="subject-color-options" aria-label="Fach für Farbe" placeholder="z. B. M oder Mathe" .value=${rule.subject}
            @change=${event => this.updateSubjectColor(index, { subject: event.target.value })}></label>
          ${this.renderColorPicker("Hintergrund", rule.background, value => this.updateSubjectColor(index, { background: value }), "#03a9f4", 0.25)}
          ${this.renderColorPicker("Text", rule.color, value => this.updateSubjectColor(index, { color: value }), "#ffffff")}
          <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", rules.filter((_, i) => i !== index))}>Fachfarbe entfernen</button>
        </details>`)}
        <button type="button" class="spBtn" @click=${() => this.setValue("subject_colors", [...rules, { subject: "", background: "", color: "" }])}>+ Fachfarbe hinzufügen</button>
      </div>
    </details>`;
  }
  renderAppearanceColor(field) {
    const theme = getComputedStyle(this).getPropertyValue(field.theme).trim();
    const fallback = editorColor(theme, field.fallback).hex;
    return this.renderColorPicker(field.label, this._config[field.key] ?? "", value => {
      const config = { ...this._config };
      const normalized = normalizeAppearance({ [field.key]: value })[field.key];
      if (normalized) config[field.key] = normalized;
      else delete config[field.key];
      this.emit(config);
    }, fallback);
  }
  renderTypographyInput(field) {
    return d`<ha-input
      label=${field.label} type="number" min=${field.min} max=${field.max} step="1"
      placeholder="Standard" .value=${String(this._config[field.key] ?? "")}
      @change=${(event) => {
        const value = normalizeTypography({ [field.key]: event.target.value })[field.key];
        const config = { ...this._config };
        if (value == null) delete config[field.key];
        else config[field.key] = value;
        this.emit(config);
      }}
    ></ha-input>`;
  }
  resetTypography() {
    const config = { ...this._config, title_font_size: 20 };
    for (const { key } of typographyFields) delete config[key];
    this.emit(config);
  }
  renderFamilyJsonFields(values, defaults, update) {
    return d`<div class="grid2">
      ${[["attribute", "Attribut"], ["time_key", "Time-Key"]].map(([key, label]) => d`<label>${label}
        <input type="text" .value=${values[key] ?? ""} placeholder=${defaults[key]}
          @change=${event => update({[key]:event.target.value.trim()})}>
      </label>`)}
    </div>`;
  }
  renderFamilyJsonMember(member, common, update) {
    const custom = typeof member.attribute === "string" || typeof member.time_key === "string";
    return d`${this.isHaEntityPickerAvailable() ? d`<ha-entity-picker
      .hass=${this.hass} .value=${member.entity} .includeDomains=${["sensor"]} .label=${"Sensor (JSON)"}
      @value-changed=${event => {
        event.stopPropagation();
        const value = event.detail?.value;
        const entity = typeof value === "string" ? value : value?.entity_id ?? "";
        if (entity !== member.entity) update({entity});
      }}></ha-entity-picker>` : d`<label>Sensor (JSON)
        <input type="text" placeholder="sensor.wochenplan_json" .value=${member.entity}
          @change=${event => update({entity:event.target.value.trim()})}>
      </label>`}
      <label><input type="checkbox" .checked=${custom} @change=${event =>
        update(event.target.checked ? {attribute:"", time_key:""} : {attribute:undefined, time_key:undefined})}>
        Eigene JSON-Einstellungen</label>
      ${custom ? d`${this.renderFamilyJsonFields(member, common, update)}
        <div class="hint">Leere Felder übernehmen die gemeinsamen Einstellungen.</div>` : f}`;
  }
  renderFamilyWeekSetting() {
    const config = this._config;
    const mode = config.week_mode === "kw_parity" ? (config.week_a_is_even_kw ? "even" : "odd") : config.week_mode;
    return d`<div class="datedFields">
      <label>A/B-Kennzeichnung für alle Kinder
        <select @change=${event => {
          const value = event.target.value;
          this.emit({...this._config, week_mode:value === "off" ? "off" : "kw_parity",
            week_a_is_even_kw:value === "off" ? this._config.week_a_is_even_kw : value === "even"});
        }}>
          <option value="off" .selected=${mode === "off"}>Aus</option>
          <option value="even" .selected=${mode === "even"}>Woche A = gerade Kalenderwoche</option>
          <option value="odd" .selected=${mode === "odd"}>Woche A = ungerade Kalenderwoche</option>
          ${mode === "week_map" ? d`<option value="week_map" selected>Wochenzuordnung aus YAML</option>` : f}
        </select>
      </label>
      <div class="hint">Zeigt Woche A oder B an. Die Stundenpläne kommen weiterhin von den gewählten Sensoren.</div>
    </div>`;
  }
  renderFamilySources() {
    if (!this._open.sources) return f;
    const json = this._config.source_type === "family_json";
    const common = jsonFields(this._config.family_json);
    const members = this._config.family_members;
    const states = this.hass?.states ?? {};
    const ids = json ? [] : Object.keys(states).filter(id => id.startsWith("sensor.") && states[id]?.attributes?.view_service === 1).sort();
    const update = (index, value) => this.setValue("family_members",
      familyMembers(this._config.family_members.map((m, i) => i === index ? {...m, ...value} : m)));
    return d`${json ? d`<div class="hint">Wähle pro Kind einen JSON-Wochenplan mit denselben Stundenzeiten. Für Schulmanager Online passen die Voreinstellungen.</div>
      <div class="datedFields">
        <strong>Gemeinsame JSON-Einstellungen</strong>
        ${this.renderFamilyJsonFields(common, jsonFields(), fields =>
          this.setValue("family_json", jsonFields({...this._config.family_json, ...fields})))}
      </div>` : d`<div class="hint">Wähle für jedes Kind einen eigenen Suite-Wochensensor mit denselben Stundenzeiten. Für kleine Bildschirme empfehlen wir „Ab heute“ mit einem weiteren Schultag.</div>`}
      ${this.renderFamilyWeekSetting()}
      ${members.map((member, index) => d`<div class="datedFields familyMember">
        <div class="aliasRule"><strong>Kind ${index + 1}</strong>
          ${members.length > 2 ? d`<button type="button" class="datedRemove" aria-label=${`Kind ${index + 1} entfernen`}
            @click=${() => this.setValue("family_members", members.filter((_, i) => i !== index))}>×</button>` : f}
        </div>
        <label>Anzeigename<input type="text" placeholder=${`Kind ${index + 1}`} .value=${member.name}
          @input=${event => update(index, {name:event.target.value})}></label>
        ${json ? this.renderFamilyJsonMember(member, common, value => update(index, value)) : d`<label>Wochensensor<select @change=${event => update(index, {entity:event.target.value})}>
          <option value="" .selected=${!member.entity}>Sensor auswählen</option>
          ${member.entity && !ids.includes(member.entity) ? d`<option value=${member.entity} selected>${member.entity} (nicht verfügbar)</option>` : f}
          ${ids.map(id => d`<option value=${id} .selected=${member.entity === id}
            ?disabled=${members.some((m, i) => i !== index && m.entity === id)}>
            ${states[id].attributes.friendly_name || id} (${id})</option>`)}
        </select></label>`}
      </div>`)}
      <button type="button" class="spBtn" @click=${() => this.setValue("family_members", [...members, {name:"", entity:""}])}>+ Kind hinzufügen</button>
      <div class="hint">Im kompakten Layout lassen sich drei oder mehr parallele Einträge aufklappen. Filter, Fachnamen und Farben gelten für alle Kinder. Termine kannst du einem Kind oder allen zuordnen. Einzelne Fachabweichungen bleiben der Einzelansicht vorbehalten.</div>`;
  }
  renderSourceSettings() {
    const t = this._config;
    return this.renderSection(
      "Datenquellen",
      "sources",
      d`
            <div class="grid2">
              <ha-form
                .hass=${this.hass}
                .data=${{
        source_type: t.source_type ?? "manual"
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
                ...(((t.source_type ?? "manual") === "json")
                  ? [{ value: "json", label: "JSON-Datei (deprecated)" }]
                  : []),
                { value: "sensor", label: "Beliebiger Sensor (JSON)" }
              ]
            }
          }
        }
      ]}
                .computeLabel=${(e) => e?.name === "source_type" ? "Quelle" : e?.name}
                @value-changed=${(e) => {
        try {
          e?.stopPropagation?.();
          const i = (e?.detail?.value ?? {}).source_type ?? t.source_type ?? "manual";
          i !== (t.source_type ?? "manual") && this.setSourceType(i);
        } catch (s) {
          console.error("stundenplan-card editor: ha-form value-changed failed", s);
        }
      }}
              ></ha-form>
            </div>

            ${isFamilySource(t.source_type) ? this.renderFamilySources() : f}
            ${(t.source_type ?? "manual") === "entity" ? d`
                  <div class="hint">Stundenplan Suite: Wochensensor für Stundenplan24 oder Schulmanager auswählen.</div>

                  ${this.isHaEntityPickerAvailable() ? d`
                    ${(() => {
                      const all = Object.keys(this.hass?.states ?? {});
                      const matches = all.filter((id) => /^sensor\./.test(id) && (/_woche$/i.test(id) || this.hass?.states?.[id]?.attributes?.rows_table != null));
                      // Better loading hint: show only if we have very few states OR none of the *_woche sensors exist yet
                      return (all.length < 5 || matches.length === 0)
                        ? d`<div class="hint">Keine <code>*_woche</code>-Sensoren gefunden – Integration noch nicht geladen?</div>`
                        : d``;
                    })()}

                    <ha-entity-picker
                      .hass=${this.hass}
                      .value=${(t.source_entity_integration ?? t.source_entity ?? "")}
                      .includeDomains=${["sensor"]}
                      .entityFilter=${(entityId) => {
                        const id = (typeof entityId === "string")
                          ? entityId
                          : (entityId && typeof entityId === "object" && "entity_id" in entityId ? entityId.entity_id : "");
                        const sid = (id ?? "").toString();
                        return !sid || /_woche$/i.test(sid) || this.hass?.states?.[sid]?.attributes?.rows_table != null;
                      }}
                      .label=${"Stundenplan Suite Sensor"}
                      @value-changed=${(e) => {
                        try {
                          const v = e.detail?.value ?? e.target?.value;
                          const id = (typeof v === "string") ? v : (v && typeof v === "object" ? v.entity_id : undefined);
                          this.setSourceEntity(id);
                        } catch (s) {
                          console.error("stundenplan-card editor: setSourceEntity failed", s);
                        }
                      }}
                    ></ha-entity-picker>
                  ` : d``}

                  ${!this.isHaEntityPickerAvailable() ? d`<ha-input
                    label="Stundenplan Suite Entity-ID"
                    .value=${(t.source_entity_integration ?? t.source_entity ?? "")}
                    @input=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)} @change=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)} @value-changed=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)}
placeholder="sensor.05b_woche"
                  ></ha-input>` : f}
                ` : d``}

            ${(t.source_type ?? "manual") === "sensor" ? d`
                  <div class="hint">Beliebiger Sensor (JSON): beliebiger <code>sensor.*</code> (z.B. REST-Sensor). Attribut/Time-Key nach Datenformat.</div>

                  ${this.isHaEntityPickerAvailable() ? d`
                    <ha-entity-picker
                      .hass=${this.hass}
                      .value=${(t.source_entity ?? "")}
                      .includeDomains=${["sensor"]}
                      .entityFilter=${(entityId) => {
                        // allow all sensors
                        const id = (typeof entityId === "string")
                          ? entityId
                          : (entityId && typeof entityId === "object" && "entity_id" in entityId ? entityId.entity_id : "");
                        const sid = (id ?? "").toString();
                        return !sid || /^sensor\./.test(sid);
                      }}
                      .label=${"Sensor (JSON)"}
                      @value-changed=${(e) => {
                        try {
                          const v = e.detail?.value ?? e.target?.value;
                          const id = (typeof v === "string") ? v : (v && typeof v === "object" ? v.entity_id : undefined);
                          this.setSourceEntity(id);
                        } catch (s) {
                          console.error("stundenplan-card editor: setSourceEntity failed", s);
                        }
                      }}
                    ></ha-entity-picker>
                  ` : d``}

                  ${!this.isHaEntityPickerAvailable() ? d`<ha-input
                    label="Sensor Entity-ID (manuell)"
                    .value=${(t.source_entity ?? "")}
                    @input=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)} @change=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)} @value-changed=${(e) => this.setSourceEntity(e?.detail?.value ?? e?.target?.value ?? e?.currentTarget?.value)}
placeholder="sensor.stundenplan"
                  ></ha-input>` : f}

                  <div class="grid2">
                    <ha-input label="Attribut" .value=${t.source_attribute ?? ""} @input=${(e) => this.onText(e, "source_attribute")} @change=${(e) => this.onText(e, "source_attribute")} @value-changed=${(e) => this.onText(e, "source_attribute")} placeholder="plan"></ha-input>
                    <ha-input label="Time-Key" .value=${t.source_time_key ?? ""} @input=${(e) => this.onText(e, "source_time_key")} @change=${(e) => this.onText(e, "source_time_key")} @value-changed=${(e) => this.onText(e, "source_time_key")} placeholder="Stunde"></ha-input>
                  </div>
                  <div class="hint">Sensor (JSON): REST-Sensor + JSON-Attribut (z.B. <code>plan</code>) und Zeit-Key (z.B. <code>Stunde</code>).</div>

                  <div class="hint" style="margin-top:10px;">
                    Wechselwochen (A/B) gehört zu „Single-Source (Legacy / einfach)“.
                  </div>

                  <div class="grid2">
                    <ha-form
                      .hass=${this.hass}
                      .data=${{
                        week_mode: t.week_mode ?? "off",
                        week_a_is_even_kw: E(t.week_a_is_even_kw, !0)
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
                      .computeLabel=${(e) => e?.name === "week_mode" ? "Wechselwochen (A/B)" : e?.name === "week_a_is_even_kw" ? "Woche A" : e?.name}
                      @value-changed=${(e) => {
                        try {
                          e?.stopPropagation?.();
                          const s = e?.detail?.value ?? {}, i = s.week_mode ?? t.week_mode ?? "off";
                          i !== (t.week_mode ?? "off") && this.setValue("week_mode", i);
                          const n = s.week_a_is_even_kw;
                          typeof n == "boolean" && n !== E(t.week_a_is_even_kw, !0) && this.setValue("week_a_is_even_kw", n);
                        } catch (s) {
                          console.error("stundenplan-card editor: week settings change failed", s);
                        }
                      }}
                    ></ha-form>
                  </div>
` : d``}

          `
    );
  }
  renderRollingSettings() {
    const t = this._config;
    return this.renderSection("Ansicht & Rolling", "rolling", d`
      <ha-form
        .hass=${this.hass}
        .data=${{ view_mode: t.view_mode ?? "week" }}
        .schema=${[{ name: "view_mode", selector: { select: { mode: "dropdown", options: [
          { value: "week", label: "Ganze Woche" },
          { value: "rolling", label: "Ab heute (rolling)" }
        ] } } }]}
        .computeLabel=${() => "Ansichtsmodus"}
        @value-changed=${event => {
          event.stopPropagation();
          this.setValue("view_mode", event.detail?.value?.view_mode ?? "week");
        }}
      ></ha-form>
      ${(t.view_mode ?? "week") === "rolling" ? d`
      <div class="grid2">
        <div class="gridFull">${this.renderToggle("rolling_week_only", "Auf Kalenderwoche begrenzen")}</div>
        ${t.rolling_week_only ? d`<div class="hint gridFull">Endet am Sonntag der Startwoche. Am Wochenende beginnt die Ansicht beim nächsten Schultag; auch „Nach der letzten Stunde“ bleibt wirksam.</div>` : f}
        <ha-input
          label="Zusätzliche Tage im Voraus"
          type="number"
          .value=${String(t.days_ahead ?? 0)}
          @input=${(e) => {
            const n = Number(e.target.value);
            this.setValue("days_ahead", Number.isFinite(n) ? Math.max(0, Math.min(6, Math.floor(n))) : 0);
          }}
          hint="0 = nur Starttag, 1 = Starttag + nächster Schultag"
        ></ha-input>
        <ha-form
          .hass=${this.hass}
          .data=${{ rolling_switch_mode: (t.rolling_switch_mode ?? "midnight") }}
          .schema=${[{
            name: "rolling_switch_mode",
            selector: { select: { mode: "dropdown", options: [
              { value: "midnight", label: "Ab 00:00 Uhr" },
              { value: "after_last_lesson", label: "Nach der letzten Stunde" },
              { value: "fixed_time", label: "Feste Umschaltzeit" }
            ] } }
          }]}
          .computeLabel=${(e) => e?.name === "rolling_switch_mode" ? "Auf nächsten Tag springen" : e?.name}
          @value-changed=${(e) => {
            try {
              e?.stopPropagation?.();
              const v = (e?.detail?.value ?? {}).rolling_switch_mode ?? "midnight";
              this.setValue("rolling_switch_mode", v);
            } catch (s) {
              console.error("stundenplan-card editor: rolling_switch_mode change failed", s);
            }
          }}
        ></ha-form>
        ${(t.rolling_switch_mode ?? "midnight") === "fixed_time" ? d`
          <ha-input class="gridFull"
            label="Umschaltzeit (HH:MM)"
            .value=${t.rolling_switch_time ?? ""}
            @input=${(e) => this.onText(e, "rolling_switch_time")}
            hint="Beispiel: 15:00"
          ></ha-input>
        ` : d`<div class="infoBox slim gridFull">${(t.rolling_switch_mode ?? "midnight") === "after_last_lesson"
          ? "Der Sprung auf den nächsten Schultag folgt nach der letzten Endzeit aus deinem Plan."
          : "Der Sprung auf den nächsten Schultag folgt direkt ab Mitternacht."}</div>`}
      </div>
      <div class="hint">Ab dem Starttag werden die nächsten passenden Schultage angezeigt. Beim Blättern in andere Wochen beginnt die Ansicht am Montag.</div>
      ` : f}
      ${(t.view_mode ?? "week") === "week" ? d`
        <ha-form .hass=${this.hass}
          .data=${{ weekend_switch: t.weekend_switch ?? "off" }}
          .schema=${[{ name: "weekend_switch", selector: { select: { mode: "dropdown", options: [
            { value: "off", label: "Erst am Montag" },
            { value: "saturday", label: "Ab Samstag" },
            { value: "sunday", label: "Ab Sonntag" }
          ] } } }]}
          .computeLabel=${() => "Automatisch zur nächsten Woche"}
          @value-changed=${event => { event.stopPropagation(); this.setValue("weekend_switch", event.detail?.value?.weekend_switch ?? "off"); }}
        ></ha-form>
        <div class="hint">Gilt in der Grundansicht (Wochenwahl 0). Manuelles Blättern hat Vorrang. Für datumsgenaue Suite-Daten wird Suite ab v0.4.0b3 benötigt. Fehlende Unterrichtsdaten bleiben leer.</div>
      ` : f}
    `);
  }
  render() {
    if (!this._config) return d``;
    const t = this._config;
    return d`
      <div class="wrap">
        <div class="editorBrand"><img src=${cardBrandIcon} alt="" width="32" height="32"><span>Stundenplan Card</span></div>
        ${this.renderSection(
      "Allgemein",
      "general",
      d`
<div class="generalDivider first">Grunddaten</div>
            <div class="grid2">
              <ha-input label="Titel der Karte" .value=${t.title ?? ""} @input=${(e) => this.onText(e, "title")}></ha-input>

              <ha-input
                label="Schultage (CSV)"
                .value=${Ne(t.days ?? [])}
                @input=${(e) => this.setValue("days", Pe(e.target.value))}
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
                .data=${{ display_mode: (t.display_mode ?? "default") }}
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
                .computeLabel=${(e) => e?.name === "display_mode" ? "Ansichtsdichte" : e?.name}
                @value-changed=${(e) => {
                  try {
                    e?.stopPropagation?.();
                    const v = (e?.detail?.value ?? {}).display_mode ?? "default";
                    this.setValue("display_mode", v);
                  } catch (s) {
                    console.error("stundenplan-card editor: display_mode change failed", s);
                  }
                }}
              ></ha-form>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Leere Endstunden ausblenden</div>
                  <div class="sub">Nur bis zur letzten belegten Stunde anzeigen.</div>
                </div>
                <ha-switch .checked=${E(t.trim_empty_rows, !1)} @change=${(e) => this.onToggle(e, "trim_empty_rows")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleiche Folgestunden verbinden</div>
                  <div class="sub">Identische Fächer ohne Pausenzeile zusammenfassen.</div>
                </div>
                <ha-switch .checked=${E(t.merge_double_lessons, !1)} @change=${(e) => this.onToggle(e, "merge_double_lessons")}></ha-switch>
              </div>

              <div class="optRow gridFull">
                <div>
                  <div class="optTitle">Gleichmäßige Spaltenbreiten</div>
                  <div class="sub">Für mehrere gleich breite Karten untereinander.</div>
                </div>
                <ha-switch .checked=${E(t.equal_column_widths, !1)} @change=${(e) => this.onToggle(e, "equal_column_widths")}></ha-switch>
              </div>

            </div>

            <div class="generalDivider">Beim Antippen</div>
            <div class="stack">
              <ha-form
                .hass=${this.hass}
                .data=${{ tap_action_action: ((t.tap_action?.action ?? "none") + "").toString() }}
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
                .computeLabel=${(e) => e?.name === "tap_action_action" ? "Tap-Aktion" : e?.name}
                @value-changed=${(e) => {
                  try {
                    e?.stopPropagation?.();
                    const v = (e?.detail?.value ?? {}).tap_action_action ?? "none";
                    this.setValue("tap_action", { ...(t.tap_action ?? {}), action: v });
                  } catch (s) {
                    console.error("stundenplan-card editor: tap_action change failed", s);
                  }
                }}
              ></ha-form>

              ${((t.tap_action?.action ?? "none") + "").toString() === "toggle_view" ? d`
                <div class="hint">Ein Tipp auf die Karte wechselt zwischen „Ganze Woche“ und „Ab heute (rolling)“.</div>
              ` : ((t.tap_action?.action ?? "none") + "").toString() === "popup_week" ? d`
                <div class="hint">Ein Tipp auf die Karte öffnet ein Popup mit der aktuellen ganzen Woche. Ein weiterer Tipp auf das Popup schließt es wieder.</div>
              ` : d`<div class="hint">Für Wallpanels sind meist „Ansicht umschalten“ oder „Wochen-Popup“ die sinnvollsten Varianten.</div>`}
            </div>
          `
    )}

        ${this.renderSourceSettings()}
        ${this.renderRollingSettings()}
        ${(t.source_type ?? "manual") === "manual" ? this.renderSection("Manueller Stundenplan", "manual", this.renderManualRows()) : f}
        ${this.renderFilterSettings()}
        ${isFamilySource(t.source_type) ? this.renderSection("Fachnamen", "replacements", this._open.replacements ? this.renderSubjectAliases() : f) : this.renderDatedSettings("replace")}
        ${this.renderDatedSettings()}
        ${this.renderHolidaySettings()}

        ${this.renderSection("Schrift & Abstände", "typography", d`
          <div class="hint">Alle Größen in Pixeln. Leere Felder verwenden die bisherigen Vorgaben der normalen oder kompakten Ansicht.</div>
          ${t.show_title !== !1 ? d`
            <div class="generalDivider first">Kartentitel</div>
            <div class="grid2">
              <ha-input label="Titelgröße normal (px)" type="number" min="10" max="40" step="1"
                placeholder="Standard: 20" .value=${String(t.title_font_size ?? 20)}
                @change=${(event) => {
                  const raw = event.target.value;
                  const size = raw === "" ? 20 : Number(raw);
                  this.setValue("title_font_size", Number.isFinite(size) ? Math.max(10, Math.min(40, size)) : 20);
                }}></ha-input>
              ${this.renderTypographyInput(typographyFields.find(({ key }) => key === "font_size_title_compact"))}
              <ha-input class="gridFull" label="Titel-Schriftfamilie (optional)"
                .value=${t.title_font_family ?? ""}
                @input=${(event) => this.onText(event, "title_font_family")}></ha-input>
            </div>
          ` : f}
          <div class=${t.show_title !== !1 ? "generalDivider" : "generalDivider first"}>Kopfzeile & Tabelle</div>
          <div class="grid2">
            ${["header_table_gap", "font_size_header"].map(key => this.renderTypographyInput(typographyFields.find(field => field.key === key)))}
            <div class="hint gridFull">Der Abstand gilt unterhalb von Titel und Navigation: leer = bisheriger Abstand, 0 = kein zusätzlicher Abstand.</div>
          </div>
          <div class="generalDivider">Stunden & Inhalte</div>
          <div class="grid2">
            ${["font_size_time", "font_size_subject", "font_size_details", "row_height"].map(key => this.renderTypographyInput(typographyFields.find(field => field.key === key)))}
            <div class="hint gridFull">Die Mindesthöhe gilt pro Stundenzeile. Mehrzeilige Inhalte dürfen die Zeile vergrößern; Pausenzeilen bleiben kompakt.</div>
          </div>
          <button type="button" class="spBtn" @click=${() => this.resetTypography()}>Größen zurücksetzen</button>
        `)}

        ${this.renderSection(
      "Highlights",
      "highlights",
      d`
            <div class="toggleGroup">
              ${this.renderToggle("highlight_today", "Heute-Spalte hervorheben", !0)}
              ${this.renderToggle("highlight_current", "Aktuelle Stunde hervorheben", !0)}
              ${this.renderToggle("highlight_breaks", "Pause hervorheben")}
              ${this.renderToggle("free_only_column_highlight", "Freistunden nicht hervorheben", !0)}
              ${this.renderToggle("highlight_current_text", "Aktuelles Fach farbig anzeigen")}
              ${t.show_time_column !== !1 ? this.renderToggle("highlight_current_time_text", "Aktuelle Zeit farbig anzeigen") : f}
            </div>
          `
    )}

        ${this.renderSection(
      "Farben",
      "colors",
      d`
            ${this.renderSubjectColors()}
            ${this.renderLessonStatusColors()}
            <div class="stack">
              ${this.renderConfigColor("Heute-Spalte", "highlight_today_color", "#0096ff", 0.12)}
              ${this.renderConfigColor("Aktuelle Stunde / Pause", "highlight_current_color", "#4caf50", 0.18)}
              ${t.highlight_current_text ? this.renderConfigColor("Aktuelles Fach: Text", "highlight_current_text_color", "#ff1744") : f}
              ${t.highlight_current_time_text && t.show_time_column !== !1 ? this.renderConfigColor("Aktuelle Zeit: Text", "highlight_current_time_text_color", "#ff9100") : f}
            </div>
          `
    )}
        ${this.renderSection(
      "Hintergründe & Linien",
      "appearance",
      d`
        <div class="hint">Optional für transparente Dashboards. Zurücksetzen verwendet wieder Theme oder CSS-Vorgaben. Eigene Fachfarben und Highlights bleiben erhalten.</div>
        <div class="stack">
          ${appearanceFields.map(field => this.renderAppearanceColor(field))}
        </div>
      `
    )}
      </div>
    `;
  }
};
ut.properties = {
  hass: {},
  _config: { state: !0 }
}, ut.styles = It`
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
let ht = ut;
$([
  M()
], ht.prototype, "_open", 2);
customElements.get("stundenplan-card") || customElements.define("stundenplan-card", Xt);
customElements.get("stundenplan-card-editor") || customElements.define("stundenplan-card-editor", ht);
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
  Xt as StundenplanCard,
  ht as StundenplanCardEditor
};


