import {
  A as e,
  B as t,
  C as n,
  D as r,
  Dt as i,
  H as a,
  I as o,
  It as s,
  J as c,
  L as l,
  M as u,
  Mt as d,
  Nt as f,
  O as p,
  Pt as m,
  U as h,
  V as g,
  X as _,
  Y as v,
  a as y,
  d as x,
  f as C,
  h as w,
  i as T,
  it as E,
  j as ee,
  jt as D,
  k as te,
  m as k,
  n as A,
  o as M,
  ot as N,
  p as P,
  r as F,
  st as L,
  t as R,
  v as V,
  w as H,
  x as U,
  xt as ne,
  y as re,
  z as ie,
} from "./chunk-CddtFuE1.js";
import { a as ae, r as oe } from "./chunk-suQ7mXgq.js";
import { n as se, r as ce, t as le } from "./chunk-K97mf13m.js";
var ue = (e) => e.is_ad === !0 || e.card_type === `ad` || e.goto === `ad` || !!e.ad_info,
  de = (e) => ({
    bvid: e.bvid,
    cid: Number(e.cid) || 0,
    title: e.title,
    cover: String(e.pic || ``).replace(/^http:/, `https:`),
    duration: Number(e.duration) || 0,
    author: e.owner?.name ?? ``,
    mid: e.owner?.mid ?? 0,
    face: e.owner?.face ?? ``,
    views: e.stat?.view ?? 0,
    danmaku: e.stat?.danmaku ?? 0,
    pubdate: e.pubdate ?? 0,
    reason: e.rcmd_reason?.content || void 0,
    aid: Number(e.id ?? e.aid) || void 0,
    trackId: e.track_id || void 0,
    goto: e.goto || void 0,
    ad: ue(e) || void 0,
  });
async function fe(e, t, n = !1) {
  if (!e.aid) throw Error(`这条视频不支持`);
  await s(n ? `/x/web-interface/feedback/dislike/cancel` : `/x/web-interface/feedback/dislike`, {
    app_id: 100,
    platform: 5,
    from_spmid: ``,
    spmid: `333.1007.0.0`,
    goto: e.goto || `av`,
    id: e.aid,
    mid: e.mid,
    track_id: e.trackId || ``,
    feedback_page: 1,
    reason_id: t,
  });
}
async function pe(e) {
  return (
    (
      await m(`/x/web-interface/wbi/index/top/feed/rcmd`, {
        web_location: 1430650,
        feed_version: `V8`,
        homepage_ver: 1,
        fresh_type: 4,
        y_num: 4,
        last_y_num: 5,
        ps: 12,
        fresh_idx: e,
        fresh_idx_1h: e,
        brush: e,
      })
    ).item || []
  )
    .filter((e) => e.goto === `av` && e.bvid)
    .map(de);
}
async function me(e) {
  let t = await f(`/x/web-interface/popular`, { ps: 20, pn: e });
  return { list: (t.list || []).map(de), done: t.no_more };
}
var W = `biliglade:taste`,
  G = `biliglade:taste-neg`,
  he = 216e5,
  ge = null,
  K = null,
  q = null,
  _e = null,
  ve = /\/video\/(BV[0-9A-Za-z]{10})/;
async function ye() {
  let e = {},
    t = [],
    n = Date.now() / 1e3,
    r = null;
  for (let a = 0; a < 4; a++) {
    let a = await i(`archive`, r).catch(() => null);
    if (!a) break;
    for (let r of a.list) {
      let i = ve.exec(r.url)?.[1];
      if ((i && t.push(i), !r.mid)) continue;
      let a = Math.max(0, (n - r.viewAt) / 86400),
        o = Math.exp(-a / 30),
        s = r.progress < 0 ? 1 : r.duration ? Math.min(1, r.progress / r.duration) : 0,
        c = r.progress >= 0 && r.progress < 10 && r.duration > 60;
      e[r.mid] = (e[r.mid] || 0) + o * (c ? -0.3 : 0.3 + s);
    }
    if (((r = a.cursor), !r)) break;
  }
  let a = { at: Date.now(), ups: e, seen: t.slice(0, 400) };
  return (chrome.storage.local.set({ [W]: a }).catch(() => {}), a);
}
function be() {
  return (
    (ge ??= chrome.storage.local
      .get([W, G])
      .then((e) => {
        K = e[G] ?? {};
        let t = e[W];
        return t && Date.now() - t.at < he ? t : ye();
      })
      .catch(() => ({ at: 0, ups: {}, seen: [] }))),
    ge
  );
}
var xe = (e) => {
    let t = /([\d.]+)\s*(万|亿)?/.exec(e || ``);
    return t ? Math.round(parseFloat(t[1]) * (t[2] === `亿` ? 1e8 : t[2] === `万` ? 1e4 : 1)) : 0;
  },
  Se = (e) => (e || ``).split(`:`).reduce((e, t) => e * 60 + (Number(t) || 0), 0);
