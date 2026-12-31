import { syncRecommendations } from "./watch-recommendations.js";
import {
  E as e,
  H as t,
  J as n,
  L as r,
  V as i,
  Z as a,
  a as o,
  h as s,
  i as c,
  m as l,
  n as u,
  o as d,
  ot as f,
  q as formatDuration,
  r as p,
  t as m,
  v as h,
  x as g,
  y as _,
  z as v,
} from "./chunk-CddtFuE1.js";
import { n as y, r as b, t as x } from "./chunk-K97mf13m.js";
import { t as S } from "./chunk-CtgbAiEH.js";
import { installCommentPictures } from "./comment-pictures.js";
function C(e, t, r) {
  let i = [...e.label],
    a = n(`button`, { class: `fm-item`, type: `button`, style: `--i:${t}`, "aria-label": e.label }),
    o = n(`span`, { class: `fm-chars`, "aria-hidden": `true` });
  (i.forEach((e, t) => {
    o.append(
      n(
        `span`,
        { class: `fm-ch` },
        n(`span`, { class: `fm-col`, style: `--d:${30 * t}ms` }, n(`span`, {}, e), n(`span`, {}, e)),
      ),
    );
  }),
    a.append(o),
    e.en && a.append(n(`span`, { class: `fm-en`, "aria-hidden": `true` }, e.en)));
  let s = 30 * i.length + 300,
    c = !1,
    l = !1,
    u = !1;
  return (
    a.addEventListener(`pointerenter`, () => {
      ((u = !1),
        !c &&
          ((c = !0),
          (l = !0),
          a.classList.add(`hover`),
          setTimeout(() => {
            ((l = !1), u && ((u = !1), (c = !1), a.classList.remove(`hover`)));
          }, s)));
    }),
    a.addEventListener(`pointerleave`, () => {
      l ? (u = !0) : ((c = !1), a.classList.remove(`hover`));
    }),
    a.addEventListener(`click`, () => {
      (r(), e.run());
    }),
    a
  );
}
function w(e, t = `快捷`) {
  let r = n(`div`, { class: `fm`, "data-open": `false` }),
    i = n(`div`, { class: `fm-box`, role: `menu` }),
    a = () => {
      r.dataset.open = `false`;
    },
    o = () => {
      r.dataset.open = `true`;
    },
    s = n(`div`, { class: `fm-list` }, ...e.map((e, t) => C(e, t, a))),
    c = n(`span`, { class: `fm-burger`, "aria-hidden": `true` }, n(`i`, {}), n(`i`, {})),
    l = n(
      `button`,
      {
        class: `fm-bar`,
        type: `button`,
        title: `${t}菜单`,
        "aria-label": `${t}菜单`,
        "aria-haspopup": `menu`,
        "aria-expanded": `false`,
      },
      n(`span`, { class: `fm-label` }, t),
      c,
    );
  (i.append(n(`span`, { class: `fm-fill` }), n(`span`, { class: `fm-ink` }), s, l), r.append(i));
  let u = () => {
    let e = r.dataset.open === `true`;
    (l.setAttribute(`aria-expanded`, String(e)),
      (i.style.height = e ? `${s.scrollHeight + l.offsetHeight}px` : ``));
  };
  return (
    new MutationObserver(u).observe(r, { attributes: !0, attributeFilter: [`data-open`] }),
    document.fonts?.ready.then(u),
    i.addEventListener(`click`, (e) => {
      r.dataset.open !== `true` && !e.target.closest(`.fm-bar`) && o();
    }),
    l.addEventListener(`click`, () => (r.dataset.open === `true` ? a() : o())),
    document.addEventListener(`pointerdown`, (e) => {
      r.dataset.open === `true` && !e.composedPath().includes(r) && a();
    }),
    document.addEventListener(`keydown`, (e) => {
      e.key === `Escape` && a();
    }),
    { el: r, close: a }
  );
}
var T = 51,
  E = 5,
  D = 5;
