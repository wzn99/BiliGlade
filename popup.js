(function () {
  var e = [`search`, `refresh`, `author`, `views`, `danmaku`, `ago`, `dur`, `reason`],
    t = [`hero`, `toolbar`, `feed`, `footer`];
  function n(e) {
    let n = [],
      r = (e) => {
        if (typeof e != `string`) return;
        let r = e;
        t.includes(r) && !n.includes(r) && n.push(r);
      };
    return (Array.isArray(e) && e.forEach(r), t.forEach(r), n);
  }
  var r = {
    enabled: !0,
    theme: `auto`,
    palette: `classic`,
    hoverPreview: !0,
    recordSearchHistory: true,
    summaryEnabled: !0,
    hideDanmakuList: !0, hideWatchRecommendations: false,
    watch: !0,
    autoWeb: !1,
    webScroll: !0,
    speedKeys: !0,
    replyTree: !0,
    cols: 5,
    homeHide: [],
    titleFont: `serif`,
    monoNum: !0,
    headHide: [],
    headOrder: [],
    zoom: 100,
    cmdK: !0,
    cdn: ``,
    bodyFont: ``,
    reduceMotion: !1,
    wide: !1,
    hideAds: !0,
    showFeedHot: !1,
    msgRemind: !0,
    homeOrder: [...t],
    appFeed: !1,
    rerank: !1,
    filters: { keywords: [], ups: [], minViews: 0, minDuration: 0 },
    bg: { mode: `random`, shader: `ridge`, intensity: 0.6 },
  };
  function i(e) {
    return typeof e == `string`
      ? e
          .replace(/[^\p{L}\p{N} ._-]/gu, ``)
          .replace(/\s+/g, ` `)
          .trim()
          .slice(0, 64)
      : ``;
  }
  function a(e) {
    let t = typeof e == `string` ? e.trim().toLowerCase() : ``;
    return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(bilivideo\.com|bilivideo\.cn|akamaized\.net)$/.test(t) ? t : ``;
  }
  function o(e) {
    return Array.isArray(e)
      ? [
          ...new Set(
            e
              .filter((e) => typeof e == `string` && e.length <= 16)
              .map((key) => (key === `动态` ? `关注` : key)),
          ),
        ].slice(0, 20)
      : [];
  }
  var s = `biliglade:settings`;
  function c(t) {
    let { weather, intro, idDrag, ...s } = t ?? {};
    return {
      ...r,
      ...s,
      filters: { ...r.filters, ...(s.filters ?? {}) },
      bg: { ...r.bg, ...(s.bg ?? {}) },
      homeHide: Array.isArray(s.homeHide) ? e.filter((e) => s.homeHide.includes(e)) : [],
      titleFont: s.titleFont === `sans` ? `sans` : `serif`,
      monoNum: s.monoNum !== !1,
      headHide: o(s.headHide),
      headOrder: o(s.headOrder),
      zoom: s.zoom === 110 || s.zoom === 120 ? s.zoom : 100,
      cmdK: s.cmdK !== !1,
      cdn: a(s.cdn),
      bodyFont: i(s.bodyFont),
      reduceMotion: s.reduceMotion === !0,
      wide: s.wide === !0,
      hideAds: s.hideAds !== !1,
      showFeedHot: s.showFeedHot === !0,
      msgRemind: s.msgRemind !== !1,
      homeOrder: n(s.homeOrder),
      appFeed: s.appFeed === !0,
      rerank: s.rerank === !0,
      palette: `classic`,
    };
  }
  async function l() {
    return c((await chrome.storage.local.get(s))[s]);
  }
  async function u(e) {
    let t = c({ ...(await l()), ...e });
    return (await chrome.storage.local.set({ [s]: t }), t);
  }
  var d = (e) => document.querySelector(e);
  function f(e) {
    (d(`#enabled`).setAttribute(`aria-checked`, String(e.enabled)),
      d(`#watch`).setAttribute(`aria-checked`, String(e.watch)),
      document
        .querySelectorAll(`#theme button`)
        .forEach((t) => t.setAttribute(`aria-pressed`, String(t.dataset.v === e.theme))));
  }
  (async () => {
    d(`#ver`).textContent = chrome.runtime.getManifest().version;
    let e = await l();
    (f(e),
      d(`#enabled`).addEventListener(`click`, async () => {
        ((e = await u({ enabled: !e.enabled })), f(e));
      }),
      d(`#watch`).addEventListener(`click`, async () => {
        ((e = await u({ watch: !e.watch })), f(e));
      }),
      d(`#theme`).addEventListener(`click`, async (t) => {
        let n = t.target.closest(`button`)?.dataset.v;
        n && ((e = await u({ theme: n })), f(e));
      }));
  })();
})();