function Ce() {
  return (
    (_e ??= ne(`video`, ``)
      .then((e) => {
        let t = Date.now() / 1e3 - 172800;
        q = e.list
          .filter((e) => e.video?.bvid && e.ts >= t)
          .map((e) => ({
            bvid: e.video.bvid,
            cid: 0,
            title: e.video.title,
            cover: e.video.cover,
            duration: Se(e.video.dur),
            author: e.author,
            mid: e.mid,
            face: e.face,
            views: xe(e.video.play),
            danmaku: 0,
            pubdate: e.ts,
            reason: `关注 · 新稿`,
          }));
      })
      .catch(() => {
        q = [];
      })),
    _e
  );
}
function we(e, t = 1) {
  e &&
    be().then(() => {
      ((K ??= {}),
        (K[e] = Math.min(5, (K[e] || 0) + t)),
        chrome.storage.local.set({ [G]: K }).catch(() => {}));
    });
}
function Te() {
  ((_e = null), (q = null));
}
async function Ee(e, t, n) {
  let [r] = await Promise.all([be(), Ce()]),
    i = new Set(r.seen),
    a = e.length || 1,
    o = [];
  e.forEach((e, t) => {
    i.has(e.bvid) || o.push({ v: e, s: 1 - (t / a) * 0.5 });
  });
  let s = (q ?? []).filter((e) => !n.has(e.bvid) && !i.has(e.bvid)).slice(0, 3);
  q &&= q.filter((e) => !s.includes(e));
  for (let e of s) o.push({ v: e, s: 1.1 });
  for (let e of o) {
    let t = r.ups[e.v.mid] || 0;
    ((e.s += 0.6 * Math.tanh(t / 2) - 0.8 * (K?.[e.v.mid] || 0)),
      t > 1.5 && !e.v.reason && (e.v = { ...e.v, reason: `常看的 UP` }));
  }
  let c = [],
    l = t.slice(-3),
    u = {};
  for (; o.length; ) {
    let e = 0,
      t = -1 / 0;
    for (let n = 0; n < o.length; n++) {
      let r = o[n].v.mid,
        i = o[n].s;
      (r && l.includes(r) && (i -= 0.5), (i *= 0.6 ** (u[r] || 0)), i > t && ((t = i), (e = n)));
    }
    let [n] = o.splice(e, 1);
    (c.push(n.v), (u[n.v.mid] = (u[n.v.mid] || 0) + 1), l.push(n.v.mid), l.length > 3 && l.shift());
  }
  return c;
}
var De = (e) => e.replace(/<[^>]+>/g, ``);
function Oe(n, i) {
  let o = c(`input`, {
      class: `hs-input`,
      type: `search`,
      autocomplete: `off`,
      spellcheck: `false`,
      "aria-label": `搜索视频、UP 主`,
      role: `combobox`,
      "aria-expanded": `false`,
      "aria-controls": `hs-list`,
      "aria-autocomplete": `list`,
    }),
    s = c(`div`, { class: `hs-ph`, "aria-hidden": `true` }, `搜索视频、UP 主`),
    l = c(`canvas`, { class: `hs-vanish`, "aria-hidden": `true` }),
    d = c(`button`, { class: `hs-clear`, type: `button`, title: `清空`, "aria-label": `清空` }, _(a.close)),
    f = c(`div`, { class: `hs-list`, id: `hs-list`, role: `listbox`, "aria-label": `搜索建议` }),
    m = c(
      `form`,
      { class: `hero-search`, role: `search`, "data-open": `false` },
      c(
        `div`,
        { class: `hs-row` },
        c(`div`, { class: `hs-field` }, o, s, l),
        d,
        c(`button`, { class: `hs-btn`, type: `submit`, "aria-label": `搜索` }, _(a.search)),
      ),
      c(`div`, { class: `hs-drop` }, c(`div`, { class: `hs-drop-in` }, f)),
    ),
    h = c(`div`, { class: `hs-slot` }, m),
    y = c(`div`, { class: `hs-scrim`, "aria-hidden": `true` }),
    b = [];
  p()
    .then((e) => {
      ((b = e.slice(0, 10)), P() && !o.value.trim() && R());
    })
    .catch(() => {});
  let k = [],
    A = -1,
    j = [],
    M = null,
    N = 0,
    P = () => m.dataset.open === `true`,
    F = (e, source) => {
      ((e = e.trim()), e ? (te(e, source), window.open(ee(e), `_blank`, `noopener`)) : o.focus());
    },
    I = (e, term, t, ...n) => {
      let r = c(`div`, { class: `hs-opt ${e}`, role: `option`, "aria-selected": `false` }, ...n);
      return (
        (r.dataset.term = term),
        r.addEventListener(`pointerdown`, (e) => e.preventDefault()),
        r.addEventListener(`click`, () => {
          if (o.value.trim()) o.value = term;
          t();
          B();
        }),
        r.addEventListener(`pointermove`, () => L(k.indexOf(r))),
        r
      );
    };
  function L(e) {
    ((A = e),
      k.forEach((t, n) => t.setAttribute(`aria-selected`, String(n === e))),
      e >= 0
        ? (k[e].scrollIntoView({ block: `nearest` }), o.setAttribute(`aria-activedescendant`, `hs-o${e}`))
        : o.removeAttribute(`aria-activedescendant`));
  }
  function R() {
    let t = o.value.trim();
    f.replaceChildren();
    let n = 0,
      i = (e) => (e.style.setProperty(`--i`, String(n)), (e.id = `hs-o${n}`), n++, e);
    if (t) {
      let e = c(`div`, { class: `hs-rows` });
      e.append(
        i(I(`hs-row-i hs-go`, t, () => U(), _(a.search), c(`span`, { class: `hs-t` }, t), c(`kbd`, {}, `↵`))),
      );
      for (let n of j) {
        if (n.term === t) continue;
        let r = c(`span`, { class: `hs-t` });
        (v(r, n.html),
          (r.textContent ||= De(n.term)),
          e.append(i(I(`hs-row-i`, n.term, () => F(n.term), _(a.search), r, _(a.arrow)))));
      }
      f.append(e);
    } else {
      let t = e().slice(0, 8);
      if (t.length) {
        let e = c(`div`, { class: `hs-chips` });
        for (let n of t) {
          let t = I(`hs-chip`, n, () => F(n), c(`span`, {}, n)),
            o = c(`button`, { class: `hs-chip-x`, type: `button`, "aria-label": `删除 ${n}` }, _(a.close));
          (o.addEventListener(`pointerdown`, (e) => e.preventDefault()),
            o.addEventListener(`click`, (e) => {
              (e.stopPropagation(), r(n), R());
            }),
            t.append(o),
            e.append(i(t)));
        }
        let n = c(`button`, { class: `hs-wipe`, type: `button` }, `清空`);
        (n.addEventListener(`pointerdown`, (e) => e.preventDefault()),
          n.addEventListener(`click`, () => {
            (r(), R());
          }),
          f.append(
            c(
              `div`,
              { class: `hs-sec` },
              c(
                `div`,
                { class: `hs-head` },
                c(`span`, {}, `最近记录`),
                c(`span`, { class: `en` }, `Recent`),
                n,
              ),
              e,
            ),
          ));
      }
      if (b.length) {
        let e = c(`div`, { class: `hs-hot` });
        (b.forEach((t, n) =>
          e.append(
            i(
              I(
                `hs-hot-i`,
                t.keyword,
                () => F(t.keyword, `hot`),
                c(`span`, { class: `hs-no${n < 3 ? ` lead` : ``}` }, String(n + 1).padStart(2, `0`)),
                c(`span`, { class: `hs-t` }, t.name),
              ),
            ),
          ),
        ),
          f.append(
            c(
              `div`,
              { class: `hs-sec` },
              c(
                `div`,
                { class: `hs-head` },
                c(`span`, {}, `bilibili 热搜`),
                c(`span`, { class: `en` }, `Trending`),
              ),
              e,
            ),
          ));
      }
    }
    ((k = [...f.querySelectorAll(`.hs-opt`)]),
      (A = -1),
      t && L(0),
      m.classList.toggle(`has-list`, k.length > 0));
  }
  function z() {
    P() ||
      (R(), (m.dataset.open = `true`), o.setAttribute(`aria-expanded`, `true`), n().classList.add(`hs-open`));
  }
  function B() {
    P() &&
      ((m.dataset.open = `false`),
      o.setAttribute(`aria-expanded`, `false`),
      n().classList.remove(`hs-open`),
      M?.abort());
  }
  let H = () => {
    m.classList.toggle(`has-value`, !!o.value);
  };
  (o.addEventListener(`focus`, z),
    o.addEventListener(`blur`, () =>
      setTimeout(() => {
        m.contains(document.activeElement) || B();
      }, 0),
    ),
    o.addEventListener(`input`, () => {
      (H(), P() || z());
      let e = o.value.trim();
      (clearTimeout(N),
        M?.abort(),
        (j = []),
        e
          ? (R(),
            (N = window.setTimeout(async () => {
              M = new AbortController();
              try {
                const results = await u(e, M.signal);
                if (o.value.trim() === e) {
                  j = results;
                  R();
                }
              } catch {}
            }, 120)))
          : R());
    }),
    o.addEventListener(`keydown`, (e) => {
      if ((e.stopPropagation(), !e.isComposing)) {
        if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
          if ((P() || z(), !k.length)) return;
          e.preventDefault();
          let t = e.key === `ArrowDown` ? 1 : -1;
          L(A < 0 ? (t > 0 ? 0 : k.length - 1) : (A + t + k.length) % k.length);
          if (o.value.trim()) o.value = k[A].dataset.term;
        } else if (e.key === `Enter`) {
          if ((e.preventDefault(), P() && A >= 0 && k[A])) {
            k[A].click();
            return;
          }
          U();
        } else
          e.key === `Escape` &&
            (e.preventDefault(), o.value && P() ? ((o.value = ``), H(), R()) : (B(), o.blur()));
      }
    }),
    d.addEventListener(`pointerdown`, (e) => e.preventDefault()),
    d.addEventListener(`click`, () => {
      ((o.value = ``), H(), (j = []), R(), o.focus());
    }),
    y.addEventListener(`click`, () => {
      (B(), o.blur());
    }),
    m.addEventListener(`submit`, (e) => {
      (e.preventDefault(), U());
    }));
  function U() {
    let e = o.value.trim();
    e ? (F(e), ne()) : o.focus();
  }
  function ne() {
    let e = o.value;
    if (g() || !e) {
      ((o.value = ``), H(), B());
      return;
    }
    let t = l.parentElement,
      n = t.clientWidth,
      r = t.clientHeight;
    ((l.width = n * 2), (l.height = r * 2));
    let i = l.getContext(`2d`);
    if (!i) {
      ((o.value = ``), H(), B());
      return;
    }
    let a = getComputedStyle(o);
    (i.scale(2, 2),
      (i.font = `${a.fontWeight} ${a.fontSize} ${a.fontFamily}`),
      (i.fillStyle = a.color),
      (i.textBaseline = `middle`),
      i.fillText(e, 0, r / 2));
    let s = i.getImageData(0, 0, n * 2, r * 2).data,
      c = [];
    for (let e = 0; e < r * 2; e += 2)
      for (let t = 0; t < n * 2; t += 2) {
        let r = (e * n * 2 + t) * 4;
        s[r + 3] > 90 &&
          c.push({ x: t / 2, y: e / 2, r: 1, c: `rgba(${s[r]},${s[r + 1]},${s[r + 2]},`, vx: 0, vy: 0 });
      }
    let u = c.reduce((e, t) => Math.max(e, t.x), 0);
    (i.setTransform(2, 0, 0, 2, 0, 0), m.classList.add(`vanishing`), (o.value = ``), H());
    let d = performance.now(),
      f = (e) => {
        let t = (e - d) / 700;
        i.clearRect(0, 0, n, r);
        for (let e of c) {
          let n = (1 - e.x / (u || 1)) * 0.45,
            r = Math.max(0, (t - n) / (1 - n));
          if (r <= 0) {
            ((i.fillStyle = `${e.c}1)`), i.fillRect(e.x, e.y, 1, 1));
            continue;
          }
          e.vx || ((e.vx = 0.6 + Math.random() * 1.6), (e.vy = (Math.random() - 0.5) * 1.4));
          let a = 1 - r;
          if (a <= 0) continue;
          i.fillStyle = `${e.c}${a.toFixed(2)})`;
          let o = e.r * (1 - r * 0.6);
          i.fillRect(e.x + e.vx * r * 28, e.y + e.vy * r * 18, o, o);
        }
        t < 1.02 ? requestAnimationFrame(f) : (i.clearRect(0, 0, n, r), m.classList.remove(`vanishing`));
      };
    (requestAnimationFrame(f), B());
  }
  return { el: h, scrim: y, focus: () => o.focus() };
}
var mt = class {
  settings;
  host;
  root;
  app;
  grid;
  status;
  sentinel;
  sunMoon;
  head;
  fadeTimer = 0;
  bg = new ie();
  panel;
  foot;
  tab = `rcmd`;
  round = 1;
  appIdx = 0;
  appHinted = !1;
  page = 1;
  loading = !1;
  done = !1;
  items = [];
  seen = /* @__PURE__ */ new Set();
  filter;
  gen = 0;
  media = matchMedia(`(prefers-color-scheme: dark)`);
  constructor(e) {
    ((this.settings = e),
      (this.filter = new l(e)),
      (this.host = c(`div`, { id: `biliglade-root` })),
      (this.root = this.host.attachShadow({ mode: `open` })),
      this.root.append(c(`style`, {}, R)),
      this.render(),
      this.applyTheme(),
      this.media.addEventListener(`change`, () => this.applyTheme()));
  }
  update(e) {
    let t = this.settings;
    ((this.settings = e),
      this.filter.update(e) && this.repaint(),
      (t.appFeed !== e.appFeed || t.rerank !== e.rerank) && this.tab === `rcmd` && this.reload(),
      (this.app.dataset.cols = String(e.cols || `auto`)),
      t.homeHide.join() !== e.homeHide.join() && (this.syncHide(), this.repaint()));
    let n = E(e.homeOrder);
    (n.join(`|`) !== this.orderKey && this.applyOrder(n),
      (t.reduceMotion !== e.reduceMotion ||
        t.theme !== e.theme ||
        t.palette !== e.palette ||
        JSON.stringify(t.bg) !== JSON.stringify(e.bg)) &&
        this.applyTheme(),
      this.head.setMsgRemind(e.msgRemind),
      this.panel.sync(e));
  }
  resolvedTheme() {
    let e = this.settings.theme;
    return e === `auto` ? (this.media.matches ? `dark` : `light`) : e;
  }
  applyTheme() {
    let e = this.resolvedTheme();
    ((this.app.dataset.theme = e),
      (this.app.dataset.palette = this.settings.palette),
      (this.app.dataset.bg = this.settings.bg.mode),
      (this.app.dataset.cols = String(this.settings.cols || `auto`)),
      this.app.classList.toggle(`biliglade-reduce`, this.settings.reduceMotion),
      this.sunMoon.set(e, !g()),
      this.bg.apply(this.settings.bg, e, this.settings.palette).then(() => this.panel?.sync(this.settings)));
  }
  cardOpts() {
    return {
      onBlock: (e) => this.blockUp(e),
      onDislike: (e, t) => this.nope(e, t),
      hide: new Set(this.settings.homeHide),
    };
  }
  async nope(e, t) {
    let n = this.items.indexOf(e);
    (n >= 0 && this.items.splice(n, 1),
      t.classList.add(`gone`),
      window.setTimeout(() => {
        (t.remove(), this.fillIfShort());
      }, 220));
    try {
      we(e.mid);
      let t = (t = !1) => (e.goto === `app` ? D(e, 1, t) : fe(e, 1, t));
      (await t(),
        U(this.app, `好的，以后少推这类视频`, {
          label: `撤销`,
          run: async () => {
            (await t(!0).catch(() => {}),
              this.items.includes(e) || (this.items.splice(Math.max(0, n), 0, e), this.repaint()));
          },
        }));
    } catch (e) {
      U(this.app, `没能告诉 B 站：${e.message || `请先登录`}，这张卡片只在本次隐藏`);
    }
  }
  headEl;
  heroEl;
  mainEl;
  sectionNodes = /* @__PURE__ */ new Map();
  orderKey = ``;
  syncHide() {
    let e = this.settings.homeHide;
    this.app.dataset.hide = e.join(` `);
    let t = e.includes(`search`);
    this.headEl.classList.toggle(`no-search`, !t);
  }
  applyOrder(e) {
    if (!this.mainEl) return;
    let t = E(e);
    this.orderKey = t.join(`|`);
    for (let e of t) {
      let t = this.sectionNodes.get(e);
      t && this.mainEl.append(...t);
    }
  }
  render() {
    this.panel = y(
      () => this.settings,
      () => this.bg.shader,
    );
    let e = A(() => this.app, this.filter),
      t = ce([
        {
          id: `refresh`,
          title: `换一批推荐`,
          cat: `操作`,
          icon: a.refresh,
          keys: [`刷新`, `refresh`],
          run: () => this.reload(),
        },
        {
          id: `rcmd`,
          title: `看推荐`,
          cat: `跳转`,
          icon: a.moments,
          keys: [`首页`],
          run: () => this.app.querySelector(`.tab[data-tab=rcmd]`)?.click(),
        },
        {
          id: `classic`,
          title: `看关注的 UP 的老视频`,
          cat: `跳转`,
          icon: a.history,
          keys: [`老片`, `classic`],
          run: () => this.app.querySelector(`.tab[data-tab=classic]`)?.click(),
        },
        {
          id: `popular`,
          title: `看热门`,
          cat: `跳转`,
          icon: a.heat,
          keys: [`popular`, `排行`],
          run: () => this.app.querySelector(`.tab[data-tab=popular]`)?.click(),
        },
        { id: `fav`, title: `打开收藏夹`, cat: `操作`, icon: a.fav, keys: [`收藏`], run: re },
        {
          id: `theme`,
          title: `切换亮色 / 暗色`,
          cat: `操作`,
          icon: a.moon,
          keys: [`主题`, `夜间`, `dark`, `light`],
          run: () => this.toggleTheme(),
        },
        {
          id: `settings`,
          title: `打开设置`,
          cat: `操作`,
          icon: a.gear,
          keys: [`背景`, `过滤`, `屏蔽`],
          run: () => this.panel.sheet.open(),
        },
        {
          id: `top`,
          title: `回到顶部`,
          cat: `操作`,
          icon: a.top,
          run: () => this.app.scrollTo({ top: 0, behavior: `smooth` }),
        },
        {
          id: `later`,
          title: `稍后再看`,
          cat: `跳转`,
          icon: a.later,
          keys: [`watchlater`],
          run: () => e.open(),
        },
        {
          id: `moments`,
          title: `关注`,
          keys: [`动态`],
          cat: `跳转`,
          icon: a.moments,
          run: () => window.open(`https://t.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `live`,
          title: `直播`,
          cat: `跳转`,
          icon: a.live,
          keys: [`live`, `zhibo`],
          run: () => window.open(`https://live.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `message`,
          title: `消息`,
          cat: `跳转`,
          icon: a.message,
          run: () => window.open(`https://message.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `history`,
          title: `观看历史`,
          cat: `跳转`,
          icon: a.history,
          run: () => window.open(`https://www.bilibili.com/history`, `_blank`, `noopener`),
        },
        {
          id: `off`,
          title: `本次回到 B 站原版`,
          cat: `操作`,
          icon: a.exit,
          keys: [`原版`, `关闭`],
          run: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
      ]),
      n = se(),
      r = w({
        onTheme: () => this.toggleTheme(),
        onSearch: (e) => t.open(e),
        msgRemind: () => this.settings.msgRemind,
        filter: this.filter,
        tabs: [
          k[0],
          k[1],
          k[2],
          `separator`,
          k[3],
          k[4],
          `separator`,
          k[5],
          { ...k[6], run: () => this.panel.sheet.open() },
        ],
      });
    ((this.sunMoon = r.sunMoon), (this.head = r));
    let i = r.el,
      o = c(`div`, { class: `tabs`, role: `tablist` }),
      s = (e, t) => {
        let n = c(
          `button`,
          {
            class: `tab`,
            role: `tab`,
            type: `button`,
            "aria-selected": String(e === this.tab),
            onclick: () => this.switchTab(e, o),
          },
          t,
        );
        return ((n.dataset.tab = e), n);
      };
    o.append(s(`rcmd`, `推荐`), s(`popular`, `热门`), s(`classic`, `关注老片`));
    let l = c(
      `button`,
      { class: `ghost refresh`, type: `button`, title: `换一批`, onclick: () => this.reload(!0) },
      _(a.refresh),
      c(`span`, {}, `换一批`),
    );
    ((this.backBtn = c(
      `button`,
      {
        class: `ghost refresh back`,
        type: `button`,
        title: `回到上一批`,
        hidden: !0,
        onclick: () => this.restore(),
      },
      _(a.back),
      c(`span`, {}, `上一批`),
    )),
      r.el.classList.add(`no-search`));
    let u = c(`div`, { class: `bar-mark`, "aria-hidden": `true` }),
      d = Oe(() => this.app),
      f = d.el;
    ((this.headEl = r.el), (this.heroEl = f));
    let p = c(
      `div`,
      { class: `bar` },
      c(`div`, { class: `bar-row` }, o, c(`div`, { class: `bar-acts` }, this.backBtn, l)),
    );
    ((this.grid = c(`section`, { class: `grid home-grid`, "aria-live": `polite` })),
      (this.status = c(`div`, { class: `status` })),
      (this.sentinel = c(`div`, { class: `sentinel` })),
      M(this.grid, () => this.settings.hoverPreview));
    let m = c(
        `button`,
        {
          class: `ghost small`,
          type: `button`,
          onclick: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
        _(a.exit),
        c(`span`, {}, `本次回到 B 站原版首页`),
      ),
      h = c(`footer`, { class: `foot` }, m, c(`span`, {}, `非 B 站官方`)),
      g = c(`main`, { class: `main` });
    ((this.mainEl = g),
      (this.sectionNodes = /* @__PURE__ */ new Map([
        [`hero`, [d.scrim, f]],
        [`toolbar`, [u, p]],
        [`feed`, [this.grid, this.status, this.sentinel]],
        [`footer`, [h]],
      ])),
      (this.app = c(`div`, { class: `app home` }, this.bg.el, i, g, this.panel.sheet.el, t.el, e.el, n.el)),
      this.app.addEventListener(`biliglade:sheet`, () => {
        let e = !!this.app.querySelector(`.sheet-layer[data-open="true"]`);
        (this.app.classList.toggle(`sheeted`, e), this.bg.hold(`sheet`, e));
      }),
      this.root.append(this.app),
      this.applyOrder(this.settings.homeOrder),
      this.syncHide());
    let v = 0;
    this.app.addEventListener(
      `scroll`,
      () => {
        (this.bg.redraw(),
          v || (this.app.classList.add(`scrolling`), this.bg.hold(`scroll`, !0)),
          clearTimeout(v),
          (v = window.setTimeout(() => {
            ((v = 0),
              this.app.classList.remove(`scrolling`),
              this.bg.hold(`scroll`, !1),
              this.bg.cap(this.app.scrollTop > innerHeight * 0.8 ? 30 : 0),
              this.fillIfShort());
          }, 160)));
      },
      { passive: !0 },
    );
    let b = T(this.root);
    (r.glass.forEach((e) => F(e, b)),
      F(r.thumb, b, { blur: 2, strength: 0.4 }),
      F(o, b),
      F(l, b),
      le(this.grid, n, () => this.app, {
        onBlock: (e) => this.blockUp(e),
        onLater: () => e.open(),
        onDislike: (e, t) => this.nope(e, t),
      }));
    (new IntersectionObserver(
      ([e]) => {
        p.classList.toggle(`stuck`, !e.isIntersecting && e.boundingClientRect.top < 80);
      },
      { root: this.app, rootMargin: `-72px 0px 0px 0px`, threshold: 0 },
    ).observe(u),
      new IntersectionObserver(
        ([e]) => {
          r.el.classList.toggle(`hs-away`, !e.isIntersecting && e.boundingClientRect.top < 80);
        },
        { root: this.app, rootMargin: `-72px 0px 0px 0px`, threshold: 0 },
      ).observe(f),
      new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && this.load();
        },
        { root: this.app, rootMargin: `900px 0px` },
      ).observe(this.sentinel));
    let S = () => {
      let t = location.hash.slice(1);
      (t === `fav` || t === `later`) &&
        (history.replaceState(null, ``, location.pathname + location.search), t === `fav` ? re() : e.open());
    };
    (S(), addEventListener(`hashchange`, S), this.load());
  }
  async toggleTheme() {
    let e = this.resolvedTheme() === `dark` ? `light` : `dark`;
    (g() ||
      (this.app.classList.add(`theme-fading`),
      this.app.style.setProperty(`--fade`, `${this.sunMoon.duration}ms`),
      clearTimeout(this.fadeTimer),
      (this.fadeTimer = window.setTimeout(
        () => this.app.classList.remove(`theme-fading`),
        this.sunMoon.duration + 100,
      ))),
      (this.settings = { ...this.settings, theme: e }),
      this.applyTheme(),
      await N({ theme: e }));
  }
  switchTab(e, t) {
    e !== this.tab &&
      ((this.tab = e),
      t.querySelectorAll(`.tab`).forEach((t) => t.setAttribute(`aria-selected`, String(t.dataset.tab === e))),
      this.reload());
  }
  backBtn = null;
  snap = null;
  snapshot() {
    return {
      tab: this.tab,
      items: this.items.slice(),
      page: this.page,
      appIdx: this.appIdx,
      done: this.done,
      round: this.round,
    };
  }
  restore() {
    let e = this.snap;
    e &&
      e.tab === this.tab &&
      ((this.snap = this.snapshot()),
      this.gen++,
      (this.items = e.items.slice()),
      (this.seen = new Set(e.items.map((e) => e.bvid))),
      (this.page = e.page),
      (this.appIdx = e.appIdx),
      (this.done = e.done),
      (this.round = e.round),
      (this.loading = !1),
      this.status.replaceChildren(),
      this.app.scrollTo({ top: 0 }),
      this.repaint());
  }
  reload(e = !1) {
    ((this.snap = e && this.items.length ? this.snapshot() : null),
      this.backBtn && (this.backBtn.hidden = !this.snap),
      this.gen++,
      this.grid.replaceChildren(),
      (this.items = []),
      this.seen.clear(),
      (this.done = !1),
      (this.loading = !1),
      (this.page = 1),
      this.round++,
      (this.appIdx = 0),
      Te(),
      ae(),
      this.app.scrollTo({ top: 0 }),
      this.load());
  }
  repaint() {
    let e = this.items.filter((e) => this.filter.allows(o(e)));
    (this.grid.replaceChildren(...e.map((e, t) => H(e, t, this.cardOpts()))),
      this.grid.querySelectorAll(`.card`).forEach((e) => e.classList.add(`still`)),
      this.fillIfShort());
  }
  async blockUp(e) {
    let t = this.settings.filters.ups;
    t.includes(e.author) ||
      t.includes(String(e.mid)) ||
      (await N({ filters: { ...this.settings.filters, ups: [...t, e.author] } }),
      we(e.mid, 2),
      e.goto === `app` ? D(e, 4).catch(() => {}) : e.trackId && fe(e, 4).catch(() => {}),
      U(this.app, `已屏蔽「${e.author}」`, {
        label: `撤销`,
        run: () =>
          N({
            filters: {
              ...this.settings.filters,
              ups: this.settings.filters.ups.filter((t) => t !== e.author),
            },
          }),
      }));
  }
  fillIfShort() {
    if (this.done || this.loading || !this.sentinel.isConnected) return;
    let e = this.app,
      t = e.scrollHeight - e.scrollTop - e.clientHeight,
      n = this.sentinel.getBoundingClientRect();
    (t < 1200 || n.top < innerHeight + 900) && this.load();
  }
  async load(e = 0) {
    if (this.loading || this.done) return;
    this.loading = !0;
    let t = this.gen,
      r = n(this.grid.children.length ? 4 : 12),
      i = [...r.childNodes];
    (this.grid.append(r), this.status.replaceChildren());
    let a = 0;
    try {
      let e;
      if (this.tab === `rcmd` && this.settings.appFeed) {
        let t = await d(this.appIdx),
          n = await d(t.next);
        ((this.appIdx = n.next),
          (e = [...t.list, ...n.list]),
          !t.personal &&
            !this.appHinted &&
            ((this.appHinted = !0),
            U(this.app, `正在用 App 推荐（未授权，不是个性化的）。在设置 → 实验功能里扫码授权`)));
      } else if (this.tab === `rcmd`) {
        let t = await Promise.all([pe(this.round), pe(this.round + 1)]);
        ((this.round += 2), (e = t.flat()));
      } else if (this.tab === `classic`) {
        let t = (await L())?.mid;
        if (!t) throw Error(`登录后才能看关注的 UP 主`);
        let n = await oe(t);
        ((e = n.list), (this.done = n.done));
      } else {
        let t = await me(this.page++);
        ((e = t.list), (this.done = t.done));
      }
      if (
        (this.tab === `rcmd` &&
          this.settings.rerank &&
          (e = await Ee(
            e,
            this.items.slice(-3).map((e) => e.mid),
            this.seen,
          ).catch(() => e)),
        t !== this.gen)
      )
        return;
      i.forEach((e) => e.remove());
      let n = this.grid.children.length;
      for (let t of e)
        this.seen.has(t.bvid) ||
          (this.seen.add(t.bvid),
          this.items.push(t),
          this.filter.allows(o(t)) && this.grid.append(H(t, n + a++, this.cardOpts())));
      this.done && this.status.replaceChildren(c(`span`, {}, `没有更多了`));
    } catch (n) {
      if (t !== this.gen) return;
      if ((i.forEach((e) => e.remove()), e < 2)) {
        ((this.loading = !1),
          window.setTimeout(
            () => {
              t === this.gen && this.load(e + 1);
            },
            800 * (e + 1),
          ));
        return;
      }
      this.status.replaceChildren(
        c(`span`, {}, `加载失败：${n.message}`),
        c(`button`, { class: `ghost small`, type: `button`, onclick: () => this.load() }, `重试`),
      );
      return;
    } finally {
      t === this.gen && (this.loading = !1);
    }
    t === this.gen && a < 6 && e < 4
      ? this.load(e + 1)
      : t === this.gen &&
        (requestAnimationFrame(() => this.fillIfShort()),
        a === 0 &&
          window.setTimeout(() => {
            t === this.gen && this.fillIfShort();
          }, 1500));
  }
};
export { mt as BiliGladeApp };