function O() {
  let e = Array.from({ length: T }, (e, t) =>
      n(`i`, { class: t % E === 0 ? `major` : ``, style: `--d:${t * 8}ms` }),
    ),
    t = n(`b`, { class: `sr-ind` }),
    r = n(`span`, { class: `sr-pct` }, `0%`),
    a = n(`div`, { class: `sr-track` }, ...e, t, r),
    o = n(`div`, { class: `sr`, "aria-hidden": `true`, "data-on": `false` }, a),
    s = 0,
    c = 0,
    l = 0,
    u = 0,
    d = 0,
    f = 0,
    p = 0,
    m = () => {
      p = document.documentElement.scrollHeight - innerHeight;
    },
    h = new ResizeObserver(() => m()),
    g = () => {
      document.body ? h.observe(document.body) : requestAnimationFrame(g);
    };
  (g(), addEventListener(`resize`, m, { passive: !0 }));
  let _ = () => (p > 0 ? Math.min(1, Math.max(0, scrollY / p)) : 0),
    v = -99,
    y = (n) => {
      let i = Math.min(0.05, (n - d) / 1e3);
      for (d = n; i > 0; ) {
        let e = Math.min(i, 1 / 120);
        i -= e;
        let t = -200 * (s - l) - 20 * c;
        ((c += t * e), (s += c * e));
      }
      ((t.style.transform = `translateY(${s}px)`), (r.style.transform = `translateY(${s}px)`));
      let a = Math.round(s / D);
      if (a !== v) {
        for (let t = Math.max(0, Math.min(a, v) - 1); t <= Math.min(50, Math.max(a, v) + 1); t++)
          e[t].classList.toggle(`lit`, Math.abs(t - a) <= 1);
        v = a;
      }
      u = Math.abs(s - l) < 0.05 && Math.abs(c) < 0.05 ? 0 : requestAnimationFrame(y);
    },
    b = () => {
      let e = _();
      ((l = e * 250),
        (r.textContent = `${Math.round(e * 100)}%`),
        i() && ((s = l), (c = 0)),
        (u ||= ((d = performance.now()), requestAnimationFrame(y))));
    },
    x = () => {
      ((f = 0), o.matches(`:hover`) || (o.dataset.on = `false`));
    },
    S = () => {
      ((o.dataset.on = `true`), clearTimeout(f), (f = window.setTimeout(x, 1400)));
    },
    C = 0,
    w = () => {
      ((C = 0),
        scrollY < 40
          ? ((o.dataset.on = `false`), b())
          : (b(), o.dataset.on !== `true` || !f ? S() : (clearTimeout(f), (f = window.setTimeout(x, 1400)))));
    };
  (addEventListener(
    `scroll`,
    () => {
      C ||= requestAnimationFrame(w);
    },
    { passive: !0 },
  ),
    o.addEventListener(`pointerenter`, () => {
      (clearTimeout(f), (o.dataset.on = `true`));
    }),
    o.addEventListener(`pointerleave`, () => S()));
  let O = (e, t) => Math.min(1, Math.max(0, (e - t.top) / 250)),
    k = null,
    A = !1;
  return (
    a.addEventListener(`pointerdown`, (e) => {
      e.button === 0 &&
        ((k = a.getBoundingClientRect()),
        (A = !1),
        a.setPointerCapture(e.pointerId),
        (o.dataset.drag = `true`),
        e.preventDefault());
    }),
    a.addEventListener(`pointermove`, (e) => {
      k && ((A = !0), scrollTo({ top: O(e.clientY, k) * p, behavior: `instant` }));
    }),
    a.addEventListener(`pointerup`, (e) => {
      if (!k) return;
      let t = k;
      ((k = null),
        delete o.dataset.drag,
        A || scrollTo({ top: O(e.clientY, t) * p, behavior: i() ? `auto` : `smooth` }),
        S());
    }),
    a.addEventListener(`pointercancel`, (e) => {
      ((k = null), delete o.dataset.drag);
    }),
    b(),
    o
  );
}
var k = `http://www.w3.org/2000/svg`,
  A = 1500,
  j = [`.video-like`, `.video-coin`, `.video-fav`];
