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
  function u(e) {
    let change = (t, n) => {
      n === `local` && t[s] && e(c(t[s].newValue), c(t[s].oldValue));
    };
    chrome.storage.onChanged.addListener(change);
    return () => chrome.storage.onChanged.removeListener(change);
  }
  var d = new Set(),
    f = 0,
    p = 1 / 0,
    m = !1,
    h = (e) => !e.dead && (e.hidden || !document.hidden);
  function g() {
    let e = 1 / 0;
    for (let t of d) h(t) && t.due < e && (e = t.due);
    (e === p && f) ||
      (clearTimeout(f),
      (f = 0),
      (p = e),
      e !== 1 / 0 && (f = window.setTimeout(ee, Math.max(0, e - performance.now()))));
  }
  function ee() {
    ((f = 0), (p = 1 / 0));
    let e = performance.now();
    for (let t of [...d]) {
      if (!h(t)) continue;
      let n = Math.max(60, t.ms / 10);
      if (!(t.due - e > n)) {
        t.due = e + t.ms;
        try {
          t.fn();
        } catch (e) {
          console.error(`[BiliGlade] task`, e);
        }
      }
    }
    g();
  }
  function te() {
    m ||
      ((m = !0),
      document.addEventListener(`visibilitychange`, () => {
        if (!document.hidden) {
          let e = performance.now();
          for (let t of d) t.due < e && (t.due = e);
        }
        g();
      }));
  }
  function ne(e, t, n = {}) {
    te();
    let r = { ms: e, fn: t, due: performance.now() + (n.immediate ? 0 : e), hidden: !!n.hidden, dead: !1 };
    return (
      d.add(r),
      g(),
      () => {
        ((r.dead = !0), d.delete(r), g());
      }
    );
  }
  var _ = 15e3,
    v = (e) => {
      try {
        chrome.runtime.sendMessage(e).catch(() => {});
      } catch {}
    };
  function re() {
    if (document.getElementById(`biliglade-fonts`)) return;
    let e = (e) => chrome.runtime.getURL(`fonts/${e}`),
      t = (t, n, r, i = `normal`, a = ``) =>
        `@font-face{font-family:"${t}";src:url("${e(n)}") format("woff2");font-weight:${r};font-style:${i};font-display:swap${a}}`,
      n = document.createElement(`style`);
    ((n.id = `biliglade-fonts`),
      (n.textContent = [
        t(`Geist`, `Geist.woff2`, `100 900`),
        t(`Geist Mono`, `GeistMono.woff2`, `100 900`),
        t(`BiliGlade Grotesk`, `BiliGladeGrotesk.woff2`, `400`),
        t(
          `Instrument Serif`,
          `InstrumentSerif.woff2`,
          `400`,
          `normal`,
          `;size-adjust:112%;unicode-range:U+0020-002F,U+003A-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215`,
        ),
        t(
          `Instrument Serif`,
          `InstrumentSerif-Italic.woff2`,
          `400`,
          `italic`,
          `;size-adjust:112%;unicode-range:U+0020-002F,U+003A-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215`,
        ),
      ].join(``)));
    let r = document.createElement(`link`);
    ((r.id = `biliglade-fonts-sc`),
      (r.rel = `stylesheet`),
      (r.href = e(`biliglade-sc.css`)),
      (document.head ?? document.documentElement).append(n, r));
  }
  var b = `biliglade:native-guard`;
  function x() {
    try {
      return localStorage.getItem(b) !== `0`;
    } catch {
      return !0;
    }
  }
  function S(e) {
    try {
      localStorage.setItem(b, e ? `1` : `0`);
    } catch {}
  }
  var C = (e) => {
    if (e instanceof HTMLScriptElement) {
      if (e.type === `application/json` || e.type === `application/ld+json`) return;
      ((e.type = `javascript/biliglade-blocked`), e.remove());
    } else
      e instanceof HTMLLinkElement &&
      /^(modulepreload|preload|prefetch)$/i.test(e.rel) &&
      (e.as === `script` || e.rel === `modulepreload`)
        ? e.remove()
        : e instanceof HTMLIFrameElement && ((e.src = `about:blank`), e.remove());
  };
  function w() {
    if (!x()) return () => {};
    document.querySelectorAll(`script, link, iframe`).forEach(C);
    let e = new MutationObserver((e) => {
      for (let t of e)
        for (let e of t.addedNodes)
          (C(e),
            e instanceof Element &&
              e.firstElementChild &&
              e.querySelectorAll(`script, link, iframe`).forEach(C));
    });
    return (e.observe(document, { childList: !0, subtree: !0 }), () => e.disconnect());
  }
  var ie = `html.biliglade-skin{--shadow-rgb:24 22 20;--hair:1px;--ring:0 0 0 var(--hair) #0000000f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .05), 0 2px 2px rgb(var(--shadow-rgb) / .04), 0 5px 3px rgb(var(--shadow-rgb) / .03), 0 8px 3px rgb(var(--shadow-rgb) / .01);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .06), 0 7px 7px rgb(var(--shadow-rgb) / .05), 0 16px 9px rgb(var(--shadow-rgb) / .03), 0 29px 11px rgb(var(--shadow-rgb) / .01);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .08), 0 14px 14px rgb(var(--shadow-rgb) / .07), 0 32px 19px rgb(var(--shadow-rgb) / .04), 0 57px 22px rgb(var(--shadow-rgb) / .01);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .12), 0 27px 25px rgb(var(--shadow-rgb) / .1), 0 60px 34px rgb(var(--shadow-rgb) / .06), 0 106px 41px rgb(var(--shadow-rgb) / .02)}html.biliglade-skin[data-biliglade-theme=dark]{--shadow-rgb:0 0 0;--ring:0 0 0 var(--hair) #ffffff1f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .13), 0 2px 2px rgb(var(--shadow-rgb) / .11), 0 5px 3px rgb(var(--shadow-rgb) / .07), 0 8px 3px rgb(var(--shadow-rgb) / .02);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .15), 0 7px 7px rgb(var(--shadow-rgb) / .13), 0 16px 9px rgb(var(--shadow-rgb) / .08), 0 29px 11px rgb(var(--shadow-rgb) / .02);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .2), 0 14px 14px rgb(var(--shadow-rgb) / .18), 0 32px 19px rgb(var(--shadow-rgb) / .1), 0 57px 22px rgb(var(--shadow-rgb) / .03);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .31), 0 27px 25px rgb(var(--shadow-rgb) / .27), 0 60px 34px rgb(var(--shadow-rgb) / .16), 0 106px 41px rgb(var(--shadow-rgb) / .05), 0 166px 45px rgb(var(--shadow-rgb) / .01)}@media (resolution>=2x){html.biliglade-skin{--hair:.5px}}html.biliglade-skin{--m-canvas:#f5f4f1;--m-surface:#fff;--m-ink:#17181a;--m-muted:#5f6167;--m-faint:#66686d;--m-line:#17181a17;--m-chip:#17181a0d;--m-accent:#00aeec;--m-serif:var(--biliglade-title,"Instrument Serif", "BiliGlade Serif SC", "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif);--m-mono:var(--biliglade-mono,"Geist Mono", "BiliGlade Sans SC", ui-monospace, SFMono-Regular, Menlo, monospace);--m-sans:var(--biliglade-sans,"Geist", "BiliGlade Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif);--m-radius:16px;--bg1:#fff;--bg2:#f5f4f1;--bg3:#efeeea;--bg1_float:#fff;--bg2_float:#f1f0ec;--text1:#17181a;--text2:#55575c;--text3:#66686d;--text4:#c4c5c8;--text_link:#0089c0;--text_hover:#6f7177;--text_active:#55575c;--line_light:#ecebe7;--line_regular:#e3e2dd;--line_bold:#cfcdc8;--line_border:#cfcdc8;--graph_white:#fff;--graph_bg_thin:#f5f4f1;--graph_bg_regular:#efeeea;--graph_bg_thick:#e3e2dd;--graph_weak:#cfcdc8;--graph_medium:#8d8f94;--graph_icon:#55575c;--brand_blue:#00aeec;--brand_blue_thin:#e3f5fc;background:var(--m-canvas)!important}html.biliglade-skin[data-biliglade-theme=dark]{--m-canvas:#111112;--m-surface:#1a1a1c;--m-ink:#ededee;--m-muted:#b0b1b6;--m-faint:#8a8b90;--m-line:#ffffff14;--m-chip:#ffffff0f;--bg1:#1a1a1c;--bg2:#111112;--bg3:#232326;--bg1_float:#1f1f22;--bg2_float:#2a2a2d;--text1:#ededee;--text2:#b4b5b9;--text3:#9a9ba0;--text4:#55565a;--text_link:#4cc3f0;--text_hover:#c9cacd;--text_active:#b4b5b9;--line_light:#222225;--line_regular:#2c2c30;--line_bold:#3a3a3f;--line_border:#3a3a3f;--graph_white:#1a1a1c;--graph_bg_thin:#18181a;--graph_bg_regular:#232326;--graph_bg_thick:#2c2c30;--graph_weak:#3a3a3f;--graph_medium:#85868b;--graph_icon:#a0a1a6;--brand_blue_thin:#0c2c38;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}html.biliglade-skin body{color:var(--m-ink);background:var(--m-canvas)!important}html.biliglade-skin #biliMainHeader,html.biliglade-skin .bili-header.fixed-header{display:none!important}#biliglade-watch-top{z-index:10000;height:72px;position:fixed;top:0;left:0;right:0}#biliglade-watch-top[hidden]{display:none!important}html.biliglade-watch .video-container-v1,html.biliglade-watch .playlist-container{padding-top:96px!important}html.biliglade-watch .video-info-container{margin-bottom:20px;height:auto!important;padding-top:0!important}html.biliglade-watch .video-info-title{margin-bottom:10px;height:auto!important}html.biliglade-watch .video-info-container .video-info-title-inner{overflow:visible!important}html.biliglade-watch .video-info-container .video-info-title-inner.hide,html.biliglade-watch .video-info-container .video-info-detail-content.hide{visibility:visible!important}html.biliglade-watch h1.video-title,html.biliglade-watch .video-info-title .video-title,html.biliglade-watch .video-info-container .video-info-title-inner .video-title{letter-spacing:.01em;font:600 24px/1.38 var(--m-serif)!important;color:var(--m-ink)!important;white-space:normal!important;-webkit-line-clamp:unset!important;height:auto!important;max-height:none!important;overflow:visible!important;flex:1 1 auto!important;min-width:0!important;max-width:100%!important;margin-right:0!important;overflow-wrap:anywhere}html.biliglade-watch .video-info-container .video-info-title-inner .video-title .video-title-href{display:inline!important;color:inherit!important;font:inherit!important;white-space:normal!important;overflow:visible!important;text-overflow:unset!important;max-width:none!important;overflow-wrap:anywhere}html.biliglade-watch .video-info-container .video-info-title-inner .video-title .video-title-href:hover{color:var(--m-accent)!important}html.biliglade-watch .video-info-container .video-info-meta .video-info-detail-content-overflow{margin-right:0!important}html.biliglade-watch .video-info-container .show-more,html.biliglade-watch .video-info-container .overflow-panel{display:none!important}html.biliglade-watch .video-info-detail,html.biliglade-watch .video-info-detail-list,html.biliglade-watch .video-info-detail .item,html.biliglade-watch .pubdate-ip-text{letter-spacing:.02em;font-family:var(--m-mono)!important;color:var(--m-muted)!important;font-size:12px!important}html.biliglade-watch .video-info-detail svg,html.biliglade-watch .video-info-detail .icon{fill:currentColor;color:var(--m-muted)!important}html.biliglade-watch #playerWrap,html.biliglade-watch #bilibili-player-placeholder,html.biliglade-watch #bilibili-player-placeholder-top,html.biliglade-watch #bilibili-player-placeholder-bottom{border-radius:var(--m-radius);background:0 0!important}html.biliglade-watch #app.app-v1,html.biliglade-watch #app{background:0 0!important}html.biliglade-watch .bpx-player-container[data-screen=normal],html.biliglade-watch .bpx-player-container[data-screen=wide]{border-radius:var(--m-radius)!important;box-shadow:var(--sh-md)!important;background:0 0!important}html.biliglade-watch .bpx-player-container[data-screen=normal] .bpx-player-video-area,html.biliglade-watch .bpx-player-container[data-screen=wide] .bpx-player-video-area{border-radius:var(--m-radius) var(--m-radius) 0 0;isolation:isolate;overflow:hidden}html.biliglade-watch .bpx-player-container[data-screen=normal] .bpx-player-primary-area,html.biliglade-watch .bpx-player-container[data-screen=wide] .bpx-player-primary-area{border-radius:var(--m-radius);background:0 0!important}html.biliglade-watch .bpx-player-sending-area{border-radius:0 0 var(--m-radius) var(--m-radius);background:var(--m-surface)!important}html.biliglade-watch .bpx-player-sending-area .bpx-player-sending-bar{border-radius:0 0 var(--m-radius) var(--m-radius)!important;background:0 0!important}html.biliglade-watch .video-toolbar-container{border-bottom:0!important;padding:20px 0 6px!important}html.biliglade-watch .video-toolbar-left-main{gap:10px}html.biliglade-watch .toolbar-left-item-wrap{margin-right:10px!important}html.biliglade-watch .video-toolbar-left-item{background:var(--m-surface);height:38px;box-shadow:var(--ring), var(--sh-xs);border-radius:999px;transition:background .2s,color .2s,box-shadow .25s,transform .25s;color:var(--m-muted)!important;border:0!important;width:auto!important;padding:0 16px!important}html.biliglade-watch .video-toolbar-left-item:hover{box-shadow:var(--ring), var(--sh-sm);transform:translateY(-1px);color:var(--m-ink)!important}html.biliglade-watch .video-toolbar-left-item.on{box-shadow:0 0 0 var(--hair) color-mix(in srgb, var(--m-accent) 40%, transparent), var(--sh-xs);background:color-mix(in srgb, var(--m-accent) 8%, var(--m-surface));color:var(--m-accent)!important}html.biliglade-watch .video-toolbar-left-item .video-toolbar-item-text{font-family:var(--m-mono);font-size:13px!important}html.biliglade-watch .video-desc-container,html.biliglade-watch #commentapp{background:var(--m-surface);border-radius:var(--m-radius);box-shadow:var(--ring), var(--sh-sm);border:0!important}html.biliglade-watch .video-desc-container{margin:16px 0 0!important;padding:16px 20px!important}html.biliglade-watch .basic-desc-info,html.biliglade-watch .desc-info-text{color:var(--text2)!important;font-size:14px!important;line-height:1.75!important}html.biliglade-watch .video-tag-container{border-bottom:0!important;margin:0!important;padding:16px 0 6px!important}html.biliglade-watch .video-tag-container .tag-panel .tag{background:0 0!important;border:0!important;height:auto!important;margin:0 10px 10px 0!important;padding:0!important}html.biliglade-watch .tag-link{background:var(--m-chip)!important;color:var(--m-muted)!important;border-radius:999px!important;height:30px!important;padding:0 16px!important;line-height:30px!important}html.biliglade-watch .tag-link:hover{color:var(--m-accent)!important}html.biliglade-watch #commentapp{margin-top:20px;padding:24px}html.biliglade-skin #commentapp,html.biliglade-skin bili-comments{--bili-font-family:var(--m-sans);--bili-comments-font-size-content:14px;--bili-comments-line-height-content:24px;--bili-rich-text-font-size:14px;--bili-rich-text-line-height:24px;--brt-font-size:14px;--brt-line-height:24px;--bili-comments-font-size-name:13px;--bili-comments-font-size-title:20px;--bili-comments-font-size-count:13px;--bili-comments-font-size-sort:13px;--bili-comment-textarea-font-size:14px}html.biliglade-watch .up-panel-container{background:var(--m-surface);border:1px solid var(--m-line);border-radius:var(--m-radius);margin-bottom:16px;padding:16px;height:auto!important}html.biliglade-watch .up-info-container{margin:0!important}html.biliglade-watch .up-detail-top .up-name{color:var(--m-ink)!important;font-weight:600!important}html.biliglade-watch .up-avatar-wrap .bili-avatar{box-shadow:0 0 0 1px var(--m-line);border-radius:50%}html.biliglade-watch .follow-btn,html.biliglade-watch .follow-btn-inner{border-radius:999px!important}html.biliglade-watch .follow-btn.following,html.biliglade-watch .follow-btn.following .follow-btn-inner{background:var(--m-chip)!important;color:var(--m-muted)!important}html.biliglade-watch .charge-btn,html.biliglade-watch .old-charge-btn{border-radius:999px!important}html.biliglade-watch #danmukuBox .bui-collapse-wrap,html.biliglade-watch .bui-collapse-wrap{overflow:hidden;border-radius:var(--m-radius)!important;border:1px solid var(--m-line)!important;background:var(--m-surface)!important;box-shadow:none!important}html.biliglade-watch #danmukuBox .bui-collapse-header{box-shadow:none!important;background:0 0!important;border:0!important;border-radius:0!important}html.biliglade-watch #danmukuBox .bui-collapse-body{border:0!important;border-top:1px solid var(--m-line)!important;background:0 0!important}html.biliglade-watch #danmukuBox{margin-bottom:16px!important}html.biliglade-watch #danmukuBox,html.biliglade-watch #danmukuBox :has(.bui-collapse-wrap){border-radius:var(--m-radius)!important;box-shadow:none!important;background:0 0!important}html.biliglade-watch .video-pod,html.biliglade-watch .base-video-sections-v1,html.biliglade-watch .multi-page-v1{background:var(--m-surface)!important;border:1px solid var(--m-line)!important;border-radius:var(--m-radius)!important}html.biliglade-watch .recommend-list-v1 .rec-title,html.biliglade-watch .next-play .rec-title{letter-spacing:.04em;font:600 16px/1 var(--m-serif)!important;color:var(--m-ink)!important}html.biliglade-watch .video-page-card-small{margin-bottom:4px!important}html.biliglade-watch .video-page-card-small .card-box{border-radius:14px;margin:0 -8px;transition:background .2s;padding:8px!important}html.biliglade-watch .video-page-card-small .card-box:hover{background:var(--m-surface);box-shadow:0 0 0 1px var(--m-line)}html.biliglade-watch .video-page-card-small .pic-box{clip-path:inset(0 round 10px);isolation:isolate;overflow:hidden;background:var(--m-line)!important;border-radius:10px!important}html.biliglade-watch .video-page-card-small .pic-box .pic,html.biliglade-watch .video-page-card-small .pic-box .b-img,html.biliglade-watch .video-page-card-small .pic-box .v-recommend-inline-player{border-radius:inherit!important;background:0 0!important}html.biliglade-watch .video-page-card-small .pic-box .v-recommend-inline-player{width:100%!important;height:100%!important;inset:0!important;overflow:hidden!important}html.biliglade-watch .video-page-card-small .pic-box .v-recommend-inline-player *{border-radius:0!important}html.biliglade-watch .video-page-card-small .pic-box img,html.biliglade-watch .video-page-card-small .pic-box video,html.biliglade-watch .video-page-card-small .pic-box canvas{object-fit:cover!important;width:100%!important;height:100%!important}html.biliglade-watch .video-page-card-small .pic-box .v-recommend-inline-player>div{width:100%!important;height:100%!important}html.biliglade-watch .video-page-card-small .pic-box img{transition:transform .5s cubic-bezier(.2,.8,.2,1)}html.biliglade-watch .video-page-card-small .card-box:hover .pic-box img{transform:scale(1.05)}html.biliglade-watch .video-page-card-small .duration{font-family:var(--m-mono)!important;background:#0000009e!important;border-radius:6px!important;padding:2px 6px!important}html.biliglade-watch .video-page-card-small .title{color:var(--m-ink)!important;font-size:14px!important;font-weight:500!important;line-height:1.45!important}html.biliglade-watch .video-page-card-small .card-box:hover .title{color:var(--m-accent)!important}html.biliglade-watch .video-page-card-small .upname,html.biliglade-watch .video-page-card-small .playinfo,html.biliglade-watch .video-page-card-small .name,html.biliglade-watch .video-page-card-small .upname a{color:var(--m-muted)!important;opacity:1!important;font-size:12px!important;line-height:18px!important}html.biliglade-watch .video-page-card-small .upname .name{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}html.biliglade-watch .video-page-card-small .upname svg,html.biliglade-watch .video-page-card-small .upname-icon,html.biliglade-watch .video-page-card-small .playinfo svg{color:var(--m-muted)!important;fill:currentColor!important;opacity:1!important}html.biliglade-watch .video-page-card-small .playinfo{font-family:var(--m-mono)}html.biliglade-watch .next-play{border-bottom:1px solid var(--m-line);margin-bottom:16px;padding-bottom:10px}html.biliglade-watch .rec-footer{border:1px solid var(--m-line);margin-top:8px;background:var(--m-surface)!important;height:38px!important;color:var(--m-muted)!important;border-radius:999px!important;line-height:38px!important}html.biliglade-watch .rec-footer:hover{color:var(--m-ink)!important}html.biliglade-watch .fixed-sidenav-storage-item{background:var(--m-surface)!important;border:1px solid var(--m-line)!important;color:var(--m-muted)!important;border-radius:12px!important}html.biliglade-watch{scrollbar-width:thin;scrollbar-color:color-mix(in srgb, var(--m-ink) 22%, transparent) transparent}html.biliglade-skin.biliglade-wide .right-container{padding-top:var(--m-wide-pad,0px)!important}html.biliglade-triple .toolbar-left-item-wrap>:not(.video-toolbar-left-item):not(.van-popover):not(.van-popper),html.biliglade-triple .video-like>:not(svg):not(.video-toolbar-item-text),html.biliglade-triple .video-coin>:not(svg):not(.video-toolbar-item-text),html.biliglade-triple .video-fav>:not(svg):not(.video-toolbar-item-text){display:none!important}html.biliglade-triple .video-toolbar-left-item{position:relative;overflow:visible!important}html.biliglade-triple .video-toolbar-left-item .video-toolbar-item-icon{transition:color .25s,transform .25s}html.biliglade-triple .mt-ring{pointer-events:none;width:calc(100% + 2px);height:calc(100% + 2px);position:absolute;inset:-1px;overflow:visible;display:block!important}html.biliglade-triple .mt-ring rect{fill:none;stroke:var(--m-accent);stroke-width:2px;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100px;stroke-opacity:0;filter:drop-shadow(0 0 4px color-mix(in srgb, var(--m-accent) 55%, transparent))}html.biliglade-triple .video-toolbar-left-item.mt-charge{color:var(--m-accent)!important}html.biliglade-triple .video-toolbar-left-item.mt-charge .video-toolbar-item-icon{transform:scale(1.06)}html.biliglade-triple .video-toolbar-left-item.mt-done{color:var(--m-accent)!important;box-shadow:0 0 0 1px var(--m-accent), var(--sh-xs)!important;background:color-mix(in srgb, var(--m-accent) 10%, var(--m-surface))!important}.mt-spark{z-index:100000;pointer-events:none;background:var(--m-accent,#00aeec);width:5px;height:5px;box-shadow:0 0 8px var(--m-accent,#00aeec);border-radius:50%;margin:-2.5px 0 0 -2.5px;position:fixed}.mt-spark.mt-line{border-radius:2px;width:10px;height:2px;margin:-1px 0 0 -4px}.mt-tag{z-index:100000;pointer-events:none;white-space:nowrap;background:var(--m-ink,#18191c);color:var(--m-canvas,#fff);box-shadow:var(--sh-md);border-radius:999px;align-items:baseline;gap:8px;padding:6px 12px;display:flex;position:fixed}.mt-tag b{font:400 16px/1 var(--m-serif);letter-spacing:.08em}.mt-tag span{font:500 10px/1 var(--m-mono);letter-spacing:.2em;color:var(--m-accent,#00aeec)}@media (prefers-reduced-motion:reduce){html.biliglade-triple .mt-ring rect{filter:none}}html.biliglade-watch .video-info-container .video-info-title~* :is(.item,.item *,.video-argue,.video-argue *,.copyright,.copyright *){color:var(--m-muted)!important;font-size:12px!important}html.biliglade-watch .video-info-container .video-info-title~* .item :is(svg,.icon){color:var(--m-muted)!important}html.biliglade-skin[data-biliglade-theme=dark].biliglade-watch .video-info-container .video-info-title~*{text-shadow:0 1px 2px #00000073}html.biliglade-watch .video-info-meta{margin-top:2px}html.biliglade-watch .video-info-meta>.video-info-detail-list,html.biliglade-watch .video-info-detail-list.video-info-detail-content{border:1px solid var(--m-line);border-radius:999px;flex-wrap:wrap;align-items:center;max-width:100%;padding:0 4px;box-shadow:0 1px 2px #0000000a;background:color-mix(in srgb, var(--m-surface) 78%, transparent)!important;flex:0 auto!important;gap:0!important;width:fit-content!important;height:auto!important;display:inline-flex!important}html.biliglade-watch .video-info-detail-list>.item{white-space:nowrap;align-items:center;gap:6px;height:28px;line-height:28px;position:relative;margin:0!important;padding:0 12px!important;display:inline-flex!important}html.biliglade-watch .video-info-detail-list>.item+.item:before{content:"";background:var(--m-line);width:1px;position:absolute;top:8px;bottom:8px;left:0}html.biliglade-watch .video-info-detail-list>.item :is(.view-text,.dm-text,.pubdate-ip-text){letter-spacing:.02em;font-family:var(--m-mono)!important;color:var(--m-ink)!important;font-size:12px!important}html.biliglade-watch .video-info-detail-list>.item :is(.copyright-text,.video-argue-text){color:var(--m-muted)!important;font-size:12px!important}html.biliglade-watch .video-info-detail-list>.item svg{flex:none;width:16px!important;height:16px!important;color:var(--m-muted)!important;margin:0!important}html.biliglade-watch .video-info-detail-list>.item svg :is(path,circle,rect){fill:currentColor!important}html.biliglade-skin[data-biliglade-theme=dark].biliglade-watch .video-info-container .video-info-detail-list,html.biliglade-skin[data-biliglade-theme=dark].biliglade-watch .video-info-container .video-info-detail-list *{text-shadow:none!important}html.biliglade-watch .up-panel-container{box-shadow:0 1px 2px #0000000a;height:auto!important;padding:16px!important}html.biliglade-watch .up-info-container{grid-template-columns:56px minmax(0,1fr);align-items:start;column-gap:12px;height:auto!important;display:grid!important}html.biliglade-watch .up-info--left{place-items:center;display:grid;width:56px!important;height:56px!important;margin:0!important}html.biliglade-watch .up-info--left .up-avatar-wrap{transform-origin:50%;flex:none;transform:scale(.7)}html.biliglade-watch .up-info--right{min-width:0;margin:0!important;display:contents!important}html.biliglade-watch .up-info__detail{grid-column:2;min-width:0;padding-top:2px}html.biliglade-watch .up-detail-top{align-items:center;gap:8px;height:auto!important;line-height:22px!important;display:flex!important}html.biliglade-watch .up-detail-top .up-name{text-overflow:ellipsis;white-space:nowrap;flex:0 auto;min-width:0;overflow:hidden;max-width:none!important;margin:0!important;font-size:16px!important;line-height:22px!important}html.biliglade-watch .up-detail-top .send-msg{background:var(--m-chip);border-radius:8px;flex:none;align-items:center;gap:4px;height:24px;padding:0 8px;transition:background .15s,color .15s;color:var(--m-muted)!important;margin-left:auto!important;font-size:12px!important;display:inline-flex!important}html.biliglade-watch .up-detail-top .send-msg:hover{background:color-mix(in srgb, var(--m-ink) 10%, transparent);color:var(--m-ink)!important}html.biliglade-watch .up-detail-top .send-msg i{font-size:14px}html.biliglade-watch .up-description{-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;color:var(--m-muted)!important;white-space:normal!important;height:auto!important;margin-top:4px!important;font-size:12px!important;line-height:18px!important;display:-webkit-box!important}html.biliglade-watch .up-info__btn-panel{border-top:1px solid var(--m-line);grid-column:1/-1;padding-top:14px;margin:14px 0 0!important}html.biliglade-watch .upinfo-btn-panel{gap:8px;width:100%!important;margin:0!important;display:flex!important}html.biliglade-watch .upinfo-btn-panel>.default-btn:empty{display:none!important}html.biliglade-watch .upinfo-btn-panel>.default-btn{flex:1 1 0;justify-content:center;align-items:center;min-width:0;border-radius:10px!important;width:auto!important;max-width:none!important;height:34px!important;margin:0!important;font-size:13px!important;line-height:34px!important;display:flex!important}html.biliglade-watch .upinfo-btn-panel>:is(.new-charge-btn,.charge-btn,.old-charge-btn){flex:none;border:1px solid var(--m-line)!important;color:var(--m-ink)!important;background:0 0!important;padding:0 14px!important}html.biliglade-watch .upinfo-btn-panel>.follow-btn.not-follow,html.biliglade-watch .upinfo-btn-panel>.follow-btn.not-follow .follow-btn-inner{background:var(--m-ink)!important;color:var(--m-canvas)!important;border:0!important}html.biliglade-watch .upinfo-btn-panel>.follow-btn .follow-btn-inner{font-variant-numeric:tabular-nums;align-items:center;gap:6px;display:inline-flex}html.biliglade-watch .upinfo-btn-panel>.follow-btn:not(.not-follow){background:var(--m-chip)!important;color:var(--m-muted)!important}html.biliglade-watch .upinfo-btn-panel>.default-btn{transition:transform .15s var(--ease-out,ease), opacity .15s}html.biliglade-watch .upinfo-btn-panel>.default-btn:active{transform:scale(.97)}html.biliglade-watch #danmukuBox .bui-collapse-header{height:44px!important;padding:0 16px!important;line-height:44px!important}html.biliglade-watch #danmukuBox .bui-collapse-header :is(.danmaku-title,.bui-collapse-title,span){font-weight:600;color:var(--m-ink)!important;font-size:14px!important}html.biliglade-watch .video-pod{box-shadow:0 1px 2px #0000000a;padding:16px 8px 8px!important}html.biliglade-watch .video-pod__header{border-bottom:1px solid var(--m-line);position:relative;margin:0!important;padding:0 8px 12px!important}html.biliglade-watch .video-pod__header .header-top{align-items:center;height:24px;display:flex!important}html.biliglade-watch .video-pod__header .header-top .left{align-items:center;gap:8px;display:flex!important}html.biliglade-watch .video-pod__header .title{color:var(--m-ink)!important;font-size:14px!important;font-weight:600!important}html.biliglade-watch .video-pod__header .amt{background:var(--m-chip);letter-spacing:.04em;border-radius:999px;padding:2px 8px;font-family:var(--m-mono)!important;color:var(--m-muted)!important;font-size:11px!important}html.biliglade-watch .video-pod__header .view-mode{color:var(--m-muted)!important;margin-left:2px!important}html.biliglade-watch .video-pod__header:after{content:"";background:linear-gradient(90deg, var(--m-accent) calc(var(--pod-p,0) * 100%), transparent 0);border-radius:2px;height:2px;transition:background-size .3s;position:absolute;bottom:-1px;left:8px;right:8px}html.biliglade-watch .video-pod__body{margin:8px 0 0!important}html.biliglade-watch .video-pod__list{counter-reset:pod;scrollbar-width:thin;margin:0!important;padding:0!important}html.biliglade-watch .video-pod__list .simple-base-item{counter-increment:pod;cursor:pointer;border-radius:10px;grid-template-columns:28px minmax(0,1fr) auto;align-items:center;column-gap:4px;transition:background .15s;background:0 0!important;height:36px!important;margin:0 0 2px!important;padding:0 10px 0 8px!important;display:grid!important}html.biliglade-watch .video-pod__list .simple-base-item:before{content:counter(pod, decimal-leading-zero);font:500 11px/1 var(--m-mono);color:var(--m-faint);letter-spacing:.02em}html.biliglade-watch .video-pod__list .simple-base-item:hover{background:var(--m-chip)!important}html.biliglade-watch .video-pod__list .simple-base-item .title{align-items:center;gap:6px;min-width:0;display:flex!important}html.biliglade-watch .video-pod__list .simple-base-item .title-txt{text-overflow:ellipsis;white-space:nowrap;overflow:hidden;color:var(--m-ink)!important;font-size:13px!important}html.biliglade-watch .video-pod__list .simple-base-item .stats{margin:0!important}html.biliglade-watch .video-pod__list .simple-base-item .stat-item{font-family:var(--m-mono)!important;color:var(--m-muted)!important;font-size:11px!important}html.biliglade-watch .video-pod__list .simple-base-item.active{background:color-mix(in srgb, var(--m-accent) 12%, transparent)!important}html.biliglade-watch .video-pod__list .simple-base-item.active:before{color:var(--m-accent);font-weight:600}html.biliglade-watch .video-pod__list .simple-base-item.active .title-txt{font-weight:600;color:var(--m-accent)!important}html.biliglade-watch .video-pod__list .simple-base-item.active .stat-item{color:var(--m-accent)!important}html.biliglade-watch .video-pod__list .simple-base-item .playing-gif{flex:none}html.biliglade-watch .video-pod__list:not(.list) .simple-base-item{height:auto!important;display:flex!important}html.biliglade-watch .video-pod__list:not(.list) .simple-base-item:before{content:none}html.biliglade-skin body{text-autospace:normal;font-variant-numeric:tabular-nums}html.biliglade-skin .video-title,html.biliglade-skin .title-txt{text-wrap:pretty}html.biliglade-watch .bpx-player-sending-area:before{display:none!important}html.biliglade-watch .left-container{isolation:isolate;position:relative}html.biliglade-watch .m-wcard{z-index:-1;pointer-events:none;background:var(--m-surface);box-shadow:var(--ring), var(--sh-sm);border-radius:20px;position:absolute;left:0;right:0}html.biliglade-watch .m-wcard:not(.from-player){margin-top:0}html.biliglade-wcard.biliglade-watch .bpx-player-container[data-screen=normal]{box-shadow:none!important;border-radius:20px 20px 0 0!important}html.biliglade-wcard.biliglade-watch .bpx-player-container[data-screen=normal] .bpx-player-video-area{border-radius:20px 20px 0 0}html.biliglade-wcard.biliglade-watch .bpx-player-sending-area,html.biliglade-wcard.biliglade-watch .bpx-player-sending-area .bpx-player-sending-bar{background:0 0!important;border-radius:0!important}html.biliglade-wcard.biliglade-watch .bpx-player-sending-area{border-bottom:1px solid var(--m-line,#7f7f7f24)}html.biliglade-watch .left-container>.video-toolbar-container,html.biliglade-watch .left-container>.video-desc-container,html.biliglade-watch .left-container>.video-tag-container,html.biliglade-watch .left-container>.video-toolbar-container~.video-desc-container{padding-left:20px!important;padding-right:20px!important}html.biliglade-watch .video-toolbar-container{padding-top:16px!important}html.biliglade-watch .video-desc-container{box-shadow:none!important;background:0 0!important;border-radius:0!important;margin:4px 0 0!important;padding-top:8px!important;padding-bottom:4px!important}html.biliglade-watch .video-tag-container{padding-top:12px!important;padding-bottom:12px!important}html.biliglade-watch .video-toolbar-left-item{background:var(--m-chip)!important;box-shadow:none!important}html.biliglade-watch .video-toolbar-left-item:hover{box-shadow:var(--ring)!important}html.biliglade-watch .video-page-card-small .card-box{align-items:center!important;display:flex!important}html.biliglade-watch .video-page-card-small .pic-box{flex:none;align-self:center!important;margin-top:0!important;margin-bottom:0!important}html.biliglade-watch .video-page-card-small .info{align-self:center}html.biliglade-watch .usercard-wrap{box-shadow:none!important;background:0 0!important;border:0!important}html.biliglade-watch .usercard-wrap .user-card-m-exp{animation:.2s cubic-bezier(.23,1,.32,1) both m-ucard-in;background:var(--m-surface)!important;width:360px!important;color:var(--m-ink)!important;box-shadow:0 0 0 1px var(--m-line), 0 24px 48px -12px #00000038, 0 8px 16px -8px #0000001f!important;border:0!important;border-radius:20px!important;overflow:hidden!important}@keyframes m-ucard-in{0%{opacity:0;transform:translateY(4px)scale(.98)}}html.biliglade-watch .usercard-wrap .bg{-webkit-mask-image:linear-gradient(#000 40%,#0000);mask-image:linear-gradient(#000 40%,#0000);background-position:50%!important;background-size:cover!important;border-radius:0!important;height:96px!important}html.biliglade-watch .usercard-wrap .user-info-wrapper{position:relative;margin-top:-36px!important;padding:0 20px!important}html.biliglade-watch .usercard-wrap .face{box-shadow:0 0 0 3px var(--m-surface);border-radius:50%;margin-bottom:12px;width:56px!important;height:56px!important;display:block!important;position:relative!important;top:auto!important;left:auto!important}html.biliglade-watch .usercard-wrap .face .bili-avatar{width:56px!important;height:56px!important}html.biliglade-watch .usercard-wrap .info{width:auto!important;margin-left:0!important;padding:0!important}html.biliglade-watch .usercard-wrap .user{flex-wrap:wrap;align-items:center;gap:6px;height:auto!important;display:flex!important}html.biliglade-watch .usercard-wrap .user .name{max-width:220px;font:600 18px/1.3 var(--m-serif)!important;color:var(--m-ink)!important}html.biliglade-watch .usercard-wrap .user .name:hover{color:var(--m-accent)!important}html.biliglade-watch .usercard-wrap .user-label{background:#fb7299!important;border-radius:999px!important;padding:0 8px!important}html.biliglade-watch .usercard-wrap .social{gap:20px;height:auto!important;margin:12px 0 0!important;display:flex!important}html.biliglade-watch .usercard-wrap .social>*{flex-direction:column-reverse;gap:2px;color:var(--m-muted)!important;margin:0!important;font-size:12px!important;display:inline-flex!important}html.biliglade-watch .usercard-wrap .social>*>span:not(.tip_text){font-variant-numeric:tabular-nums;font:600 16px/1.2 var(--m-mono)!important;color:var(--m-ink)!important}html.biliglade-watch .usercard-wrap .social .tip_text{color:var(--m-muted)!important;margin:0!important;font-size:12px!important}html.biliglade-watch .usercard-wrap .official-wrapper{color:var(--m-muted)!important;margin-top:8px!important;font-size:12px!important}html.biliglade-watch .usercard-wrap .sign{max-height:42px;color:var(--m-muted)!important;height:auto!important;margin:10px 0 0!important;font-size:13px!important;line-height:1.6!important}html.biliglade-watch .usercard-wrap .btn-box{gap:8px;width:auto!important;margin:16px 0 0!important;display:flex!important}html.biliglade-watch .usercard-wrap .btn-box a{flex:1;justify-content:center;align-items:center;gap:4px;transition:transform .15s cubic-bezier(.23,1,.32,1),opacity .15s;border:0!important;border-radius:999px!important;width:auto!important;height:36px!important;margin:0!important;font-size:14px!important;font-weight:500!important;display:inline-flex!important}html.biliglade-watch .usercard-wrap .btn-box a:active{transform:scale(.97)}html.biliglade-watch .usercard-wrap .btn-box .like{background:var(--m-ink)!important;color:var(--m-surface)!important}html.biliglade-watch .usercard-wrap .btn-box .like .plus i{color:inherit!important}html.biliglade-watch .usercard-wrap .btn-box .like.is-followed,html.biliglade-watch .usercard-wrap .btn-box .liked{background:var(--m-chip)!important;color:var(--m-muted)!important}html.biliglade-watch .usercard-wrap .btn-box .message{background:var(--m-chip)!important;color:var(--m-ink)!important;box-shadow:inset 0 0 0 1px var(--m-line)!important}html.biliglade-watch .usercard-wrap .btn-box a:hover{opacity:.88}html.biliglade-watch .usercard-wrap .latest-archives{border-top:1px solid var(--m-line)!important;width:auto!important;margin:16px 0 0!important;padding:16px 20px 20px!important}html.biliglade-watch .usercard-wrap .latest-archives__header{font-weight:600;color:var(--m-ink)!important;font-size:14px!important}html.biliglade-watch .usercard-wrap .latest-archives__more{color:var(--m-muted)!important;font-size:12px!important}html.biliglade-watch .usercard-wrap .latest-archives__list{gap:10px!important}html.biliglade-watch .usercard-wrap .latest-archives__cover{border-radius:10px!important;overflow:hidden!important}html.biliglade-watch .usercard-wrap .latest-archives__title{color:var(--m-ink)!important;font-size:12px!important;line-height:1.5!important}html.biliglade-watch .usercard-wrap .latest-archives__item--current .latest-archives__title{color:var(--m-accent)!important}html.biliglade-watch .usercard-wrap .latest-archives__meta{color:var(--m-faint)!important;font:500 11px/16px var(--m-mono)!important}html.biliglade-watch .usercard-wrap .latest-archives__duration{font-family:var(--m-mono)!important;border-radius:6px!important}@media (prefers-reduced-motion:reduce){html.biliglade-watch .usercard-wrap .user-card-m-exp{animation:none}}html.biliglade-watch .left-container:has(.bpx-player-container:is([data-screen=web],[data-screen=full])){isolation:auto}html.biliglade-watch .left-container:has(.bpx-player-container:is([data-screen=web],[data-screen=full]))>.m-wcard,html.biliglade-skin:has(.bpx-player-container[data-screen=web]) #biliglade-watch-top,html.biliglade-webscreen #biliglade-watch-top{display:none}html.biliglade-webscroll body.webscreen-fix{position:static!important;overflow:visible!important}html.biliglade-webscroll .player-wrap,html.biliglade-webscroll #bilibili-player-wrap,html.biliglade-webscroll .bilibili-player-wrap{height:var(--m-ws-h)!important}html.biliglade-webscroll .mode-webscreen{top:var(--m-ws-y)!important;left:var(--m-ws-x)!important;width:var(--m-ws-w)!important;height:100vh!important;position:absolute!important;bottom:auto!important;right:auto!important}html.biliglade-webscroll.biliglade-watch .left-container>.m-wcard:not([hidden]){display:block!important}.m-voltip{z-index:120;color:#fff;font:500 14px/20px var(--biliglade-sans,system-ui);font-variant-numeric:tabular-nums;pointer-events:none;opacity:0;transition:opacity .15s var(--ease-out,ease), transform .15s var(--ease-out,ease);background:#0000009e;border-radius:10px;padding:8px 14px;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%)scale(.96)}.m-voltip.on{opacity:1;transform:translate(-50%,-50%)scale(1)}`,
    ae = `html.biliglade-skin{--shadow-rgb:24 22 20;--hair:1px;--ring:0 0 0 var(--hair) #0000000f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .05), 0 2px 2px rgb(var(--shadow-rgb) / .04), 0 5px 3px rgb(var(--shadow-rgb) / .03), 0 8px 3px rgb(var(--shadow-rgb) / .01);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .06), 0 7px 7px rgb(var(--shadow-rgb) / .05), 0 16px 9px rgb(var(--shadow-rgb) / .03), 0 29px 11px rgb(var(--shadow-rgb) / .01);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .08), 0 14px 14px rgb(var(--shadow-rgb) / .07), 0 32px 19px rgb(var(--shadow-rgb) / .04), 0 57px 22px rgb(var(--shadow-rgb) / .01);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .12), 0 27px 25px rgb(var(--shadow-rgb) / .1), 0 60px 34px rgb(var(--shadow-rgb) / .06), 0 106px 41px rgb(var(--shadow-rgb) / .02)}html.biliglade-skin[data-biliglade-theme=dark]{--shadow-rgb:0 0 0;--ring:0 0 0 var(--hair) #ffffff1f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .13), 0 2px 2px rgb(var(--shadow-rgb) / .11), 0 5px 3px rgb(var(--shadow-rgb) / .07), 0 8px 3px rgb(var(--shadow-rgb) / .02);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .15), 0 7px 7px rgb(var(--shadow-rgb) / .13), 0 16px 9px rgb(var(--shadow-rgb) / .08), 0 29px 11px rgb(var(--shadow-rgb) / .02);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .2), 0 14px 14px rgb(var(--shadow-rgb) / .18), 0 32px 19px rgb(var(--shadow-rgb) / .1), 0 57px 22px rgb(var(--shadow-rgb) / .03);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .31), 0 27px 25px rgb(var(--shadow-rgb) / .27), 0 60px 34px rgb(var(--shadow-rgb) / .16), 0 106px 41px rgb(var(--shadow-rgb) / .05), 0 166px 45px rgb(var(--shadow-rgb) / .01)}@media (resolution>=2x){html.biliglade-skin{--hair:.5px}}#biliglade-bg{z-index:-1;pointer-events:none;position:fixed;inset:0}html:not(.biliglade-has-bg) #biliglade-bg{display:none}html.biliglade-has-bg.biliglade-skin body{background:0 0!important}html.biliglade-search #bili-header-container,html.biliglade-search .bili-header,html.biliglade-page #biliMainHeader,html.biliglade-page #bili-header-container,html.biliglade-page .bili-header,html.biliglade-page .international-header,html.biliglade-page #internationalHeader,html.biliglade-page .mini-header,html.biliglade-page .z-top-container,html.biliglade-page .bili-header-m{display:none!important}html.biliglade-search body,html.biliglade-page body{padding-top:72px!important}html.biliglade-skin #app,html.biliglade-skin #__next,html.biliglade-skin .popular-container,html.biliglade-skin .search-layout,html.biliglade-skin .search-content,html.biliglade-skin .bili-footer,html.biliglade-skin #biliMainFooter{background:0 0!important}html.biliglade-search .search-header{margin-top:4px;margin-bottom:14px;padding-top:0}html.biliglade-search .search-input-wrap{backdrop-filter:blur(16px)saturate(1.6);gap:10px;max-width:calc(100vw - 96px);transition:background-color .2s,border-color .2s;border:1px solid var(--m-line)!important;background:color-mix(in srgb, var(--m-surface) 72%, transparent)!important;width:640px!important;height:44px!important;box-shadow:inset 0 1px 0 #ffffff8c, var(--sh-sm)!important;border-radius:999px!important;padding:0 8px 0 16px!important}html.biliglade-search[data-biliglade-theme=dark] .search-input-wrap{box-shadow:inset 0 1px 0 #ffffff14, var(--sh-sm)!important}html.biliglade-search .search-input-wrap:focus-within{background:var(--m-surface)!important;border-color:color-mix(in srgb, var(--m-ink) 18%, transparent)!important}html.biliglade-search .search-input-el{letter-spacing:0;text-align:left!important;color:var(--m-ink)!important;flex:1!important;margin:0!important;padding:0!important;font:400 14px/1 Geist,BiliGlade Sans SC,PingFang SC,Microsoft YaHei,system-ui,sans-serif!important}html.biliglade-search .search-input-el::placeholder{color:var(--m-faint)!important}html.biliglade-search .search-input-wrap svg,html.biliglade-search .search-input-wrap .search-input-icon{width:18px;height:18px;color:var(--m-faint)!important}html.biliglade-search .search-button{display:none!important}html.biliglade-search .search-input-wrap .search-icon{flex:none;order:1}html.biliglade-search .search-input-wrap .search-input-el{order:2}html.biliglade-search .search-input-wrap .clear-icon{box-sizing:border-box;background:var(--m-chip);cursor:pointer;border-radius:999px;flex:none;order:3;padding:6px;transition:background-color .15s,fill .15s;width:28px!important;height:28px!important;fill:var(--m-muted)!important;color:var(--m-muted)!important;margin:0!important;position:static!important;inset:auto!important;transform:none!important}html.biliglade-search .search-input-wrap .clear-icon path{fill:currentColor!important}html.biliglade-search .search-input-wrap .clear-icon:hover{background:color-mix(in srgb, var(--m-ink) 12%, transparent);color:var(--m-ink)!important}html.biliglade-search body:after{content:"";z-index:39;pointer-events:none;opacity:0;background:#14141647;transition:opacity .3s cubic-bezier(.23,1,.32,1);position:fixed;inset:0}html.biliglade-search[data-biliglade-theme=dark] body:after{background:#00000080}html.biliglade-search:has(.search-input-wrap:focus-within) body:after{opacity:1}html.biliglade-search .search-tabs{border-bottom:1px solid var(--m-line)}html.biliglade-search .vui_tabs--nav-item{color:var(--m-muted)!important;font-size:14px!important}html.biliglade-search .vui_tabs--nav-item:hover{color:var(--m-ink)!important}html.biliglade-search .vui_tabs--nav-item-active{color:var(--m-ink)!important;font-weight:600!important}html.biliglade-search .vui_tabs--nav-item-active .vui_tabs--nav-text,html.biliglade-search .vui_tabs--nav-item-active{font-family:var(--m-serif)!important}html.biliglade-search .vui_tabs--nav-bar,html.biliglade-search .vui_tabs--nav-link-active:after{border-radius:2px;background:var(--m-ink)!important;height:2px!important}html.biliglade-search .vui_tabs--nav-num{font-family:var(--m-mono)!important;color:var(--m-faint)!important;font-size:11px!important}html.biliglade-search .search-conditions .vui_button,html.biliglade-search .conditions-order .vui_button,html.biliglade-search .search-condition-row .vui_button,html.biliglade-search .more-conditions .vui_button{color:var(--m-muted)!important;background:0 0!important;border:0!important;border-radius:999px!important;padding:0 14px!important}html.biliglade-search .vui_button--active,html.biliglade-search .search-conditions .vui_button--active,html.biliglade-search .search-condition-row .vui_button--active{background:var(--m-ink)!important;color:var(--m-canvas)!important}html.biliglade-search .vui_button:not(.search-button):not(.vui_button--active):hover{color:var(--m-ink)!important;background:var(--m-chip)!important}html.biliglade-search .bili-video-card__image,html.biliglade-search .bili-video-card__cover,html.biliglade-search .bili-video-card__image--wrap,html.biliglade-search .bili-video-card__image img,html.biliglade-search .media-card-image,html.biliglade-search .media-card img{border-radius:12px!important}html.biliglade-search .bili-video-card__stats{border-radius:0 0 12px 12px!important}html.biliglade-search .bili-video-card__wrap{transition:transform .35s cubic-bezier(.22,1,.36,1)}html.biliglade-search .bili-video-card:hover .bili-video-card__wrap{transform:translateY(-3px)}html.biliglade-search .bili-video-card__info--tit,html.biliglade-search .bili-video-card__info--tit a{font-weight:500;color:var(--m-ink)!important;font-size:14px!important;line-height:22px!important}html.biliglade-search .bili-video-card__info--tit em,html.biliglade-search .keyword{font-style:normal;color:var(--m-accent)!important}html.biliglade-search .bili-video-card__info--bottom,html.biliglade-search .bili-video-card__info--author,html.biliglade-search .bili-video-card__info--date{color:var(--m-faint)!important;font-size:12px!important}html.biliglade-search .bili-video-card__info--date{font-family:var(--m-mono)!important}html.biliglade-search .user-list .b-user-info-card,html.biliglade-search .media-list .media-card,html.biliglade-search .search-user-card,html.biliglade-search .bangumi-pgc-list .media-card{border-radius:var(--m-radius)!important;background:color-mix(in srgb, var(--m-surface) 78%, transparent)!important}html.biliglade-search .user-name,html.biliglade-search .media-card-content-head-title,html.biliglade-search .text_ellipsis.user-name{font-family:var(--m-serif)!important;color:var(--m-ink)!important}html.biliglade-search .vui_pagenation--btn{background:color-mix(in srgb, var(--m-surface) 80%, transparent)!important;color:var(--m-ink)!important;font-family:var(--m-mono)!important;border:0!important;border-radius:999px!important}html.biliglade-search .vui_pagenation--btn-num.vui_button--active,html.biliglade-search .vui_pagenation--btn.vui_button--active{background:var(--m-ink)!important;color:var(--m-canvas)!important}html.biliglade-search .vui_button--disabled{opacity:.45}html.biliglade-page .video-card__content img,html.biliglade-page .rank-item .img img,html.biliglade-page .video-card .cover,html.biliglade-page .bili-video-card__image{border-radius:12px!important}html.biliglade-page .popular-video-container .video-name,html.biliglade-page .rank-item .info .title,html.biliglade-page .tab-bar .tab-item.tab-item--active,html.biliglade-page .rank-tab.active{color:var(--m-ink)!important}html.biliglade-search .bili-video-card__wrap{background:0 0!important}html.biliglade-page .video-card .video-name,html.biliglade-page .video-card__info .video-name,html.biliglade-page .popular-video-container .title,html.biliglade-page .rank-item .info .title,html.biliglade-page .tab-bar .tab-item,html.biliglade-page .tab-bar .tab-item span,html.biliglade-page .tab-item__text,html.biliglade-page .popular-top-tips,html.biliglade-page .weekly-header,html.biliglade-page .history-header{color:var(--m-ink)!important}html.biliglade-page .video-card .up-name,html.biliglade-page .video-card .video-stat,html.biliglade-page .rank-item .detail,html.biliglade-page .rank-tips,html.biliglade-page .popular-tips{color:var(--m-muted)!important}html.biliglade-search .search-header,html.biliglade-search .search-input{position:relative;z-index:40!important}html.biliglade-search .search-panel,html.biliglade-search .search-panel-popover{transform-origin:top;margin-top:8px;animation:.3s cubic-bezier(.23,1,.32,1) both m-panel-in;z-index:1003!important;background:var(--m-surface)!important;border:1px solid var(--m-line)!important;box-shadow:var(--ring), var(--sh-md)!important;border-radius:16px!important;padding:6px!important}@keyframes m-panel-in{0%{opacity:0;clip-path:inset(0 0 70% round 16px);transform:translateY(-6px)scale(.98)}to{clip-path:inset(0 round 16px)}}html.biliglade-search .search-panel .suggest-item,html.biliglade-search .search-panel .history-item,html.biliglade-search .search-panel .trending-item{animation:.3s cubic-bezier(.23,1,.32,1) 60ms both m-opt-in}@keyframes m-opt-in{0%{opacity:0;transform:translateY(4px)}}html.biliglade-search .search-panel .suggestions,html.biliglade-search .search-panel .suggest-item{background:0 0!important}html.biliglade-search .search-panel .suggest-item{border-radius:10px;color:var(--m-ink)!important;padding:0 12px!important}html.biliglade-search .search-panel .suggest-item:hover,html.biliglade-search .search-panel .suggest-item.is-focus{background:var(--m-chip)!important}html.biliglade-search .search-panel .suggest_high_light,html.biliglade-search .search-panel em{font-style:normal;color:var(--m-accent)!important}html.biliglade-search .search-fixed-header,html.biliglade-search .search-sticky-header{display:none!important}html.biliglade-skin[data-biliglade-theme=dark] .vui_sidebar-item:not(.vui_sidebar-item--active):hover,html.biliglade-skin[data-biliglade-theme=dark] .vui_sidebar-item:not(.vui_sidebar-item--active):focus-visible{background:#ffffff14!important}`,
    oe = `#biliglade-aside{z-index:30;position:fixed;top:96px}html.biliglade-detail .bgc,html.biliglade-detail .bg,html.biliglade-detail #app>.bg-img{display:none!important}html.biliglade-detail:not([data-biliglade-detail=bangumi]) #app{padding-bottom:96px;background:0 0!important}html[data-biliglade-detail=opus] .opus-detail,html[data-biliglade-detail=read] .opus-detail{box-shadow:var(--ring), var(--sh-sm);border-radius:24px;background:color-mix(in srgb, var(--m-surface) 94%, transparent)!important;width:708px!important;}html[data-biliglade-detail=read] .opus-detail{margin:24px 0 0 max(24px,50% - 514px)!important}html[data-biliglade-detail=opus] #app,html[data-biliglade-detail=dyn] #app{min-width:0!important;width:100%!important;box-sizing:border-box;margin-inline:auto!important}html[data-biliglade-detail=opus] .opus-detail,html[data-biliglade-detail=dyn] #app .content{box-sizing:border-box;width:min(708px,100%)!important;min-width:0!important;margin:24px auto 0!important}html.biliglade-detail-narrow[data-biliglade-detail=opus] .opus-detail,html.biliglade-detail-narrow[data-biliglade-detail=read] .opus-detail,html.biliglade-detail-narrow[data-biliglade-detail=dyn] #app .content{margin-left:auto!important;margin-right:auto!important}html.biliglade-detail:not(.biliglade-detail-narrow) .opus-toc{display:none!important}html.biliglade-detail:not(.biliglade-detail-narrow) .right-sidebar-wrap,html.biliglade-detail:not(.biliglade-detail-narrow) .side-toolbar{opacity:0!important;pointer-events:none!important}html.biliglade-detail .opus-detail .bili-opus-view,html.biliglade-detail .opus-detail .opus-module-content,html.biliglade-detail .opus-detail .bili-tabs,html.biliglade-detail .opus-detail .opus-tabs,html.biliglade-detail .opus-detail .bili-tabs__header,html.biliglade-detail .opus-detail .bili-tabs__content{background:0 0!important}html.biliglade-detail .opus-module-top{margin:0!important}html.biliglade-detail .opus-module-top,html.biliglade-detail .opus-module-top__album__cover,html.biliglade-detail .opus-module-top__album__cover .b-img,html.biliglade-detail .opus-module-top__album__cover img{overflow:hidden;border-radius:24px 24px 0 0!important}html.biliglade-detail .opus-module-top__album__cover img{object-fit:cover}html.biliglade-detail .opus-module-title{margin:0!important;padding:40px 56px 0!important}html.biliglade-detail .opus-module-title__inner{padding:0!important}html.biliglade-detail .opus-module-title__text,html.biliglade-detail .opus-module-title__content{letter-spacing:.01em;text-wrap:balance;font:400 28px/36px var(--m-serif)!important;color:var(--m-ink)!important}html[data-biliglade-detail=opus] .opus-module-author:first-child{padding-top:36px!important}html.biliglade-detail .opus-module-author{align-items:center;height:auto!important;margin:0!important;padding:16px 56px 0!important}html[data-biliglade-detail=read] .opus-module-author__left,html.biliglade-detail .opus-module-author__decorate{display:none!important}html[data-biliglade-detail=opus] .opus-module-author__left{display:block!important;flex:none}html[data-biliglade-detail=opus] .opus-module-author__center{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-width:0;padding-left:16px!important;gap:2px}html[data-biliglade-detail=opus] .opus-module-author__name-row{max-width:100%}html[data-biliglade-detail=opus] .opus-module-author__name{font-size:17px!important;font-weight:600!important;line-height:24px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html[data-biliglade-detail=opus] .opus-module-author__pub{padding-top:0}html[data-biliglade-detail=read] .opus-module-author__center{align-items:baseline;gap:12px;display:flex;padding-left:0!important}html.biliglade-detail .opus-module-author__name-row{padding:0!important}html[data-biliglade-detail=read] .opus-module-author__name{color:var(--m-ink)!important;font-size:14px!important;font-weight:500!important}html[data-biliglade-detail=read] .opus-module-author__pub,html[data-biliglade-detail=read] .opus-module-author__pub__text{letter-spacing:.02em;font:12px/16px var(--m-mono)!important;color:var(--m-muted)!important;margin:0!important}html.biliglade-detail .opus-module-collection{margin:0!important;padding:24px 56px 0!important}html.biliglade-detail .opus-module-collection__box{box-shadow:var(--ring);background:var(--m-chip)!important;color:var(--m-muted)!important;border-radius:12px!important}html.biliglade-detail .opus-module-collection__title,html.biliglade-detail .opus-module-collection__count{color:var(--m-muted)!important;font-size:13px!important}html.biliglade-detail .opus-module-content{margin:0!important;padding:32px 56px 0!important}html.biliglade-detail .opus-module-content,html.biliglade-detail .opus-module-content p,html.biliglade-detail .opus-module-content span:not([style*="color:#"]):not([style*="color: #"]):not([style*=color\\:rgb]){letter-spacing:.01em;color:var(--m-ink)!important;font-size:16px!important;line-height:28px!important}html.biliglade-detail .opus-module-content p{margin:0 0 20px!important}html.biliglade-detail .opus-module-content h1,html.biliglade-detail .opus-module-content h2,html.biliglade-detail .opus-module-content h3,html.biliglade-detail .opus-module-content h4{scroll-margin-top:96px;font-family:var(--m-serif)!important;color:var(--m-ink)!important;margin:40px 0 16px!important;font-weight:400!important}html.biliglade-detail .opus-module-content h1{font-size:24px!important;line-height:32px!important}html.biliglade-detail .opus-module-content h2{font-size:20px!important;line-height:28px!important}html.biliglade-detail .opus-module-content h3,html.biliglade-detail .opus-module-content h4{font-size:18px!important;line-height:28px!important}html.biliglade-detail .opus-module-content blockquote{border:0!important;border-left:2px solid var(--m-ink)!important;color:var(--m-muted)!important;background:0 0!important;margin:24px 0!important;padding:4px 0 4px 20px!important}html.biliglade-detail .opus-module-content blockquote *{color:var(--m-muted)!important}html.biliglade-detail .opus-module-content a{text-underline-offset:3px;text-decoration:underline 1px;color:var(--m-accent)!important}html.biliglade-detail .opus-module-content .opus-para-pic,html.biliglade-detail .opus-module-content figure{margin:28px 0!important}html.biliglade-detail .opus-module-content img,html.biliglade-detail .opus-module-content .b-img{border-radius:12px!important}html.biliglade-detail .opus-module-content pre,html.biliglade-detail .opus-module-content code{border-radius:12px;font-family:var(--m-mono)!important;background:var(--m-chip)!important;color:var(--m-ink)!important;font-size:13px!important}html.biliglade-detail .opus-module-content hr,html.biliglade-detail .opus-module-content .cut-off{border-color:var(--m-line)!important}html.biliglade-detail .opus-module-extend{flex-wrap:wrap;gap:8px;display:flex;margin:0!important;padding:8px 56px 0!important}html.biliglade-detail .opus-module-extend__item{height:28px;box-shadow:var(--ring);background:var(--m-chip)!important;color:var(--m-muted)!important;border-radius:999px!important;margin:0!important;padding:0 12px!important}html.biliglade-detail .opus-module-extend__item:hover{color:var(--m-ink)!important}html.biliglade-detail .opus-module-extend__item__text{color:inherit!important;font-size:12px!important}html.biliglade-detail .opus-module-copyright{margin:0!important;padding:16px 56px 0!important}html.biliglade-detail .opus-module-copyright,html.biliglade-detail .opus-module-copyright *{letter-spacing:.04em;font:11px/16px var(--m-mono)!important;color:var(--m-muted)!important}html.biliglade-detail .opus-module-bottom{border-top:1px solid var(--m-line)!important;margin:24px 56px 0!important;padding:20px 0 24px!important}html.biliglade-detail .opus-module-bottom__share,html.biliglade-detail .opus-module-bottom__feedback{color:var(--m-muted)!important;font-size:12px!important}html.biliglade-detail .bili-tabs__header{border-bottom:1px solid var(--m-line)!important;margin:0!important;padding:0 56px!important}html.biliglade-detail .bili-tabs__nav{padding:0!important}html.biliglade-detail .bili-tabs__nav__item{font:400 18px/48px var(--m-serif)!important;color:var(--m-muted)!important;margin-right:32px!important;padding:0!important}html.biliglade-detail .bili-tabs__nav__item.is-active,html.biliglade-detail .bili-tabs__nav__item--active,html.biliglade-detail .bili-tabs__nav__item[aria-selected=true]{color:var(--m-ink)!important}html.biliglade-detail .bili-tabs__nav__bar,html.biliglade-detail .bili-tabs__nav-bar,html.biliglade-detail .bili-tabs__active-bar{border-radius:2px;background:var(--m-ink)!important;height:2px!important}html.biliglade-detail .bili-tabs__content,html.biliglade-detail .comment-wrap{padding-left:32px!important;padding-right:32px!important}html[data-biliglade-detail=dyn] #app .content .card{background:color-mix(in srgb, var(--m-surface) 94%, transparent)!important;box-shadow:var(--ring), var(--sh-sm)!important;border:0!important;border-radius:24px!important}html[data-biliglade-detail=dyn] .bili-dyn-item{padding-top:16px;background:0 0!important;border:0!important}html[data-biliglade-detail=dyn] .bili-dyn-item__main{padding-bottom:24px!important;padding-right:32px!important}html[data-biliglade-detail=dyn] .bili-dyn-title__text{color:var(--m-ink)!important;font-size:16px!important;font-weight:500!important}html[data-biliglade-detail=dyn] .bili-dyn-time{font:12px/16px var(--m-mono)!important;color:var(--m-muted)!important}html[data-biliglade-detail=dyn] .bili-dyn-item__ornament,html[data-biliglade-detail=dyn] .bili-dyn-item__avatar .bili-avatar-pendent-dom{display:none!important}html[data-biliglade-detail=dyn] .bili-rich-text,html[data-biliglade-detail=dyn] .bili-rich-text__content,html[data-biliglade-detail=dyn] .dyn-card-opus__summary,html[data-biliglade-detail=dyn] .bili-dyn-content__orig__desc{color:var(--m-ink)!important;font-size:16px!important;line-height:28px!important}html[data-biliglade-detail=dyn] .dyn-card-opus__title,html[data-biliglade-detail=dyn] .bili-dyn-card-opus__title{margin-bottom:8px;font:400 20px/28px var(--m-serif)!important;color:var(--m-ink)!important}html[data-biliglade-detail=dyn] .bili-dyn-content__orig.reference{box-shadow:var(--ring);background:var(--m-chip)!important;border-radius:16px!important}html[data-biliglade-detail=dyn] .bili-album__preview__picture,html[data-biliglade-detail=dyn] .bili-album__preview__picture__img,html[data-biliglade-detail=dyn] .bili-dyn-card-video,html[data-biliglade-detail=dyn] .bili-dyn-card-video__cover,html[data-biliglade-detail=dyn] .dyn-card-opus__pics img,html[data-biliglade-detail=dyn] .bili-dyn-content img:not(.bili-avatar-img):not([class*=emoji]){border-radius:12px!important}html[data-biliglade-detail=dyn] .bili-dyn-card-video{box-shadow:var(--ring);overflow:hidden;background:var(--m-chip)!important}html[data-biliglade-detail=dyn] .bili-dyn-card-video__title{color:var(--m-ink)!important}html[data-biliglade-detail=dyn] .bili-dyn-card-video__desc,html[data-biliglade-detail=dyn] .bili-dyn-card-video__stat{color:var(--m-muted)!important}html[data-biliglade-detail=dyn] .bili-dyn-item__footer{display:none!important}html.biliglade-detail-narrow[data-biliglade-detail=dyn] .bili-dyn-item__footer{display:flex!important}html[data-biliglade-detail=bangumi] #__next,html[data-biliglade-detail=bangumi] .home-container,html[data-biliglade-detail=bangumi] .main-container{background:0 0!important}html[data-biliglade-detail=bangumi] .main-container{padding-top:24px!important}html[data-biliglade-detail=bangumi] #bilibili-player-wrap,html[data-biliglade-detail=bangumi] .plp-player{box-shadow:var(--ring), var(--sh-md);overflow:hidden;border-radius:var(--m-radius)!important}html[data-biliglade-detail=bangumi]:is(.biliglade-webscreen,:has(.bpx-player-container:is([data-screen=web],[data-screen=full]))) :is(#bilibili-player-wrap,.plp-player){border-radius:0!important;box-shadow:none!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaTitle],html[data-biliglade-detail=bangumi] [class*=mediainfo_title] a,html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaTitle] a{font:400 24px/32px var(--m-serif)!important;color:var(--m-ink)!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaDesc],html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaInfo]{color:var(--m-muted)!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaInfo] span,html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaInfo] em{font-variant-numeric:tabular-nums}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaCover] img,html[data-biliglade-detail=bangumi] [class*=mediainfo_cover] img{box-shadow:var(--ring), var(--sh-sm);border-radius:12px!important}html[data-biliglade-detail=bangumi] [class*=toolbar_toolbar]{border-bottom:1px solid var(--m-line)!important}html[data-biliglade-detail=bangumi] [class*=SectionPanel_panel]{box-shadow:var(--ring), var(--sh-xs);background:color-mix(in srgb, var(--m-surface) 88%, transparent)!important;border-radius:20px!important;padding:16px!important}html[data-biliglade-detail=bangumi] [class*=SectionHeader_titleWrap],html[data-biliglade-detail=bangumi] [class*=SectionHeader_titleWrap] *{font-family:var(--m-serif)!important;color:var(--m-ink)!important;font-size:18px!important;font-weight:400!important}html[data-biliglade-detail=bangumi] [class*=PageTabs_tab],html[data-biliglade-detail=bangumi] [class*=SectionTabs_tab]{font-family:var(--m-mono)!important;color:var(--m-muted)!important;border-radius:999px!important;font-size:12px!important}html[data-biliglade-detail=bangumi] [class*=PageTabs_tab][class*=ctive],html[data-biliglade-detail=bangumi] [class*=SectionTabs_tab][class*=ctive]{color:var(--m-ink)!important;background:var(--m-chip)!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberItem]{background:var(--m-chip)!important;box-shadow:none!important;border:0!important;border-radius:10px!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberTitle]{font-family:var(--m-mono)!important;color:var(--m-ink)!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberItem][class*=ctive],html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberItem][class*=elect]{background:var(--m-ink)!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberItem][class*=ctive] [class*=numberTitle],html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_numberItem][class*=elect] [class*=numberTitle]{color:var(--m-canvas)!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_listItem]{border-radius:10px!important}html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_cover],html[data-biliglade-detail=bangumi] [class*=EpisodeVirtualList_cover] img{border-radius:8px!important}html[data-biliglade-detail=bangumi] [class*=upinfo_upInfoCard]{box-shadow:var(--ring);background:var(--m-chip)!important;border-radius:16px!important}html[data-biliglade-detail=bangumi] [class*=upinfo_upName]{color:var(--m-ink)!important}html[data-biliglade-detail=bangumi] [class*=follow_btnFollow],html[data-biliglade-detail=bangumi] [class*=upinfo_btn_follow]{border-radius:999px!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaInfoWrap]{padding-top:8px}html[data-biliglade-detail=bangumi] [class*=mediainfo_statItem]{font-family:var(--m-mono)!important;color:var(--m-muted)!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_mediaDescLabel]{color:var(--m-muted)!important}html[data-biliglade-detail=bangumi] [class*=mediainfo_content]{color:var(--m-ink)!important;line-height:24px!important}`,
    T = `html.biliglade-live .link-navbar-ctnr,html.biliglade-live #link-navbar-vm{display:none!important}html.biliglade-live,html.biliglade-live body,html.biliglade-live .live-room-app,html.biliglade-live .app-content{background-color:var(--m-canvas)!important;background-image:none!important}html.biliglade-live body{font-family:var(--m-sans)!important}html.biliglade-live #room-background-vm,html.biliglade-live .room-bg,html.biliglade-live .room-bg-webp{display:none!important}html.biliglade-live .app-body{margin-top:16px!important}html.biliglade-live #player-ctnr{border-radius:var(--m-radius);box-shadow:var(--ring), var(--sh-md);overflow:hidden;background:var(--m-surface)!important}html.biliglade-live #head-info-vm{background:var(--m-surface)!important;color:var(--m-ink)!important;background-image:none!important;border:0!important}html.biliglade-live #head-info-vm .room-owner-username,html.biliglade-live #head-info-vm .live-title .text,html.biliglade-live #head-info-vm .text-ellipsis,html.biliglade-live #head-info-vm .upper-right-area *{color:var(--m-ink)!important}html.biliglade-live #head-info-vm .lower-row *,html.biliglade-live #head-info-vm .room-owner-info *{color:var(--m-muted)}html.biliglade-live .room-owner-username{font:600 16px/1.3 var(--m-serif)!important}html.biliglade-live #aside-area-vm{border-radius:var(--m-radius);box-shadow:var(--ring), var(--sh-md);overflow:hidden;background:var(--m-surface)!important}html.biliglade-live .chat-history-panel,html.biliglade-live #chat-control-panel-vm{background:var(--m-surface)!important;background-image:none!important}html.biliglade-live .chat-history-panel .chat-item .danmaku-item-right{color:var(--m-ink)!important}html.biliglade-live .chat-history-panel .chat-item.important-prompt-item,html.biliglade-live .chat-history-panel .chat-item .danmaku-item-left .open-medal-popup{opacity:.92}html.biliglade-live #chat-control-panel-vm .chat-input-ctnr,html.biliglade-live #chat-control-panel-vm textarea{background:var(--m-chip)!important;color:var(--m-ink)!important;border-color:var(--m-line)!important;border-radius:12px!important}html.biliglade-live .rank-list-section,html.biliglade-live .rank-list-ctnr{background:var(--m-surface)!important;border-bottom:1px solid var(--m-line)!important}html.biliglade-live .link-footer{border-top:1px solid var(--m-line);background:var(--m-canvas)!important}html.biliglade-live .link-footer,html.biliglade-live .link-footer a{color:var(--m-muted)!important}html.biliglade-live #sections-vm,html.biliglade-live .room-info-ctnr{background:0 0!important}`,
    E = `html.biliglade-hide-dm-list :is(#danmukuBox,#danmakuBox),html [data-biliglade-filtered],html.biliglade-ads-hide .ad-report,html.biliglade-ads-hide .slide-ad-exp,html.biliglade-ads-hide .video-card-ad-small,html.biliglade-ads-hide .ad-floor-exp,html.biliglade-ads-hide #slide_ad,html.biliglade-ads-hide .pop-live-small-mode,html.biliglade-ads-hide .video-page-game-card-small,html.biliglade-ads-hide .video-page-special-card-small,html.biliglade-ads-hide .activity-m-v1,html.biliglade-ads-hide .reply-notice,html.biliglade-ads-hide .vcd,html.biliglade-ads-hide .brand-ad-list,html.biliglade-ads-hide .activity-game-list,html.biliglade-ads-hide .search-ad-card,html.biliglade-ads-hide .bili-video-card__info--ad,html.biliglade-ads-hide .video-list-item:has(.bili-video-card__info--ad),html.biliglade-ads-hide .video-card:has(.bili-video-card__info--ad),html.biliglade-ads-hide .rank-item:has(.bili-video-card__info--ad),html.biliglade-ads-hide .bangumi-list .ad-report{display:none!important}html.biliglade-skin.biliglade-reduce *,html.biliglade-skin.biliglade-reduce :before,html.biliglade-skin.biliglade-reduce :after{scroll-behavior:auto!important;transition-duration:.001ms!important;transition-delay:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;animation-delay:0s!important}@media (prefers-reduced-motion:reduce){html.biliglade-skin *,html.biliglade-skin :before,html.biliglade-skin :after{scroll-behavior:auto!important;transition-duration:.001ms!important;transition-delay:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;animation-delay:0s!important}}`;
  matchMedia(`(prefers-reduced-motion: reduce)`);
  var D = `biliglade:motion`;
  function O(e) {
    let t = document.documentElement,
      n = t.classList.contains(`biliglade-reduce`);
    (t.classList.toggle(`biliglade-reduce`, e),
      n !== e && t.dispatchEvent(new CustomEvent(D, { bubbles: !0 })));
  }
  function se(e) {
    let t = e.trim();
    if (!t) return null;
    let n = /^\/(.+)\/([a-z]*)$/.exec(t);
    if (n)
      try {
        let e = new RegExp(n[1], n[2].includes(`i`) ? n[2] : `${n[2]}i`);
        return (t) => ((e.lastIndex = 0), e.test(t));
      } catch {
        return null;
      }
    let r = t.toLowerCase();
    return (e) => e.toLowerCase().includes(r);
  }
  function k(e) {
    let t = e.keywords.map(se).filter(Boolean),
      n = new Set(),
      r = new Set();
    for (let t of e.ups) {
      let e = t.trim();
      /^\d+$/.test(e) ? n.add(Number(e)) : e && r.add(e.toLowerCase());
    }
    return (i) =>
      !(
        t.some((e) => e(i.title)) ||
        (i.mid != null && n.has(i.mid)) ||
        (i.author && r.has(i.author.toLowerCase())) ||
        (e.minViews > 0 && i.views != null && i.views < e.minViews) ||
        (e.minDuration > 0 && i.duration != null && i.duration > 0 && i.duration < e.minDuration)
      );
  }
  var ce = class {
    keep;
    hideAds;
    signature;
    subscribers = new Set();
    constructor(e) {
      ((this.keep = k(e.filters)),
        (this.hideAds = e.hideAds),
        (this.signature = JSON.stringify([e.filters, e.hideAds])));
    }
    allows(e) {
      return this.hideAds && e.ad === !0 ? !1 : this.keep(e);
    }
    update(e) {
      let t = JSON.stringify([e.filters, e.hideAds]);
      return (
        t !== this.signature &&
        ((this.signature = t),
        (this.keep = k(e.filters)),
        (this.hideAds = e.hideAds),
        this.subscribers.forEach((e) => {
          try {
            e();
          } catch {}
        }),
        !0)
      );
    }
    onChange(e) {
      return (this.subscribers.add(e), () => this.subscribers.delete(e));
    }
  };
  function le(e) {
    if (!e) return null;
    let t = String(e)
      .replace(/\s+/g, ` `)
      .match(/(\d+(?:\.\d+)?)\s*(万|亿)?/);
    if (!t) return null;
    let n = Number(t[1]);
    return Number.isFinite(n) ? Math.round(n * (t[2] === `万` ? 1e4 : t[2] === `亿` ? 1e8 : 1)) : null;
  }
  function ue(e) {
    if (!e) return null;
    let t = String(e).match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
    if (!t) return null;
    let n = Number(t[1] || 0),
      r = Number(t[2]),
      i = Number(t[3]);
    return Number.isFinite(n + r + i) ? n * 3600 + r * 60 + i : null;
  }
  var de = {
      watch: [
        {
          root: `.right-container, .recommend-list-v1`,
          item: `.video-page-card-small, .video-card, .rec-video-card, .bili-video-card`,
          title: `.title, .video-name, .bili-video-card__info--tit`,
          author: `.upname, .up-name, .bili-video-card__info--author, .name`,
          views: `.video-stat, .playinfo, .bili-video-card__stats--item:first-child`,
          duration: `.duration, .dur, .bili-video-card__stats__duration`,
        },
      ],
      search: [
        {
          root: `.search-content, .video-list, #search-content`,
          item: `.bili-video-card, .video-list-item, .search-page-video`,
          title: `.bili-video-card__info--tit, .title, h3`,
          author: `.bili-video-card__info--author, .up-name, .upname`,
          views: `.bili-video-card__stats--item:first-child, .video-stat, .playinfo`,
          duration: `.bili-video-card__stats__duration, .duration, .dur`,
        },
      ],
      page: [
        {
          root: `.popular-video-container, .rank-list, .bangumi-list, .video-list`,
          item: `.video-card, .rank-item, .bili-video-card, .video-list-item`,
          title: `.video-name, .title, .info .title, .bili-video-card__info--tit`,
          author: `.up-name, .upname, .bili-video-card__info--author, .name`,
          views: `.video-stat, .playinfo, .bili-video-card__stats--item:first-child`,
          duration: `.duration, .dur, .length, .bili-video-card__stats__duration`,
        },
      ],
    },
    A = (e, t) => (t ? (e.querySelector(t)?.textContent ?? ``).replace(/\s+/g, ` `).trim() : ``);
  function fe(e, t) {
    let n = A(e, t.title);
    if (!n) return null;
    let r = A(e, t.author) || null,
      i = e
        .querySelector(`a[href*="space.bilibili.com/"]`)
        ?.href?.match(/space\.bilibili\.com\/(?:\d+\/)?(\d+)/)?.[1];
    return {
      title: n,
      author: r,
      mid: i ? Number(i) : null,
      views: le(A(e, t.views)),
      duration: ue(A(e, t.duration)),
    };
  }
  var j = (e) =>
    e.filters.keywords.length > 0 ||
    e.filters.ups.length > 0 ||
    e.filters.minViews > 0 ||
    e.filters.minDuration > 0;
  function pe(e, t) {
    let n = t,
      r = new ce(t),
      i = new Set(),
      a = 0,
      o = location.href,
      s = () => {
        for (let e of i)
          e.getAttribute(`data-biliglade-filtered`) === `native` &&
            e.removeAttribute(`data-biliglade-filtered`);
        i.clear();
      },
      c = () => {
        if (((a = 0), !n.enabled || !j(n))) {
          s();
          return;
        }
        let t = new Map();
        for (let n of de[e])
          for (let e of document.querySelectorAll(n.root))
            for (let r of e.querySelectorAll(n.item)) t.has(r) || t.set(r, n);
        let o = [...t.keys()],
          c = o.filter((el) => {
            for (let p = el.parentElement; p; p = p.parentElement) if (t.has(p)) return false;
            return true;
          }),
          l = new Set();
        for (let e of c) {
          if (e.closest(`#biliglade-root, #biliglade-watch-top, #biliglade-bg, #biliglade-aside`)) continue;
          let n = fe(e, t.get(e));
          n &&
            (r.allows(n)
              ? e.getAttribute(`data-biliglade-filtered`) === `native` &&
                e.removeAttribute(`data-biliglade-filtered`)
              : (e.setAttribute(`data-biliglade-filtered`, `native`), l.add(e)));
        }
        for (let e of i)
          !l.has(e) &&
            e.getAttribute(`data-biliglade-filtered`) === `native` &&
            e.removeAttribute(`data-biliglade-filtered`);
        i = l;
      },
      l = () => {
        a ||= window.setTimeout(c, 140);
      },
      d = () => {
        location.href !== o && ((o = location.href), n.enabled && j(n) && l());
      },
      f = new MutationObserver(l);
    let active = false,
      timer = 0;
    function toggle(next) {
      if (next === active) return;
      active = next;
      if (next) {
        o = location.href;
        f.observe(document.documentElement, { childList: true, subtree: true });
        addEventListener("popstate", d);
        addEventListener("hashchange", d);
        if (window.navigation) window.navigation.addEventListener("currententrychange", d);
        else timer = window.setInterval(d, 1500);
      } else {
        f.disconnect();
        clearInterval(timer);
        clearTimeout(a);
        a = 0;
        removeEventListener("popstate", d);
        removeEventListener("hashchange", d);
        window.navigation?.removeEventListener("currententrychange", d);
        s();
      }
    }
    function sync(settings) {
      const changed = r.update(settings) || !active;
      n = settings;
      toggle(!!n.enabled && j(n));
      if (active && changed) l();
    }
    const unsubscribe = u(sync);
    sync(t);
    return () => {
      unsubscribe();
      toggle(false);
    };
  }
  var M = globalThis.content;
  if (typeof M?.fetch == `function`) {
    let e = globalThis.fetch.bind(globalThis),
      t = M.fetch.bind(M);
    globalThis.fetch = (n, r) => {
      let i = typeof n == `string` ? n : n instanceof URL ? n.href : n.url;
      return /^https:\/\/([\w-]+\.)*(bilibili\.com|hdslb\.com|biliapi\.net)\//.test(i) ? t(n, r) : e(n, r);
    };
  }
  var N = (e) => import(chrome.runtime.getURL(`pages/${e}.js`)),
    me = `html{background:#111!important;overflow:hidden!important}body{display:none!important}@media (prefers-color-scheme: light){html{background:#f5f4f1!important}}`,
    P = `biliglade-global-css`;
  function F() {
    if (document.getElementById(P)) return;
    let e = document.createElement(`style`);
    ((e.id = P), (e.textContent = E), document.documentElement.append(e));
  }
  function I(e) {
    if (z() && !e.watch) {
      N("watch-recommendations").then(module => module.syncRecommendations(e));
    }
    document.documentElement.classList.toggle(
      "biliglade-hide-dm-list",
      e.enabled && e.hideDanmakuList !== false,
    );
    (document.documentElement.classList.toggle(`biliglade-ads-hide`, e.enabled && e.hideAds),
      O(e.enabled && e.reduceMotion));
  }
  function L() {
    let e = document.createElement(`style`);
    return ((e.id = `biliglade-hide`), (e.textContent = me), document.documentElement.append(e), e);
  }
  var R = () =>
      location.hostname === `www.bilibili.com` &&
      /^\/(?:[a-z]{2}(?:-[A-Za-z]{2,4})?\/?)?(?:index\.html)?$/.test(location.pathname),
    z = () =>
      location.hostname === `www.bilibili.com` &&
      /^\/(?:[a-z]{2}(?:-[A-Za-z]{2,4})?\/)?(?:video\/(?:BV|av)|list\/(?:ml\d|watchlater|\d))/i.test(
        location.pathname,
      ),
    he = () => location.hostname === `search.bilibili.com`,
    ge = () =>
      location.hostname === `live.bilibili.com` &&
      /^\/\d+\/?$/.test(location.pathname) &&
      window.top === window,
    _e = /^\/(?:[a-z]{2}(?:-[A-Za-z]{2,4})?\/)?(?:blackboard|correspond|v\/topic|festival|bnj|ssr)/,
    ve = () =>
      /^(www|space|t)\.bilibili\.com$/.test(location.hostname) &&
      !_e.test(location.pathname) &&
      window.top === window,
    B = `(?:[a-z]{2}(?:-[A-Za-z]{2,4})?/)?`,
    ye = () =>
      location.hostname === `space.bilibili.com`
        ? location.pathname.match(
            RegExp(
              `^/${B}(\\d+)(?:/(video|upload/video|dynamic|upload|home|favlist|bangumi|channel/(?:collection|series)))?/?$`,
            ),
          )
        : null,
    be = () => location.hostname === `message.bilibili.com` && window.top === window,
    xe = () =>
      location.hostname === `www.bilibili.com` &&
      /^\/(?:account\/)?history\/?$/.test(location.pathname) &&
      window.top === window,
    Se = () =>
      location.hostname === `t.bilibili.com` && /^\/?$/.test(location.pathname) && window.top === window;
  function V() {
    let e = location.hostname,
      t = location.pathname;
    if (e === `t.bilibili.com` && /^\/\d+\/?$/.test(t)) return `dyn`;
    if (e !== `www.bilibili.com`) return null;
    let n = t.match(RegExp(`^/${B}(opus/\\d|read/cv\\d|bangumi/play/(?:ep|ss)\\d)`));
    return n ? (n[1].startsWith(`opus`) ? `opus` : n[1].startsWith(`read`) ? `read` : `bangumi`) : null;
  }
  var H = () => new URLSearchParams(location.search).get(`biliglade`) === `off`,
    U = `biliglade:skin`;
  function W() {
    try {
      return localStorage.getItem(U);
    } catch {
      return null;
    }
  }
  function Ce(e) {
    try {
      W() !== e && localStorage.setItem(U, e);
    } catch {}
  }
  function G(e, t) {
    let n = document.documentElement;
    n.classList.add(`biliglade-skin`, `biliglade-${e}`);
    let r = e === `page` ? V() : null;
    (r && (n.classList.add(`biliglade-detail`), n.classList.toggle(`biliglade-detail-narrow`, r === "opus" || r === "dyn"), (n.dataset.biligladeDetail = r)),
      (n.dataset.biligladeTheme =
        t === `auto` ? (matchMedia(`(prefers-color-scheme: dark)`).matches ? `dark` : `light`) : t));
    let i = document.getElementById(`biliglade-watch-css`);
    return (
      i ||
        ((i = document.createElement(`style`)),
        (i.id = `biliglade-watch-css`),
        (i.textContent =
          ie +
          `
` +
          ae +
          `
` +
          oe +
          `
html.biliglade-watch .action-list-item-wrap .cover[data-biliglade-duration]::after {
  content: attr(data-biliglade-duration);
  position: absolute;
  right: 4px;
  bottom: 4px;
  padding: 1px 4px;
  border-radius: 4px;
  color: #fff;
  background: rgb(0 0 0 / 66%);
  font: 500 11px/14px var(--m-mono, monospace);
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
` +
          T),
        n.append(i)),
      i
    );
  }
  function K(e) {
    let t = document.documentElement;
    (document.getElementById(`biliglade-watch-css`)?.remove(),
      t.classList.remove(
        `biliglade-skin`,
        `biliglade-${e}`,
        `biliglade-has-bg`,
        `biliglade-detail`,
        `biliglade-detail-narrow`,
      ),
      delete t.dataset.biligladeTheme,
      delete t.dataset.biligladeDetail);
  }
  async function q(e = `watch`) {
    if (sessionStorage.getItem(`biliglade:off`) || H()) {
      J();
      return;
    }
    let t = N(`watch`);
    t.catch(() => {});
    let n = W();
    n && n !== `0` && G(e, n);
    let r = await l();
    r.enabled && e !== `live` && pe(e, r);
    let i = r.enabled && r.watch;
    if ((Ce(i ? r.theme : `0`), !i)) {
      K(e);
      return;
    }
    G(e, r.theme);
    let a = await X(
      `watch`,
      () => t.then((t) => new t.WatchSkin(r, e)),
      () => K(e),
    );
    if (!a) return;
    let o = e === `page` ? V() : null;
    (o &&
      N(`detail`)
        .then((e) => e.mountDetail(o, a.filter))
        .catch((e) => {
          (console.error(`[BiliGlade] 详情页侧栏加载失败：`, e),
            document.getElementById(`biliglade-aside`)?.remove(),
            document.documentElement.classList.add(`biliglade-detail-narrow`));
        }),
      u((e, t) => {
        e.enabled !== t.enabled || e.watch !== t.watch ? location.reload() : a.update(e);
      }));
  }
  function J() {
    let e = sessionStorage.getItem(`biliglade:off`) === `1`;
    if ((sessionStorage.removeItem(`biliglade:off`), !e || window.top !== window)) return;
    let t = () => {
      if (document.getElementById(`biliglade-back`)) return;
      let e = document.createElement(`button`);
      ((e.id = `biliglade-back`),
        (e.type = `button`),
        (e.textContent = `回到新版`),
        (e.title = `刚才切回了 B 站原版，点这里换回新版`),
        (e.style.cssText = `position:fixed;left:16px;bottom:16px;z-index:2147483000;height:32px;padding:0 14px;border:0;border-radius:16px;background:#17181a;color:#fff;font:500 13px/32px system-ui,"PingFang SC","Microsoft YaHei",sans-serif;cursor:pointer;box-shadow:0 0 0 1px rgb(255 255 255/.12),0 4px 12px rgb(0 0 0/.18);opacity:.88;transition:opacity .15s`),
        (e.onmouseenter = () => {
          e.style.opacity = `1`;
        }),
        (e.onmouseleave = () => {
          e.style.opacity = `.88`;
        }),
        (e.onclick = () => location.reload()),
        document.body.append(e));
    };
    document.body ? t() : addEventListener(`DOMContentLoaded`, t, { once: !0 });
  }
  function we() {
    let e = () =>
      [`biliglade-root`, `biliglade-watch-top`].map((e) => document.getElementById(e)).filter((e) => !!e);
    (addEventListener(
      `keydown`,
      (t) => {
        t.key === `Tab` &&
          e().forEach((e) => {
            `kbd` in e.dataset || (e.dataset.kbd = ``);
          });
      },
      !0,
    ),
      addEventListener(
        `pointerdown`,
        () =>
          e().forEach((e) => {
            `kbd` in e.dataset && delete e.dataset.kbd;
          }),
        !0,
      ));
  }
  async function Te() {
    if (
      (F(),
      !H() &&
        !sessionStorage.getItem(`biliglade:off`) &&
        document.documentElement.classList.add(`biliglade-ads-hide`),
      re(),
      we(),
      z())
    )
      return q();
    let e = ye();
    if (e)
      return Y(
        N(`space`),
        (t, n) =>
          new t.SpaceApp(
            n,
            Number(e[1]),
            e[2] === `dynamic`
              ? `dynamic`
              : /favlist/.test(e[2] || ``)
                ? `fav`
                : /bangumi/.test(e[2] || ``)
                  ? `bangumi`
                  : /channel/.test(e[2] || ``)
                    ? `season`
                    : /video|upload/.test(e[2] || ``)
                      ? `video`
                      : `home`,
          ),
        !1,
      );
    if (be()) return Y(N(`message`), (e, t) => new e.MessageApp(t));
    if (xe()) return Y(N(`history`), (e, t) => new e.HistoryApp(t));
    if (Se()) return Y(N(`feed`), (e, t) => new e.FeedApp(t));
    if (he()) return q(`search`);
    if (ge()) return q(`live`);
    if (!R() && ve()) return q(`page`);
    if (!R()) return;
    if (sessionStorage.getItem(`biliglade:off`) || H()) {
      J();
      return;
    }
    let t = L(),
      n = w(),
      r = N(`home`);
    r.catch(() => {});
    let i = await l();
    if (!i.enabled) return (t.remove(), n(), Q());
    S(!0);
    let a = await X(
      `home`,
      () =>
        r.then((e) => {
          let t = new e.BiliGladeApp(i);
          return (document.documentElement.append(t.host), t);
        }),
      () => Z(t, x()),
    );
    a &&
      u((e, t) => {
        e.enabled === t.enabled ? a.update(e) : location.reload();
      });
  }
  async function Y(e, t, n = !0) {
    if ((e.catch(() => {}), sessionStorage.getItem(`biliglade:off`) || H())) {
      J();
      return;
    }
    let r = L(),
      i = n ? w() : () => {},
      a = await l();
    if (!a.enabled || !a.watch) return (r.remove(), i(), n ? Q() : void 0);
    n && S(!0);
    let o = await X(
      location.hostname.split(`.`)[0] + location.pathname,
      () =>
        e.then((e) => {
          let n = t(e, a);
          return (document.documentElement.append(n.shell.host), n);
        }),
      () => Z(r, n && x()),
    );
    o &&
      u((e, t) => {
        e.enabled !== t.enabled || e.watch !== t.watch ? location.reload() : o.update(e);
      });
  }
  async function X(e, t, n) {
    try {
      let n = null;
      try {
        n = localStorage.getItem(`biliglade:test-throw`);
      } catch {}
      if (n && e.startsWith(n)) throw Error(`biliglade:test-throw ${e}`);
      return await t();
    } catch (t) {
      console.error(`[BiliGlade] 页面模块挂载失败，这一页回到 B 站原版：`, e, t);
      for (let e of [`biliglade-root`, `biliglade-watch-top`, `biliglade-bg`])
        document.getElementById(e)?.remove();
      try {
        n();
      } catch {}
      return null;
    }
  }
  function Z(e, t) {
    (e.remove(),
      document.documentElement.style.removeProperty(`background`),
      document.documentElement.classList.remove(`biliglade-ads-hide`, `biliglade-reduce`),
      document.getElementById(`biliglade-global-css`)?.remove(),
      t && (sessionStorage.setItem(`biliglade:off`, `err`), location.reload()));
  }
  function Q() {
    x() && (S(!1), location.reload());
  }
  var Ee = `"Geist", "BiliGlade Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif`;
  function $(e) {
    let t = document.documentElement,
      n = e.enabled,
      r = n && e.bodyFont ? `"${e.bodyFont}", ` : ``,
      i = r + Ee,
      a = (e, n) => {
        n ? t.style.setProperty(e, n) : t.style.removeProperty(e);
      };
    (a(`--biliglade-sans`, r ? i : null),
      a(`--biliglade-title`, n && e.titleFont === `sans` ? i : null),
      a(`--biliglade-mono`, n && !e.monoNum ? i : null));
    try {
      n && e.cdn ? localStorage.setItem(`biliglade:cdn`, e.cdn) : localStorage.removeItem(`biliglade:cdn`);
    } catch {}
    a(`--biliglade-zoom`, n && e.zoom !== 100 ? String(e.zoom / 100) : null);
  }
  !H() &&
    !sessionStorage.getItem(`biliglade:off`) &&
    (l()
      .then((e) => {
        ($(e), I(e));
      })
      .catch(() => {}),
    u((e) => {
      ($(e), I(e));
    }));
  var De = [
    [
      `BewlyBewly`,
      () => !!document.getElementById(`bewly`) || document.documentElement.classList.contains(`bewly-design`),
    ],
  ];
  function Oe() {
    if (window.top !== window) return;
    let e = `biliglade:conflict-ok`,
      t = () => {
        let t = De.filter(([, e]) => {
          try {
            return e();
          } catch {
            return !1;
          }
        }).map(([e]) => e);
        if (!t.length) return;
        try {
          if (localStorage.getItem(e) === t.join(`,`)) return;
        } catch {}
        console.warn(`[BiliGlade] 检测到同类扩展：`, t.join(`、`));
        let n = document.createElement(`div`);
        (n.setAttribute(`role`, `alert`),
          (n.style.cssText = `position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:2147483647;display:flex;gap:12px;align-items:center;max-width:min(640px,calc(100vw - 32px));padding:12px 16px;border-radius:14px;background:#17181a;color:#fff;font:13px/1.5 system-ui,"Microsoft YaHei",sans-serif;box-shadow:0 8px 32px rgb(0 0 0/.28)`));
        let r = document.createElement(`span`);
        r.textContent = `检测到 ${t.join(`、`)} 也在改 B 站页面，和本扩展同时开启会互相覆盖，部分页面会显示成原版。请在浏览器扩展管理里停用其中一个。`;
        let i = document.createElement(`button`);
        ((i.type = `button`),
          (i.textContent = `知道了`),
          (i.style.cssText = `flex:none;border:0;border-radius:99em;padding:6px 12px;background:#fff;color:#17181a;font:inherit;cursor:pointer`),
          (i.onclick = () => {
            try {
              localStorage.setItem(e, t.join(`,`));
            } catch {}
            n.remove();
          }),
          n.append(r, i),
          document.documentElement.append(n));
      },
      n = () => setTimeout(t, 2500);
    document.readyState === `loading` ? document.addEventListener(`DOMContentLoaded`, n, { once: !0 }) : n();
  }
  (H() || Oe(), Te().catch((e) => console.error(`[BiliGlade]`, e)));
})();