function M() {
  let e = j.map((e) => document.querySelector(`.video-toolbar-left-main ${e}`));
  return e.every(Boolean) ? e : null;
}
function N(e) {
  let t = e.querySelector(`:scope > svg.mt-ring`);
  if (!t) {
    ((t = document.createElementNS(k, `svg`)),
      t.setAttribute(`class`, `mt-ring`),
      t.setAttribute(`aria-hidden`, `true`));
    let n = document.createElementNS(k, `rect`);
    (n.setAttribute(`pathLength`, `100`), t.append(n), e.append(t));
  }
  let n = t.firstElementChild,
    r = e.offsetWidth,
    i = e.offsetHeight;
  return (
    t.setAttribute(`viewBox`, `0 0 ${r} ${i}`),
    n.setAttribute(`x`, `1`),
    n.setAttribute(`y`, `1`),
    n.setAttribute(`width`, String(r - 2)),
    n.setAttribute(`height`, String(i - 2)),
    n.setAttribute(`rx`, String((i - 2) / 2)),
    n
  );
}
function P(e) {
  let t = i();
  e.forEach((e, n) => {
    if ((e.classList.add(`mt-done`), t)) return;
    e.animate(
      [{ scale: `1` }, { scale: `1.14`, offset: 0.35 }, { scale: `.97`, offset: 0.7 }, { scale: `1` }],
      { duration: 560, delay: n * 90, easing: `cubic-bezier(.3,0,.2,1)` },
    );
    let r = e.getBoundingClientRect(),
      i = r.left + r.width / 2,
      a = r.top + r.height / 2;
    for (let e = 0; e < 12; e++) {
      let t = (((e + 1 + n * 12) * 2654435761) % 997) / 997,
        r = (e / 12) * Math.PI * 2 - Math.PI / 2 + (t - 0.5) * 0.4,
        o = 30 + t * 26,
        s = document.createElement(`i`);
      ((s.className = e % 3 ? `mt-spark` : `mt-spark mt-line`),
        (s.style.left = `${i}px`),
        (s.style.top = `${a}px`),
        (s.style.rotate = `${r}rad`),
        document.body.append(s),
        s
          .animate(
            [
              { translate: `0 0`, opacity: 0, scale: `.4` },
              { opacity: 1, offset: 0.2 },
              { translate: `${Math.cos(r) * o}px ${Math.sin(r) * o}px`, opacity: 0, scale: `1` },
            ],
            {
              duration: 700 + t * 250,
              delay: n * 90 + Math.round(t * 50),
              easing: `cubic-bezier(.2,.7,.2,1)`,
              fill: `forwards`,
            },
          )
          .finished.finally(() => s.remove()));
    }
  });
  let n = e[0].getBoundingClientRect(),
    r = document.createElement(`div`);
  ((r.className = `mt-tag`),
    a(r, `<b>三连</b><span>TRIPLE</span>`),
    (r.style.left = `${n.left + n.width / 2}px`),
    (r.style.top = `${n.top}px`),
    document.body.append(r),
    r
      .animate(
        [
          { translate: `-50% 0`, opacity: 0, scale: `.9` },
          { translate: `-50% -42px`, opacity: 1, scale: `1`, offset: 0.25 },
          { translate: `-50% -46px`, opacity: 1, offset: 0.8 },
          { translate: `-50% -54px`, opacity: 0 },
        ],
        { duration: t ? 1200 : 1700, easing: `cubic-bezier(.2,.8,.2,1)`, fill: `forwards` },
      )
      .finished.finally(() => r.remove()),
    setTimeout(() => e.forEach((e) => e.classList.remove(`mt-done`)), 1400));
}
function F() {
  document.documentElement.classList.add(`biliglade-triple`);
  let e = 0,
    t = 0,
    n = 0,
    r = !1,
    i = 0,
    a = null,
    o = () => {
      a &&
        a.forEach((e, t) => {
          let r = e.querySelector(`:scope > svg.mt-ring rect`) ?? N(e),
            i = Math.min(1, Math.max(0, (n - t * 0.3) / 0.4));
          ((r.style.strokeDashoffset = String(100 - i * 100)),
            (r.style.strokeWidth = String(1 + i * 1.5)),
            (r.style.strokeOpacity = i > 0 ? `1` : `0`),
            (e.style.scale = i > 0 && i < 1 ? String(1 - 0.05 * Math.sin(i * Math.PI)) : ``),
            e.classList.toggle(`mt-charge`, i > 0));
        });
    },
    s = (a) => {
      ((n = r ? Math.min(1, (a - t) / A) : c ? 1 : Math.max(0, n - 0.06)),
        o(),
        (e = (r && n < 1) || (!r && !c && n > 0) ? requestAnimationFrame(s) : 0),
        r && n >= 1 && (i = performance.now() + 5e3));
    };
  document.addEventListener(
    `pointerdown`,
    (i) => {
      i.button === 0 &&
        i.target.closest?.(`.video-toolbar-left-main .video-like`) &&
        ((a = M()),
        a && (a.forEach(N), (r = !0), (t = performance.now() - n * A), (e ||= requestAnimationFrame(s))));
    },
    !0,
  );
  let c = null,
    l = 0,
    u = !1,
    d = () => {
      if (!c) return;
      let t = c;
      ((c = null), clearTimeout(l));
      let n = { bubbles: !0, cancelable: !0, composed: !0, button: 0 };
      (t.dispatchEvent(new PointerEvent(`pointerup`, { ...n, pointerType: `mouse`, isPrimary: !0 })),
        t.dispatchEvent(new MouseEvent(`mouseup`, n)),
        setTimeout(() => {
          u = !1;
        }, 0),
        (e ||= requestAnimationFrame(s)));
    },
    f = () => {
      let e = M();
      return !!e && e[1].classList.contains(`on`) && e[2].classList.contains(`on`);
    },
    p = (t) => {
      if (c) t.isTrusted && t.stopImmediatePropagation();
      else if (r) {
        if (((r = !1), n >= 1)) {
          ((i = performance.now() + 5e3), h());
          let e = a?.[0];
          t.type !== `pointercancel` &&
            e &&
            !f() &&
            (t.stopImmediatePropagation(), (c = e), (u = !0), (l = window.setTimeout(d, 2500)));
        }
        e ||= requestAnimationFrame(s);
      }
    };
  (addEventListener(`pointerup`, p, !0),
    addEventListener(
      `mouseup`,
      (e) => {
        c && e.isTrusted && e.stopImmediatePropagation();
      },
      !0,
    ),
    addEventListener(
      `click`,
      (e) => {
        u && e.isTrusted && (e.stopImmediatePropagation(), e.preventDefault());
      },
      !0,
    ),
    addEventListener(`pointercancel`, p, !0));
  let m = null,
    h = () => {
      let e = M();
      e &&
        (m?.disconnect(),
        (m = new MutationObserver(() => {
          performance.now() > i
            ? (m?.disconnect(), (m = null))
            : e[1].classList.contains(`on`) &&
              e[2].classList.contains(`on`) &&
              (m?.disconnect(), (m = null), (i = 0), (n = 0), o(), P(e), d());
        })),
        e.forEach((e) => m.observe(e, { attributes: !0, attributeFilter: [`class`], subtree: !0 })),
        setTimeout(() => {
          (m?.disconnect(), (m = null));
        }, 5200));
    };
  document.addEventListener(`biliglade-triple-demo`, () => {
    let e = M();
    e && (e.forEach(N), P(e));
  });
}
var I = 0;
function L() {
  let e = null,
    t = null,
    n = null,
    r = /* @__PURE__ */ new WeakSet(),
    i = () => {
      if (!t || !e) return;
      let n = document.documentElement,
        r = document.querySelector(`.bpx-player-container`)?.getAttribute(`data-screen`) ?? `normal`,
        i = r === `web` && n.classList.contains(`biliglade-webscroll`);
      if ((r === `web` && !i) || r === `full`) {
        e.hidden = !0;
        return;
      }
      let a = t.getBoundingClientRect(),
        o = document.querySelector(`#playerWrap`),
        s = document.querySelector(`.video-toolbar-container`),
        c =
          document.querySelector(`.video-tag-container`) ??
          document.querySelector(`.video-desc-container`) ??
          s;
      if (!c) {
        e.hidden = !0;
        return;
      }
      let l = !n.classList.contains(`biliglade-wide`) && !i && o && t.contains(o) ? o : s;
      if (!l) {
        e.hidden = !0;
        return;
      }
      let u = l.getBoundingClientRect().top - a.top - I,
        d = c.getBoundingClientRect().bottom - a.top;
      ((e.hidden = !1),
        (e.className = l === o ? `m-wcard from-player` : `m-wcard`),
        (e.style.top = `${Math.round(u)}px`),
        (e.style.height = `${Math.max(0, Math.round(d - u))}px`),
        n.classList.toggle(`biliglade-wcard`, l === o));
    },
    a = () => {
      let a = document.querySelector(`.left-container`);
      if (a && !document.querySelector(`[data-server-rendered]`)) {
        (e && !e.classList.contains(`m-wcard`) && ((e = null), (t = null)),
          t !== a &&
            ((t = a),
            e?.remove(),
            (e = document.createElement(`div`)),
            (e.className = `m-wcard`),
            e.setAttribute(`aria-hidden`, `true`),
            a.append(e),
            n?.disconnect(),
            (n = new ResizeObserver(() => i()))),
          e && !e.isConnected && a.append(e));
        for (let e of [
          `.left-container`,
          `#playerWrap`,
          `.video-toolbar-container`,
          `.video-desc-container`,
          `.video-tag-container`,
        ]) {
          let t = document.querySelector(e);
          t && !r.has(t) && (r.add(t), n.observe(t));
        }
      }
    },
    o = 0,
    s = () => {
      o ||= requestAnimationFrame(() => {
        ((o = 0), i());
      });
    };
  (new MutationObserver(s).observe(document.documentElement, { attributes: !0, attributeFilter: [`class`] }),
    window.addEventListener(`resize`, s, { passive: !0 }),
    h(1500, a));
}
var R = class {
  settings;
  kind;
  host;
  filter;
  bg = new v();
  bgApp;
  app;
  head;
  panel;
  screenSync;
  autoDone = ``;
  wideDone = ``;
  media = matchMedia(`(prefers-color-scheme: dark)`);
  constructor(i, a = `watch`) {
    ((this.settings = i), (this.kind = a));
    if (a === "watch") syncRecommendations(i);
    let f = document.documentElement,
      h = a === `watch`;
    f.classList.add(`biliglade-skin`, `biliglade-${a}`);
    let v = n(`div`, { id: `biliglade-bg` }),
      C = v.attachShadow({ mode: `open` });
    (C.append(n(`style`, {}, m)),
      (this.bgApp = n(`div`, { class: `app bgwrap` }, this.bg.el)),
      C.append(this.bgApp),
      f.append(v),
      (this.host = n(`div`, { id: `biliglade-watch-top` })));
    let T = this.host.attachShadow({ mode: `open` });
    (T.append(n(`style`, {}, m)),
      a === `search` &&
        T.append(
          n(
            `style`,
            {},
            `.top .search, .top .hs-hd-slot { visibility: hidden; pointer-events: none; opacity: 0; }`,
          ),
        ),
      (this.filter = new r(i)),
      (this.panel = o(
        () => this.settings,
        () => this.bg.shader,
      )));
    let E = (e) => window.open(e, `_blank`, `noopener`),
      D = (e) => document.querySelector(e)?.click(),
      k = u(() => this.app, this.filter),
      A = h
        ? [
            {
              id: `w-top`,
              title: `回到顶部`,
              cat: `操作`,
              icon: t.top,
              run: () => scrollTo({ top: 0, behavior: `smooth` }),
            },
            {
              id: `w-comments`,
              title: `看评论`,
              cat: `跳转`,
              icon: t.message,
              keys: [`评论`],
              run: () =>
                document
                  .querySelector(`#commentapp, bili-comments, .comment-container`)
                  ?.scrollIntoView({ behavior: `smooth`, block: `start` }),
            },
            {
              id: `w-web`,
              title: `网页全屏`,
              cat: `操作`,
              icon: t.image,
              keys: [`全屏`],
              run: () => D(`.bpx-player-ctrl-web`),
            },
            {
              id: `w-wide`,
              title: `宽屏模式`,
              cat: `操作`,
              icon: t.image,
              keys: [`宽屏`],
              run: () => D(`.bpx-player-ctrl-wide`),
            },
            {
              id: `w-later`,
              title: `把这个视频加入稍后再看`,
              cat: `操作`,
              icon: t.later,
              keys: [`稍后`],
              run: async () => {
                let t = location.href.match(/BV\w+/)?.[0];
                if (!t) return;
                let n = await e(t);
                g(this.app, n.msg, n.ok ? { label: `查看`, run: () => k.open() } : void 0);
              },
            },
            {
              id: `w-copy`,
              title: `复制视频链接`,
              cat: `操作`,
              icon: t.link,
              keys: [`分享`],
              run: () =>
                navigator.clipboard
                  .writeText(location.href.split(`?`)[0])
                  .then(() => g(this.app, `链接已复制`)),
            },
          ]
        : [
            {
              id: `w-top`,
              title: `回到顶部`,
              cat: `操作`,
              icon: t.top,
              run: () => scrollTo({ top: 0, behavior: `smooth` }),
            },
          ],
      j = b([
        ...A,
        { id: `fav`, title: `打开收藏夹`, cat: `操作`, icon: t.fav, keys: [`收藏`], run: _ },
        {
          id: `theme`,
          title: `切换亮色 / 暗色`,
          cat: `操作`,
          icon: t.moon,
          keys: [`主题`, `夜间`],
          run: () => this.toggleTheme(),
        },
        { id: `settings`, title: `打开设置`, cat: `操作`, icon: t.gear, run: () => this.panel.sheet.open() },
        {
          id: `home`,
          title: `回首页`,
          cat: `跳转`,
          icon: t.logo,
          run: () => {
            location.href = `https://www.bilibili.com/`;
          },
        },
        {
          id: `later`,
          title: `稍后再看`,
          cat: `跳转`,
          icon: t.later,
          keys: [`watchlater`],
          run: () => k.open(),
        },
        {
          id: `history`,
          title: `观看历史`,
          cat: `跳转`,
          icon: t.history,
          run: () => E(`https://www.bilibili.com/history`),
        },
        {
          id: `off`,
          title: `本次回到 B 站原版`,
          cat: `操作`,
          icon: t.exit,
          keys: [`原版`],
          run: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
      ]),
      M = y();
    const laterDurations = h && /^\/(?:[a-z]{2}(?:-[a-z]{2,4})?\/)?list\/watchlater\/?$/i.test(location.pathname)
      ? createLaterDurations()
      : null;
    this.head = s({
      onLaterList: laterDurations?.update,
      onTheme: () => this.toggleTheme(),
      onSearch: (e) => j.open(e),
      msgRemind: () => this.settings.msgRemind,
      filter: this.filter,
      tabs: [
        l[0],
        l[1],
        l[2],
        `separator`,
        l[3],
        l[4],
        `separator`,
        l[5],
        { ...l[6], run: () => this.panel.sheet.open() },
        `separator`,
        {
          title: `原版`,
          icon: t.exit,
          run: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
      ],
    });
    let N = (e) => document.querySelector(e)?.click(),
      P = h
        ? w([
            { label: `回到顶部`, en: `Back to Top`, run: () => scrollTo({ top: 0, behavior: `smooth` }) },
            {
              label: `看评论`,
              en: `Comments`,
              run: () =>
                document
                  .querySelector(`#commentapp, bili-comments, .comment-container`)
                  ?.scrollIntoView({ behavior: `smooth`, block: `start` }),
            },
            { label: `网页全屏`, en: `Web Fullscreen`, run: () => N(`.bpx-player-ctrl-web`) },
            { label: `宽屏模式`, en: `Wide Mode`, run: () => N(`.bpx-player-ctrl-wide`) },
            { label: `收藏夹`, en: `Favorites`, run: _ },
          ])
        : null;
    ((this.app = n(
      `div`,
      { class: `app wt`, "data-bg": `off` },
      this.head.el,
      P?.el ?? null,
      O(),
      this.panel.sheet.el,
      j.el,
      k.el,
      M.el,
    )),
      this.app.addEventListener(`biliglade:sheet`, () => {
        let e = !!this.app.querySelector(`.sheet-layer[data-open="true"]`);
        (this.app.classList.toggle(`sheeted`, e), this.bg.hold(`sheet`, e));
      }),
      T.append(this.app),
      h && S());
    if (h) installCommentPictures();
    let I = c(T);
    (this.head.glass.forEach((e) => p(e, I)), p(this.head.thumb, I, { blur: 2, strength: 0.4 }));
    (f.append(this.host),
      this.applyTheme(!1),
      this.media.addEventListener(`change`, () => this.applyTheme(!1)),
      a !== `search` && this.watchScreen(),
      h && (F(), z(laterDurations), L()));
  }
  update(e) {
    let t = this.settings;
    ((this.settings = e),
      this.filter.update(e),
      this.kind === "watch" && syncRecommendations(e),
      (t.reduceMotion !== e.reduceMotion ||
        t.theme !== e.theme ||
        JSON.stringify(t.bg) !== JSON.stringify(e.bg)) &&
        this.applyTheme(!1),
      (t.webScroll !== e.webScroll || t.wide !== e.wide || t.autoWeb !== e.autoWeb) &&
        ((this.autoDone = ``), (this.wideDone = ``), this.screenSync?.()),
      this.head.setMsgRemind(e.msgRemind),
      this.panel.sync(e));
  }
  resolved() {
    let e = this.settings.theme;
    return e === `auto` ? (this.media.matches ? `dark` : `light`) : e;
  }
  applyTheme(e) {
    let t = this.resolved();
    ((document.documentElement.dataset.biligladeTheme = t),
      (this.app.dataset.theme = t),
      (this.bgApp.dataset.theme = t),
      this.app.classList.toggle(`biliglade-reduce`, this.settings.reduceMotion),
      this.bgApp.classList.toggle(`biliglade-reduce`, this.settings.reduceMotion),
      this.head.sunMoon.set(t, e && !i()));
    let n = this.settings.bg.mode;
    (document.documentElement.classList.toggle(`biliglade-has-bg`, n !== `off`),
      this.bg.apply(this.settings.bg, t, this.settings.palette).then(() => {
        (document.documentElement.classList.toggle(`biliglade-has-bg`, this.bg.el.dataset.mode !== `off`),
          this.panel.sync(this.settings));
      }));
  }
  async toggleTheme() {
    let e = this.resolved() === `dark` ? `light` : `dark`;
    ((this.settings = { ...this.settings, theme: e }), this.applyTheme(!0), await f({ theme: e }));
  }
  liveCovered() {
    if (this.kind !== `live`) return !1;
    if (document.body?.classList.contains(`player-full-win`)) return !0;
    let e = document.querySelector(`#live-player video, #live-player-ctnr, #player-ctnr video, #player-ctnr`);
    if (!e) return !1;
    let t = e.getBoundingClientRect();
    return t.height >= innerHeight * 0.4 && t.top >= -6 && t.top <= 8;
  }
  watchScreen() {
    let e = () =>
        document.querySelector(
          `.bpx-player-container, #bilibili-player, #bilibili-player-wrap, .bilibili-player-wrap`,
        ),
      t = () => {
        let e = document.querySelector(`.bpx-player-container`);
        if (e) return e.getAttribute(`data-screen`) ?? `normal`;
        let t = document.querySelector(`#bilibili-player-wrap, .bilibili-player-wrap, .player-wrap`);
        if (t) {
          if (t.classList.contains(`bilibili-player-webscreen`) || t.classList.contains(`mode-webscreen`))
            return `web`;
          if (t.classList.contains(`bilibili-player-widescreen`) || t.classList.contains(`mode-widescreen`))
            return `wide`;
        }
        return `normal`;
      },
      n = ``,
      q = null,
      r = (e = !1) => {
        let r = t(),
          isFullscreen = r === `web` || r === `full` || !!document.fullscreenElement,
          d = isFullscreen || this.liveCovered();
        if (!e && r === n && d === q && !document.fullscreenElement) return;
        const previous = n;
        n = r;
        if (this.kind === "watch" && !d && !q) {
          // Mini is a fixed overlay. Keep the original column layout and never
          // use the floating player's viewport coordinates for wide-mode padding.
          if (r === "mini" && (previous === "normal" || previous === "wide")) {
            wideObserver?.disconnect();
            if (!this.settings.reduceMotion && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
              document.querySelector('.bpx-player-container[data-screen="mini"]')?.animate(
                [
                  { translate: "0 8px", opacity: 0.75 },
                  { translate: "0 0", opacity: 1 },
                ],
                { duration: 135, easing: "cubic-bezier(.2,.7,.3,1)" },
              );
            }
            return;
          }
          if (previous === "mini" && (r === "wide" || r === "normal")) {
            if (r === "wide" || a.classList.contains("biliglade-wide")) s(r === "wide");
            return;
          }
        }
        ((q = d),
          this.host.toggleAttribute(`hidden`, d),
          c(
            r === `web` &&
              !document.fullscreenElement &&
              this.settings.webScroll &&
              a.dataset.biligladeDetail !== `bangumi`,
          ),
          this.bg.hold(`screen`, d),
          document.documentElement.classList.toggle(`biliglade-webscreen`, isFullscreen),
          r !== `mini` ? s(r === `wide`) : wideObserver?.disconnect());
      },
      wideObserver = null,
      a = document.documentElement,
      o = () => {
        if (n !== "wide") return;
        const player = e(),
          side = document.querySelector(".right-container");
        if (!player || !side) return;
        const pad =
          Math.max(
            0,
            Math.round(player.getBoundingClientRect().bottom - side.getBoundingClientRect().top + 24),
          ) + "px";
        if (a.style.getPropertyValue("--m-wide-pad") !== pad) a.style.setProperty("--m-wide-pad", pad);
      },
      s = (t) => {
        if ((a.classList.toggle(`biliglade-wide`, t), t)) {
          (requestAnimationFrame(o),
            (wideObserver ||= new ResizeObserver(() => {
              a.classList.contains(`biliglade-wide`) && o();
            })));
          let t = e();
          t && wideObserver.observe(t);
        } else (wideObserver?.disconnect(), a.style.removeProperty(`--m-wide-pad`));
      },
      c = (e) => {
        if (!e) {
          if (a.classList.contains(`biliglade-webscroll`)) {
            a.classList.remove(`biliglade-webscroll`);
            for (let e of [`y`, `x`, `w`, `h`]) a.style.removeProperty(`--m-ws-${e}`);
          }
          return;
        }
        let t = document.querySelector(`.player-wrap, #bilibili-player-wrap, .bilibili-player-wrap`);
        if (!t) return;
        let n = a.classList.contains(`biliglade-webscroll`);
        requestAnimationFrame(() => {
          if (!document.querySelector(`.mode-webscreen`)) {
            c(!1);
            return;
          }
          (n || a.classList.add(`biliglade-webscroll`), a.style.setProperty(`--m-ws-h`, `auto`));
          let e = t.getBoundingClientRect(),
            r = e.top + scrollY,
            i = e.left + scrollX;
          (a.style.setProperty(`--m-ws-y`, `${-r}px`),
            a.style.setProperty(`--m-ws-x`, `${-i}px`),
            a.style.setProperty(`--m-ws-w`, `${a.clientWidth}px`),
            a.style.setProperty(`--m-ws-h`, `${Math.max(0, innerHeight - r)}px`),
            n || scrollTo({ top: 0 }));
        });
      };
    addEventListener(
      `wheel`,
      (e) => {
        if (!a.classList.contains(`biliglade-webscroll`) || e.ctrlKey || e.deltaY === 0) return;
        let t = e.target;
        if (
          !t?.closest?.(`.bpx-player-video-area, .bpx-player-video-wrap, .bilibili-player-video-wrap`) ||
          t.closest(`.bpx-player-ctrl-setting-box, .bpx-player-ctrl-volume, .bpx-player-dm-wrap input`)
        )
          return;
        if (scrollY > 4 || e.clientY > innerHeight - 96) {
          e.stopPropagation();
          return;
        }
        let n = document.querySelector(`.bpx-player-video-wrap video, .bilibili-player-video video, video`);
        if (!n) return;
        e.preventDefault();
        let r = n.volume,
          i = n.muted,
          o = e.deltaY < 0;
        setTimeout(() => {
          if (n.volume !== r || n.muted !== i) return;
          let e = Math.min(1, Math.max(0, Math.round((r + (o ? 0.1 : -0.1)) * 10) / 10));
          (o && n.muted && (n.muted = !1), (n.volume = e), d(`音量 ${Math.round(e * 100)}%`));
        }, 0);
      },
      { passive: !1, capture: !0 },
    );
    let l = null,
      u = 0,
      d = (e) => {
        let t = document.querySelector(`.bpx-player-video-area`) ?? document.body;
        ((l && l.isConnected) ||
          ((l = document.createElement(`div`)), (l.className = `m-voltip`), t.appendChild(l)),
          (l.textContent = e),
          l.classList.add(`on`),
          clearTimeout(u),
          (u = window.setTimeout(() => l?.classList.remove(`on`), 900)));
      },
      f = 1;
    (document.addEventListener(
      `keydown`,
      (e) => {
        if (!this.settings.speedKeys || e.ctrlKey || e.metaKey || e.altKey || !e.key) return;
        let t = e.key.toLowerCase();
        if ((e.repeat && t === `z`) || (t !== `x` && t !== `c` && t !== `z`)) return;
        let n = e.composedPath()[0];
        if (n && (n.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName))) return;
        let r = document.querySelector(`.bpx-player-video-wrap video, .bilibili-player-video video, video`);
        if (!r) return;
        (e.preventDefault(), e.stopPropagation());
        let i = Math.round(r.playbackRate * 10) / 10,
          a;
        (t === `z`
          ? i === 1
            ? (a = f === 1 ? 1 : f)
            : ((f = i), (a = 1))
          : (a = Math.min(16, Math.max(0.1, Math.round((i + (t === `c` ? 0.1 : -0.1)) * 10) / 10))),
          t !== `z` && a !== 1 && (f = a),
          (r.playbackRate = a),
          d(`${a.toFixed(1)}×`));
      },
      !0,
    ),
      (this.screenSync = () => r(!0)),
      addEventListener(`resize`, () => {
        a.classList.contains(`biliglade-webscroll`) && c(!0);
      }),
      new MutationObserver(() => r()).observe(document.documentElement, {
        subtree: !0,
        attributes: !0,
        attributeFilter: [`data-screen`],
      }),
      h(1e3, r),
      this.kind === `live` &&
        (document.body
          ? new MutationObserver(() => r()).observe(document.body, {
              attributes: !0,
              attributeFilter: [`class`],
            })
          : (() => {
              let e = () => {
                if (!document.body) return void setTimeout(e, 120);
                new MutationObserver(() => r()).observe(document.body, {
                  attributes: !0,
                  attributeFilter: [`class`],
                });
              };
              e();
            })()));
    let p = () => location.pathname.match(/BV\w+|ep\d+|ss\d+/)?.[0] ?? location.search,
      m = () =>
        document.querySelector(
          `.bpx-player-ctrl-web, .bilibili-player-video-btn-webscreen, [aria-label="网页全屏"]`,
        ),
      g = () =>
        document.querySelector(
          `.bpx-player-ctrl-wide, .bilibili-player-video-btn-widescreen, [aria-label="宽屏"]`,
        ),
      _ = () =>
        document.querySelector(
          `.bpx-player-video-wrap video, .bpx-player-video-wrap bwp-video, #bilibili-player video, .bilibili-player video`,
        );
    h(800, () => {
      let n = p();
      if (this.settings.autoWeb && n !== this.autoDone) {
        let r = e(),
          i = m(),
          a = _();
        if (!r || !i || !a || a.readyState < 1) return;
        ((this.autoDone = n), t() === `normal` && !document.fullscreenElement && i.click());
        return;
      }
      if (!this.settings.wide || this.settings.autoWeb || n === this.wideDone) return;
      let r = g();
      r && e() && ((this.wideDone = n), t() === `normal` && !document.fullscreenElement && r.click());
    });
    let v = (e) => {
      let t = e.target;
      t instanceof Element &&
        typeof t.paused == `boolean` &&
        t.closest(`.bpx-player-container, #bilibili-player`) &&
        this.bg.hold(`play`, !t.paused && !t.ended);
    };
    for (let e of [`play`, `playing`, `pause`, `ended`, `emptied`]) document.addEventListener(e, v, !0);
    let y = 0;
    (addEventListener(
      `scroll`,
      () => {
        (y || this.bg.hold(`scroll`, !0),
          clearTimeout(y),
          (y = window.setTimeout(() => {
            ((y = 0), this.bg.hold(`scroll`, !1));
          }, 160)));
      },
      { passive: !0 },
    ),
      document.addEventListener(`fullscreenchange`, () => r()),
      r());
  }
};
// Share the toolbar's list response. Bilibili recycles rows as the playlist scrolls.
function createLaterDurations() {
  const times = new Map();
  let list;
  function paint() {
    if (!list) return;
    for (const row of list.querySelectorAll(".action-list-item-wrap")) {
      const cover = row.querySelector(".main > .cover");
      if (!cover) continue;
      const time = cover.closest(".invalid-list-item-inner") ? null : times.get(row.dataset.key);
      if (!time) cover.removeAttribute("data-biliglade-duration");
      else if (cover.dataset.biligladeDuration !== time) cover.dataset.biligladeDuration = time;
    }
  }
  const observer = new MutationObserver(paint);
  function attach() {
    if (list?.isConnected) return;
    observer.disconnect();
    list = document.querySelector(".action-list-content");
    if (!list) return;
    observer.observe(list, { childList: true, subtree: true, attributeFilter: ["data-key"] });
    paint();
  }
  function update(items) {
    times.clear();
    for (const { bvid, duration } of items ?? []) {
      const seconds = Math.floor(duration);
      if (bvid && Number.isFinite(seconds) && seconds > 0) times.set(bvid, formatDuration(seconds));
    }
    if (list?.isConnected) paint();
    else attach();
  }
  return { attach, update };
}
function z(laterDurations) {
  let e = ``,
    d = 0,
    v = 0,
    f = !0,
    p = () => {
      (window.clearTimeout(d),
        (d = window.setTimeout(() => {
          Date.now() - v < 3000 || ((v = Date.now()), dispatchEvent(new Event(`biliglade:later-changed`)));
        }, 600)));
    },
    m = null,
    g = () => {
      let t = document.querySelector(`.video-pod`);
      if (t) {
        t.__mgLater ||
          ((t.__mgLater = !0), new MutationObserver(p).observe(t, { childList: !0, subtree: !0 }));
        return;
      }
      !m &&
        document.body &&
        /^\/list\//.test(location.pathname) &&
        ((m = new MutationObserver((e) => {
          for (let t of e)
            for (let n of t.removedNodes) {
              let r = n.nodeType === 1 ? n : null;
              if (r && (r.matches(`a[href*="bvid"]`) || r.querySelector(`a[href*="bvid"]`))) return void p();
            }
        })),
        m.observe(document.body, { childList: !0, subtree: !0 }));
    };
  h(
    2e3,
    () => {
      g();
      laterDurations?.attach();
      let t = document.querySelector(`.video-pod__header .amt`),
        n = t?.textContent ?? ``;
      if (n === e) return;
      e = n;
      let r = n.match(/(\d+)\s*\/\s*(\d+)/),
        i = t?.closest(`.video-pod__header`);
      (i &&
        (r
          ? i.style.setProperty(`--pod-p`, String(Math.min(1, +r[1] / Math.max(1, +r[2]))))
          : i.style.removeProperty(`--pod-p`)),
        f ? (f = !1) : p());
    },
    { immediate: !0 },
  );
}
export { R as WatchSkin };
