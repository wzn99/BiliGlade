import { presetNames, presetShaders, presetColors } from "./background-presets.js";
import { connected, withExtension } from "./extension-context.js";
import { watchingPanel } from "./watching.js";
import { organizePreferences, commentInfoSwitch } from "./preferences.js";
var e = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21],
  t = Array.from({ length: 64 }, (e, t) => Math.floor(Math.abs(Math.sin(t + 1)) * 2 ** 32) >>> 0);
function n(n) {
  let r = new TextEncoder().encode(n),
    i = ((r.length + 8) >>> 6) + 1,
    a = new Uint32Array(i * 16);
  (r.forEach((e, t) => {
    a[t >> 2] |= e << ((t % 4) * 8);
  }),
    (a[r.length >> 2] |= 128 << ((r.length % 4) * 8)),
    (a[i * 16 - 2] = (r.length * 8) >>> 0),
    (a[i * 16 - 1] = Math.floor(r.length / 536870912)));
  let o = 1732584193,
    s = 4023233417,
    c = 2562383102,
    l = 271733878;
  for (let n = 0; n < a.length; n += 16) {
    let r = o,
      i = s,
      u = c,
      d = l;
    for (let o = 0; o < 64; o++) {
      let s, c;
      o < 16
        ? ((s = (i & u) | (~i & d)), (c = o))
        : o < 32
          ? ((s = (d & i) | (~d & u)), (c = (5 * o + 1) % 16))
          : o < 48
            ? ((s = i ^ u ^ d), (c = (3 * o + 5) % 16))
            : ((s = u ^ (i | ~d)), (c = (7 * o) % 16));
      let l = e[(o >> 4) * 4 + (o % 4)],
        f = (r + s + t[o] + a[n + c]) >>> 0;
      ((r = d), (d = u), (u = i), (i = (i + ((f << l) | (f >>> (32 - l)))) >>> 0));
    }
    ((o = (o + r) >>> 0), (s = (s + i) >>> 0), (c = (c + u) >>> 0), (l = (l + d) >>> 0));
  }
  return [o, s, c, l]
    .map((e) =>
      Array.from({ length: 4 }, (t, n) => ((e >>> (n * 8)) & 255).toString(16).padStart(2, `0`)).join(``),
    )
    .join(``);
}
var r = `biliglade:native-guard`;
function i(e) {
  try {
    localStorage.setItem(r, e ? `1` : `0`);
  } catch {}
}
var a = `https://api.bilibili.com`;
async function o(e, t = {}) {
  let n = new URLSearchParams(Object.entries(t).map(([e, t]) => [e, String(t)])),
    r = `${a}${e}${n.size ? `?${n}` : ``}`,
    o = await fetch(r, { credentials: `include` });
  if ((o.status === 412 && i(!1), !o.ok)) throw Error(`HTTP ${o.status}`);
  let s = await o.json();
  if ((s.code === -352 && i(!1), s.code !== 0)) throw Error(s.message || `code ${s.code}`);
  return s.data;
}
var s = [
    46, 47, 18, 2, 53, 8, 23, 32, 15, 50, 10, 31, 58, 3, 45, 35, 27, 43, 5, 49, 33, 9, 42, 19, 29, 28, 14, 39,
    12, 38, 41, 13, 37, 48, 7, 16, 24, 55, 40, 61, 26, 17, 0, 1, 60, 51, 30, 4, 22, 25, 54, 21, 56, 59, 6, 63,
    57, 62, 11, 36, 20, 34, 44, 52,
  ],
  c = null,
  l = null;
function u() {
  return (
    (l ??= fetch(`${a}/x/web-interface/nav`, { credentials: `include` })
      .then((e) => e.json())
      .then((e) => e.data)
      .catch((err) => {
        l = null;
        throw err;
      })),
    l
  );
}
function d() {
  return (
    (c ??= u()
      .then(({ wbi_img: e }) => {
        let t = (e) => e.slice(e.lastIndexOf(`/`) + 1).split(`.`)[0],
          n = t(e.img_url) + t(e.sub_url);
        return s
          .map((e) => n[e])
          .join(``)
          .slice(0, 32);
      })
      .catch((err) => {
        c = null;
        l = null;
        throw err;
      })),
    c
  );
}
export async function signedApiUrl(e, t) {
  let r = await d(),
    i = {
      ...Object.fromEntries(Object.entries(t).map(([e, t]) => [e, String(t)])),
      wts: String(Math.round(Date.now() / 1e3)),
    },
    o = Object.keys(i)
      .sort()
      .map((e) => `${encodeURIComponent(e)}=${encodeURIComponent(i[e].replace(/[!'()*]/g, ``))}`)
      .join(`&`);
  return `${a}${e}?${o}&w_rid=${n(o + r)}`;
}
async function f(e, t) {
  let s = await (await fetch(await signedApiUrl(e, t), { credentials: `include` })).json();
  if (s.code !== 0) throw Error(s.message || `code ${s.code}`);
  return s.data;
}
var p = () => document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1] ?? ``;
async function m(e, t) {
  let n = new URLSearchParams(Object.entries({ ...t, csrf: p() }).map(([e, t]) => [e, String(t)])),
    r = await (await fetch(`${a}${e}`, { method: `POST`, credentials: `include`, body: n })).json();
  if (r.code !== 0) throw Error(r.message || `code ${r.code}`);
  return r.data;
}
var h = `4409e2ce8ffd12b8`,
  g = `59b43e04ad6965f34319062b478f83dd`;
function _(e) {
  let t = new URLSearchParams();
  for (let [n, r] of Object.entries({ ...e, appkey: h, ts: Math.floor(Date.now() / 1e3) }))
    t.set(n, String(r));
  return (t.sort(), `${t.toString()}&sign=${n(t.toString() + g)}`);
}
function v(e) {
  let t = /^([\d.]+)\s*(万|亿)?/.exec(String(e || ``).trim());
  return t ? Math.round(parseFloat(t[1]) * (t[2] === `亿` ? 1e8 : t[2] === `万` ? 1e4 : 1)) : 0;
}
var y = {
    feed: `https://app.bilibili.com/x/v2/feed/index`,
    dislike: `https://app.bilibili.com/x/feed/dislike`,
    undislike: `https://app.bilibili.com/x/feed/dislike/cancel`,
    qr: `https://passport.bilibili.com/x/passport-tv-login/qrcode/auth_code`,
    poll: `https://passport.bilibili.com/x/passport-tv-login/qrcode/poll`,
  },
  b = (e) =>
    withExtension(() => chrome.runtime.sendMessage(e), { ok: false, error: "扩展已更新，请刷新此页" }),
  x = () => b({ biliglade: `app`, op: `state` }),
  S = () => b({ biliglade: `app`, op: `revoke` });
async function C(e, t) {
  let n = await (globalThis.content?.fetch ?? fetch)(e, {
    method: `POST`,
    credentials: `omit`,
    headers: { "Content-Type": `application/x-www-form-urlencoded` },
    body: _({ local_id: 0, ...t }),
  });
  if (!n.ok) throw Error(`HTTP ${n.status}`);
  return n.json();
}
async function w() {
  let e = await C(y.qr, {});
  return e.code === 0
    ? { ok: !0, url: String(e.data.url), code: String(e.data.auth_code) }
    : { ok: !1, error: e.message || `code ${e.code}` };
}
async function T(e) {
  let t = await C(y.poll, { auth_code: e.replace(/[^0-9a-f]/gi, ``) });
  return t.code === 0
    ? (await b({
        biliglade: `app`,
        op: `save`,
        key: String(t.data.access_token),
        mid: Number(t.data.mid) || 0,
        expiresIn: Number(t.data.expires_in) || 0,
      }),
      { ok: !0, state: `done`, mid: Number(t.data.mid) || 0 })
    : {
        ok: !0,
        state:
          t.code === 86038 ? `expired` : t.code === 86090 ? `scanned` : t.code === 86039 ? `wait` : `error`,
        error: t.message,
      };
}
var E = (e) => ({
  bvid: e.bvid,
  cid: e.cid,
  title: e.title,
  cover: e.cover,
  duration: e.duration,
  author: e.author,
  mid: e.mid,
  face: ``,
  views: v(e.views),
  danmaku: v(e.danmaku),
  pubdate: 0,
  reason: e.reason,
  aid: e.aid,
  goto: `app`,
  trackId: `app`,
});
async function D(e) {
  let t = await b({ biliglade: `app`, op: `feed`, idx: e });
  if (!t?.ok) throw Error(t?.error || `推荐加载失败`);
  return { list: (t.items ?? []).map(E), next: t.next || e, personal: !!t.personal };
}
async function O(e, t, n = !1) {
  if (!e.aid) return;
  let r = await b({ biliglade: `app`, op: `dislike`, aid: e.aid, mid: e.mid, reason: t, cancel: n });
  if (!r?.ok) throw Error(r?.error === `未授权` ? `还没扫码授权 App 推荐` : r?.error || `反馈失败`);
}
var k = (e) =>
  String(e ?? ``)
    .replace(/^\/\//, `https://`)
    .replace(/^http:/, `https:`);
function A(e) {
  let t = e.history ?? {},
    n = t.business ?? ``,
    r = n === `archive` ? t.oid : (n === `pgc` && t.epid) || t.oid,
    i = e.uri || ``;
  (!i && n === `archive` && (i = `https://www.bilibili.com/video/${t.bvid}`),
    !i && n === `live` && (i = `https://live.bilibili.com/${t.oid}`),
    !i && n === `article` && (i = `https://www.bilibili.com/read/cv${t.oid}`),
    !i && n === `pgc` && (i = `https://www.bilibili.com/bangumi/play/ep${t.epid}`));
  let a =
    t.dt === 1 || t.dt === 3 || t.dt === 5 || t.dt === 7
      ? `手机`
      : t.dt === 4 || t.dt === 6
        ? `平板`
        : t.dt === 33
          ? `电视`
          : `电脑`;
  return {
    kid: `${n}_${r}`,
    kind: n,
    title: e.title || e.show_title || ``,
    cover: k(e.cover || e.covers?.[0]),
    author: e.author_name ?? ``,
    mid: e.author_mid ?? 0,
    face: k(e.author_face),
    url: k(i),
    viewAt: e.view_at ?? 0,
    progress: e.progress ?? 0,
    duration: e.duration ?? 0,
    badge: e.badge ?? ``,
    device: a,
    live: n === `live` && e.live_status === 1,
  };
}
async function j(e, t) {
  let n = await o(`/x/web-interface/history/cursor`, {
      type: e,
      ps: 30,
      max: t?.max ?? 0,
      view_at: t?.view_at ?? 0,
      business: t?.business ?? ``,
    }),
    r = (n.list ?? []).map(A),
    i = n.cursor;
  return {
    list: r,
    cursor:
      r.length && i && (i.max || i.view_at)
        ? { max: i.max, view_at: i.view_at, business: i.business ?? `` }
        : null,
  };
}
async function M(e, t) {
  let n = await o(`/x/web-interface/history/search`, { pn: t, keyword: e, business: `all` });
  return { list: (n.list ?? []).map(A), more: !!n.has_more };
}
var N = (e) => m(`/x/v2/history/delete`, { kid: e }),
  P = () => m(`/x/v2/history/clear`, {}),
  ee = () => o(`/x/v2/history/shadow`),
  F = (e) => m(`/x/v2/history/shadow/set`, { switch: String(e) }),
  I = (e) =>
    String(e ?? ``)
      .replace(/^\/\//, `https://`)
      .replace(/^http:/, `https:`);
function dyEmote(e) {
  let t = {};
  for (let n of e ?? []) {
    if (n?.type !== `RICH_TEXT_NODE_TYPE_EMOJI`) continue;
    let m = n.emoji ?? {},
      r = m.webp_url || m.gif_url || m.icon_url || m.url,
      i = n.text ?? n.orig_text;
    r &&
      i &&
      (t[i] = {
        u: I(r),
        s: Number(m.size) || 1,
        t: Number(m.type) || 1,
        j: I(m.jump_url || n.jump_url),
        jt: m.jump_title || ``,
      });
  }
  return t;
}
function dyLum(c) {
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(c || ``));
  if (!m) return 1;
  let h = m[1],
    v =
      h.length === 3
        ? [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16))
        : [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (0.299 * v[0] + 0.587 * v[1] + 0.114 * v[2]) / 255;
}
function dyDark(cs) {
  let p = (cs || []).filter(Boolean).sort((a, b) => dyLum(a) - dyLum(b));
  if (!p.length) return ``;
  let c = p[0];
  if (dyLum(c) <= 0.62) return c;
  let m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c);
  if (!m) return c;
  let h = m[1],
    v =
      h.length === 3
        ? [0, 1, 2].map((i) => parseInt(h[i] + h[i], 16))
        : [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)),
    k = 0.45,
    o = v.map((x) => Math.round(x * (1 - k) + 22 * k));
  return `#${o.map((x) => x.toString(16).padStart(2, `0`)).join(``)}`;
}
function dyDec(a) {
  let fan = a?.decorate,
    cd = a?.decorate_card ?? a?.decoration_card,
    d = fan ?? cd;
  if (!d) return null;
  let f = d.fan ?? {},
    imgs = [d.card_url, d.image_enhance, d.big_card_url]
      .map(I)
      .filter((e, t, s) => !!e && s.indexOf(e) === t)
      .map((e) => (/@/.test(e) ? e : `${e}@220w_66h.webp`)),
    cf = f.color_format?.colors;
  return !imgs.length && f.number == null
    ? null
    : {
        fan: !!fan,
        dn: dyDark((Array.isArray(cf) && cf.length ? cf : []).concat(f.color ? [f.color] : [])),
        imgs,
        name: d.name ?? ``,
        num: f.number > 0 ? (f.num_str ?? ``) + String(f.number).padStart(6, `0`) : ``,
        color: f.color ?? ``,
        grad: Array.isArray(cf) && cf.length ? cf : [],
        url: I(d.jump_url),
      };
}
function dyPictureRefs(nodes, text) {
  if (!text.includes("查看图片")) return [];
  const refs = [];
  let mid,
    cursor = 0;
  for (const node of nodes ?? []) {
    const label = node.text || node.orig_text || "";
    if (node.type === "RICH_TEXT_NODE_TYPE_AT") mid = node.rid;
    if (!/^查看图片(?:[(（]\d+[)）])?$/.test(label)) continue;
    const start = text.indexOf(label, cursor);
    if (start < 0) continue;
    cursor = start + label.length;
    const pics = (node.pics ?? [])
      .map((pic) => I(pic.src || pic.url))
      .filter((url) => /^https:\/\//.test(url));
    const segment = text.slice(0, cursor).split("//").pop();
    if (pics.length || (mid && segment.startsWith("@") && segment.includes(":"))) {
      refs.push({ start, label, pics, mid, source: segment.slice(segment.indexOf(":") + 1).trim() });
    }
  }
  return refs;
}
function chargeLabel(button, hint) {
  const direct = button.match(/^(?:立即|去)?(?:充电\s*)?(\d+(?:\.\d{1,2})?)\s*元(?:\s*充电)?$/);
  if (direct && Number(direct[1]) > 0) return direct[1] + "元充电";
  // Only infer a single explicit tier, never a discount or an unrelated amount.
  const tiers = [...hint.matchAll(/(\d+(?:\.\d{1,2})?)\s*元\s*档/g)];
  if (tiers.length === 1 && Number(tiers[0][1]) > 0) return tiers[0][1] + "元充电";
  return "查看档位";
}
function lockedDynamic(major, author, item, block) {
  const badge = author.icon_badge?.text;
  const exclusive = badge === "充电专属";
  // An exclusive badge can also appear on a fully unlocked post.
  if (
    !block &&
    major.type !== "MAJOR_TYPE_BLOCKED" &&
    !(
      exclusive &&
      !item.text &&
      !item.title &&
      !item.pics.length &&
      !item.video &&
      !item.article &&
      !item.link &&
      !item.live &&
      !item.orig
    )
  )
    return;
  const label = (value) => {
    const text = typeof value === "string" ? value : value?.text;
    return typeof text === "string" ? text.trim() : "";
  };
  const title = label(block?.title);
  const hint =
    label(block?.hint_message) || label(block?.hint) || label(block?.desc) || label(block?.subtitle);
  const button = label(block?.button);
  const charge = exclusive || [title, hint, button].some((text) => text.includes("充电"));
  return {
    charge,
    action: charge ? chargeLabel(button, hint) : "查看详情",
    title: title || (charge ? "充电专属动态" : "暂时无法查看这条动态"),
    hint: hint || (charge ? "加入 UP 主的对应充电档位后即可查看" : "前往动态详情了解原因"),
  };
}
function L(e) {
  if (!e?.modules) return null;
  let t = e.modules,
    n = t.module_author ?? {},
    r = t.module_dynamic ?? {},
    i = t.module_stat ?? {},
    a = r.major ?? {},
    o = a.opus,
    s = (o?.summary?.text ?? r.desc?.text ?? ``).trim(),
    c = {
      id: e.id_str,
      pinned: /置顶/.test(String(t.module_tag?.text ?? ``)),
      type: e.type,
      author: n.name ?? ``,
      face: I(n.face),
      mid: n.mid ?? 0,
      ts: n.pub_ts ?? 0,
      time: n.pub_time ?? ``,
      text: s,
      pictureRefs: dyPictureRefs(o?.summary?.rich_text_nodes ?? r.desc?.rich_text_nodes, s),
      dec: dyDec(n),
      em: { ...dyEmote(r.desc?.rich_text_nodes), ...dyEmote(o?.summary?.rich_text_nodes) },
      pend: I(n.pendant?.image_enhance || n.pendant?.image),
      title: o?.title || void 0,
      pics: [],
      cmtType: Number(e.basic?.comment_type) || 0,
      cmtOid: String(e.basic?.comment_id_str ?? ``),
      stat: {
        comment: i.comment?.count ?? 0,
        forward: i.forward?.count ?? 0,
        like: i.like?.count ?? 0,
        liked: !!i.like?.status,
      },
      url: `https://www.bilibili.com/opus/${e.id_str}`,
    };
  if (a.archive) {
    let e = a.archive,
      t = e.is_ad === !0 || !!e.ad_info || !!e.business_info || void 0;
    ((c.video = {
      bvid: e.bvid,
      title: e.title,
      cover: I(e.cover),
      dur: e.duration_text ?? ``,
      play: e.stat?.play ?? ``,
      desc: e.desc ?? ``,
      ad: t,
    }),
      (c.url = `https://www.bilibili.com/video/${e.bvid}`));
  }
  if (!c.video && a.ugc_season) {
    let e = a.ugc_season,
      t = String(e.jump_url ?? ``).match(/\/video\/(BV[0-9A-Za-z]{10})/);
    t &&
      ((c.video = {
        bvid: t[1],
        title: e.title ?? ``,
        cover: I(e.cover),
        dur: e.duration_text ?? ``,
        play: e.stat?.play ?? ``,
        desc: [`合集`, e.sub_title ?? e.desc ?? ``].filter(Boolean).join(` · `),
      }),
      (c.url = `https://www.bilibili.com/video/${t[1]}`));
  }
  const pictures = o?.pics ?? a.draw?.items;
  if (pictures) {
    c.pics = pictures.map((pic) => I(pic.url || pic.src));
    c.picRatios = pictures.map((pic) => (pic.width || pic.img_width) / (pic.height || pic.img_height) || 0);
  }
  if (a.article) {
    let e = a.article;
    c.article = { title: e.title, cover: I(e.covers?.[0]), desc: e.desc ?? ``, url: I(e.jump_url) };
  }
  if (a.live_rcmd) {
    let e = {};
    try {
      e = JSON.parse(a.live_rcmd.content || `{}`);
    } catch {}
    let t = e.live_play_info ?? {},
      n = I(t.link || (t.room_id ? `https://live.bilibili.com/${t.room_id}` : ``));
    ((c.live = {
      title: t.title ?? ``,
      cover: I(t.cover),
      url: n,
      on: t.live_status === 1 || e.live_status === 1 || !!t.live_start_time,
      meta: [t.area_name, t.watched_show?.text_large].filter(Boolean).join(` · `),
    }),
      n && (c.url = n));
  } else if (a.live) {
    let e = a.live;
    ((c.live = {
      title: e.title ?? ``,
      cover: I(e.cover),
      url: I(e.jump_url),
      on: e.live_state === 1,
      meta: [e.desc_first, e.desc_second].filter(Boolean).join(` · `),
    }),
      c.live.url && (c.url = c.live.url));
  }
  let l = a.ugc_season ?? a.pgc ?? a.courses ?? a.music ?? a.common;
  if (!c.video && !c.live && !c.article && l) {
    let e = a.ugc_season
      ? `合集`
      : a.pgc
        ? `番剧`
        : a.courses
          ? `课程`
          : a.music
            ? `音乐`
            : l.badge?.text || ``;
    ((c.link = {
      title: l.title ?? ``,
      cover: I(l.cover?.url || l.cover || l.cover_url || l.icon_url),
      desc: l.desc ?? l.sub_title ?? l.label ?? ``,
      url: I(l.jump_url),
      kind: e,
    }),
      c.link.url && (c.url = c.link.url));
  }
  return (
    e.orig && (c.orig = L(e.orig)),
    (c.locked = lockedDynamic(a, n, c, a.blocked ?? t.module_blocked)),
    c
  );
}
async function R(e, t) {
  let n = await o(`/x/polymer/web-dynamic/v1/feed/space`, {
    host_mid: e,
    offset: t,
    timezone_offset: -480,
    features: `itemOpusStyle,listOnlyfans,onlyfansAssetsV2`,
  });
  return { list: (n.items ?? []).map(L).filter(Boolean), offset: n.offset ?? ``, more: !!n.has_more };
}
async function z(e, t, n = 0) {
  let r = {
    type: e,
    offset: t,
    timezone_offset: -480,
    features: `itemOpusStyle,listOnlyfans,onlyfansAssetsV2`,
  };
  n && (r.host_mid = n);
  let i = await o(`/x/polymer/web-dynamic/v1/feed/all`, r);
  return {
    list: (i.items ?? []).map(L).filter(Boolean),
    offset: i.offset ?? ``,
    more: !!i.has_more,
    baseline: i.update_baseline ?? ``,
  };
}
async function te() {
  let e = await o(`/x/polymer/web-dynamic/v1/portal`),
    t = (Array.isArray(e.up_list) ? e.up_list : (e.up_list?.items ?? [])).map((e) => ({
      mid: e.mid,
      name: e.uname,
      face: I(e.face),
      fresh: !!e.has_update,
    })),
    n = (e.live_users?.items ?? []).map((e) => ({
      mid: e.mid,
      name: e.uname,
      face: I(e.face),
      title: e.title ?? ``,
      url: I(e.jump_url || `https://live.bilibili.com/${e.room_id}`),
    }));
  return { ups: t, live: n, liveCount: e.live_users?.count ?? n.length };
}
async function B(e, t) {
  return ((await o(`/x/relation/followings/search`, { vmid: e, pn: 1, ps: 30, name: t })).list ?? []).map(
    (e) => ({ mid: e.mid, name: e.uname, face: I(e.face), fresh: !1 }),
  );
}
var V = (e) =>
    String(e ?? ``)
      .replace(/^\/\//, `https://`)
      .replace(/^http:/, `https:`),
  ne = { build: `0`, mobi_app: `web` };
async function H(e, t = {}) {
  let n = new URLSearchParams({
      ...ne,
      ...Object.fromEntries(Object.entries(t).map(([e, t]) => [e, String(t)])),
    }),
    r = await (await fetch(`${e}?${n}`, { credentials: `include` })).json();
  if (r.code !== 0) throw Error(r.message || r.msg || `code ${r.code}`);
  return r.data;
}
var re = (e) => ({ mid: e?.mid ?? 0, name: e?.nickname ?? e?.name ?? ``, face: V(e?.avatar ?? e?.face) }),
  ie = { video: `视频`, reply: `评论`, dynamic: `动态`, article: `专栏`, album: `动态` };
function seekUrl(e, t) {
  let n = String(e ?? ``);
  if (!n) return ``;
  let r = t == null ? `` : String(t).trim();
  return !r || r === `0` || n.includes(`#`) ? V(n) : V(`${n}#reply${r}`);
}
async function ae() {
  let [e, t] = await Promise.all([
    H(`https://api.vc.bilibili.com/x/im/web/msgfeed/unread`, { build: 0, mobi_app: `web` })
      .catch(() => H(`https://api.bilibili.com/x/msgfeed/unread`))
      .catch(() => ({})),
    H(`https://api.vc.bilibili.com/session_svr/v1/session_svr/single_unread`, {
      unread_type: 0,
      show_unfollow_list: 1,
      show_dustbin: 1,
    }).catch(() => ({})),
  ]);
  return {
    reply: e.reply ?? 0,
    at: e.at ?? 0,
    like: e.like ?? 0,
    system: e.sys_msg ?? 0,
    chat: (t.follow_unread ?? 0) + (t.unfollow_unread ?? 0),
  };
}
async function oe(e) {
  let t = await H(
    `https://api.bilibili.com/x/msgfeed/reply`,
    e ? { id: e.id, reply_time: e.time, platform: `web` } : { platform: `web` },
  );
  return {
    list: (t.items ?? []).map((e) => ({
      id: e.id,
      kind: `reply`,
      users: [re(e.user)],
      more: 0,
      time: e.reply_time,
      verb: `回复了我的${ie[e.item?.type] ?? `内容`}`,
      content: e.item?.source_content ?? ``,
      quote: e.item?.target_reply_content || e.item?.root_reply_content || e.item?.title || ``,
      title: e.item?.title ?? ``,
      image: V(e.item?.image),
      url: seekUrl(e.item?.uri, e.item?.source_id ?? e.item?.root_id),
    })),
    cursor: t.cursor && !t.cursor.is_end ? { id: t.cursor.id, time: t.cursor.time } : null,
  };
}
async function se(e) {
  let t = await H(`https://api.bilibili.com/x/msgfeed/at`, e ? { id: e.id, at_time: e.time } : {});
  return {
    list: (t.items ?? []).map((e) => ({
      id: e.id,
      kind: `at`,
      users: [re(e.user)],
      more: 0,
      time: e.at_time,
      verb: `在${ie[e.item?.type] ?? `内容`}中 @ 了我`,
      content: e.item?.source_content ?? ``,
      quote: e.item?.title ?? ``,
      title: e.item?.title ?? ``,
      image: V(e.item?.image),
      url: seekUrl(e.item?.uri, e.item?.source_id ?? e.item?.root_id),
    })),
    cursor: t.cursor && !t.cursor.is_end ? { id: t.cursor.id, time: t.cursor.time } : null,
  };
}
function likeTargetUrl(e) {
  let t = String(e?.uri ?? ``);
  if (!t) return ``;
  if (/dmid=/.test(t)) return V(t);
  let n =
    e?.item_id ??
    e?.rid ??
    (t.match(/#reply(\d+)/) ?? [])[1] ??
    (String(e?.native_uri ?? ``).match(/comment_root_id=(\d+)/) ?? [])[1];
  return seekUrl(t, n);
}
function likeNotification(entry) {
  const item = entry.item ?? {},
    users = (entry.users ?? []).map(re);
  const kind = item.business || ie[item.type];
  return {
    id: entry.id,
    kind: "like",
    users,
    more: Math.max(0, (entry.counts ?? 0) - users.length),
    time: entry.like_time,
    verb: kind ? "赞了我的" + kind : "赞了我",
    content: "",
    quote: item.target_reply_content || "",
    title: item.title ?? "",
    image: V(item.image),
    url: likeTargetUrl(item),
  };
}
async function ce(cursor) {
  const data = await H(
    "https://api.bilibili.com/x/msgfeed/like",
    cursor ? { id: cursor.id, like_time: cursor.time } : {},
  );
  const total = data.total ?? {},
    next = total.cursor;
  return {
    latest: cursor ? [] : (data.latest?.items ?? []).map(likeNotification),
    list: (total.items ?? []).map(likeNotification),
    cursor: next && !next.is_end ? { id: next.id, time: next.time } : null,
  };
}
function le(e) {
  let t = String(e ?? ``);
  if (t.startsWith(`{`))
    try {
      let e = JSON.parse(t);
      t = String(e.web ?? e.content ?? e.text ?? t);
    } catch {}
  return t;
}
async function ue(e, t) {
  let [n, r] = await Promise.all([
      H(`https://message.bilibili.com/x/sys-msg/query_user_notify`, {
        csrf: e,
        page_size: 20,
        ...(t ? { cursor: t.id } : {}),
      }),
      t
        ? Promise.resolve(null)
        : H(`https://message.bilibili.com/x/sys-msg/query_unified_notify`, { csrf: e, page_size: 10 }).catch(
            () => null,
          ),
    ]),
    i = (e, t) => ({
      id: e.id,
      kind: `system`,
      users: [],
      more: 0,
      time: Date.parse(String(e.time_at).replace(` `, `T`) + `+08:00`) / 1e3 || 0,
      verb: t ? `unified` : ``,
      content: le(e.content),
      quote: ``,
      title: e.title ?? ``,
      image: ``,
      url: V(e.card_link || ``),
    }),
    a = (n.system_notify_list ?? []).map((e) => i(e, !1)),
    o = a[a.length - 1],
    s = n.system_notify_list?.[0],
    c = a.length >= 20 && o ? { id: o.id, time: o.time } : null,
    l = a;
  if (r?.system_notify_list?.length) {
    let e = c ? o.time : 0;
    l = [...a, ...r.system_notify_list.map((e) => i(e, !0)).filter((t) => t.time >= e)].sort(
      (e, t) => t.time - e.time,
    );
  }
  return { list: l, cursor: c, top: Number(s?.cursor ?? s?.id ?? 0) };
}
async function de(e, t) {
  e && (await H(`https://message.bilibili.com/x/sys-msg/update_cursor`, { cursor: e, has_up: 0, csrf: t }));
}
async function fe(e, t, n) {
  let r = new URLSearchParams({
    talker_id: String(e),
    session_type: `1`,
    ack_seqno: String(t),
    build: `0`,
    mobi_app: `web`,
    csrf_token: n,
    csrf: n,
  });
  await fetch(`https://api.vc.bilibili.com/session_svr/v1/session_svr/update_ack`, {
    method: `POST`,
    credentials: `include`,
    body: r,
  });
}
var pe = (e) =>
  e.bvid
    ? `https://www.bilibili.com/video/${e.bvid}`
    : e.id && e.source === 5
      ? `https://www.bilibili.com/video/av${e.id}`
      : ``;
function me(e) {
  let t = e;
  if (
    (t && !Array.isArray(t) && typeof t == `object` && (t = t.content ?? t.text ?? ``),
    typeof t == `string` && t.trim().startsWith(`[`))
  )
    try {
      t = JSON.parse(t);
    } catch {}
  return (Array.isArray(t) ? t.map((e) => String(e?.text ?? ``)).join(``) : String(t ?? ``)).replace(
    /#\{([^}]*)\}\{[^}]*\}/g,
    `$1`,
  );
}
function he(e, t) {
  let n = {};
  try {
    n = JSON.parse(t);
  } catch {
    return { text: t, image: `` };
  }
  if (e === 1) return { text: n.content ?? ``, image: `` };
  if (e === 2) return { text: ``, image: V(n.url) };
  if (e === 5) return { text: `撤回了一条消息`, image: `` };
  if (e === 6) return { text: ``, image: V(n.url) };
  if (e === 18 || Array.isArray(n)) return { text: me(n), image: `` };
  let r = Array.isArray(n.modules)
      ? n.modules
          .map((e) => [String(e.title ?? ``), String(e.detail ?? e.text ?? ``)])
          .filter((e) => e[0] || e[1])
      : [],
    i = {
      title: String(n.title ?? n.main_title ?? n.name ?? ``),
      desc: String(n.text ?? n.summary ?? n.desc ?? n.sub_title ?? n.content ?? n.author ?? ``).replace(
        /#\{([^}]*)\}\{[^}]*\}/g,
        `$1`,
      ),
      cover: V(n.cover ?? n.thumb ?? n.pic_url ?? n.image_urls?.[0] ?? ``),
      url: V(n.jump_uri ?? n.jump_url ?? n.url ?? n.uri ?? pe(n)),
      rows: r,
      action: String(n.jump_text ?? n.jump_text_2 ?? ``),
    };
  return !i.title && !i.desc && !i.cover
    ? { text: `[暂不支持的消息类型]`, image: `` }
    : { text: ``, image: ``, card: i };
}
async function ge(e = 0) {
  let t = await H(`https://api.vc.bilibili.com/session_svr/v1/session_svr/get_sessions`, {
      session_type: 1,
      group_fold: 1,
      unfollow_fold: 0,
      sort_rule: 2,
      ...(e ? { end_ts: e } : {}),
    }),
    n = t.session_list ?? [],
    r = n
      .filter((e) => e.session_type === 1)
      .map((e) => ({
        talker: e.talker_id,
        unread: e.unread_count ?? 0,
        ts: e.session_ts ? Math.floor(e.session_ts / 1e6) : (e.last_msg?.timestamp ?? 0),
        maxSeq: Number(e.max_seqno) || 0,
        last: e.last_msg
          ? (() => {
              let t = he(e.last_msg.msg_type, e.last_msg.content);
              return t.text || (t.card ? `[卡片] ${t.card.title || t.card.desc}` : `[图片]`);
            })()
          : ``,
        person: e.account_info?.name
          ? { mid: e.talker_id, name: String(e.account_info.name), face: V(e.account_info.pic_url ?? ``) }
          : e.talker_id === 0
            ? { mid: 0, name: `系统提示`, face: `` }
            : void 0,
      }));
  await _e(r);
  let i = (n.length && Number(n[n.length - 1].session_ts)) || 0;
  return { list: r, more: !!t.has_more && !!i, endTs: i };
}
async function _e(e) {
  let t = e.filter((e) => !e.person && e.talker).map((e) => e.talker);
  if (!t.length) return;
  let n = await H(`https://api.vc.bilibili.com/account/v1/user/cards`, {
      uids: t.slice(0, 50).join(`,`),
    }).catch(() => []),
    r = new Map((n ?? []).map((e) => [e.mid, re(e)])),
    i = t.filter((e) => !r.get(e)?.name).slice(0, 10);
  (await Promise.all(
    i.map(async (e) => {
      let t = await H(`https://api.bilibili.com/x/web-interface/card`, { mid: e }).catch(() => null);
      t?.card?.name && r.set(e, { mid: e, name: String(t.card.name), face: V(t.card.face ?? ``) });
    }),
  ),
    e.forEach((e) => {
      let t = r.get(e.talker);
      !e.person && t?.name && (e.person = t);
    }));
}
async function ve(e, t) {
  let n = 0,
    r = 0;
  for (let i = 0; i < 25; i++) {
    let i = await H(`https://api.vc.bilibili.com/session_svr/v1/session_svr/get_sessions`, {
        session_type: 1,
        group_fold: 1,
        unfollow_fold: 0,
        sort_rule: 2,
        ...(n ? { end_ts: n } : {}),
      }),
      a = i.session_list ?? [];
    for (let n of a)
      n.session_type === 1 &&
        n.unread_count &&
        n.max_seqno &&
        (await fe(n.talker_id, Number(n.max_seqno), e).catch(() => {}), t?.(++r));
    if (((n = (a.length && Number(a[a.length - 1].session_ts)) || 0), !i.has_more || !n)) break;
  }
  return r;
}
async function ye(e) {
  return (
    (
      await H(`https://api.vc.bilibili.com/svr_sync/v1/svr_sync/fetch_session_msgs`, {
        talker_id: e,
        session_type: 1,
        size: 30,
      })
    ).messages ?? []
  )
    .map((e) => ({
      sender: e.sender_uid,
      type: e.msg_type,
      ...he(e.msg_type, e.content),
      ts: e.timestamp,
      key: String(e.msg_key),
      seq: Number(e.msg_seqno) || 0,
    }))
    .reverse();
}
async function be(e, t, n, r) {
  let i = crypto.randomUUID().toUpperCase(),
    a = new URLSearchParams({
      "msg[sender_uid]": String(e),
      "msg[receiver_type]": `1`,
      "msg[receiver_id]": String(t),
      "msg[msg_type]": `1`,
      "msg[msg_status]": `0`,
      "msg[content]": JSON.stringify({ content: n }),
      "msg[new_face_version]": `0`,
      "msg[dev_id]": i,
      "msg[timestamp]": String(Math.floor(Date.now() / 1e3)),
      from_firework: `0`,
      build: `0`,
      mobi_app: `web`,
      csrf_token: r,
      csrf: r,
    });
  return (
    (
      await (
        await fetch(`https://api.vc.bilibili.com/web_im/v1/web_im/send_msg`, {
          method: `POST`,
          credentials: `include`,
          body: a,
        })
      )
        .json()
        .catch(() => ({}))
    ).code === 0
  );
}
async function xe() {
  let e = (
    await fetch(`https://api.bilibili.com/x/web-interface/nav`, { credentials: `include` })
      .then((e) => e.json())
      .catch(() => null)
  )?.data;
  if (!e?.isLogin) return null;
  let t = e.level_info ?? {};
  return {
    mid: e.mid,
    name: e.uname ?? ``,
    face: String(e.face ?? ``).replace(/^http:/, `https:`),
    pendant: e.pendant,
    level: t.current_level ?? 0,
    exp: t.current_exp ?? 0,
    next: typeof t.next_exp == `number` ? t.next_exp : 0,
    coins: e.money ?? 0,
    bcoin: e.wallet?.bcoin_balance ?? 0,
    vip: e.vipStatus === 1,
    vipLabel: e.vip_label?.text || (e.vipStatus === 1 ? `大会员` : ``),
    vipColor: e.vip?.nickname_color || ``,
  };
}
var Se = () =>
  o(`/x/web-interface/nav/stat`).then((e) => ({
    following: e.following ?? 0,
    follower: e.follower ?? 0,
    dynamic: e.dynamic_count ?? 0,
  }));
async function Ce() {
  let e = await ae();
  return e.reply + e.at + e.like + e.system + e.chat;
}
var we = `biliglade:dyn-baseline`;
async function Te() {
  let e = localStorage.getItem(we);
  if (!e) {
    let e = await f(`/x/polymer/web-dynamic/v1/feed/all`, { type: `all`, page: 1, timezone_offset: -480 });
    return (e.update_baseline && localStorage.setItem(we, e.update_baseline), 0);
  }
  return (
    (await o(`/x/polymer/web-dynamic/v1/feed/all/update`, { type: `all`, update_baseline: e })).update_num ??
    0
  );
}
var Ee = () => localStorage.removeItem(we),
  De = () => document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1] ?? ``;
async function Oe() {
  let e = new URLSearchParams({ biliCSRF: De(), gourl: location.href });
  return (
    (
      await fetch(`https://passport.bilibili.com/login/exit/v2`, {
        method: `POST`,
        credentials: `include`,
        body: e,
      })
        .then((e) => e.json())
        .catch(() => null)
    )?.code === 0
  );
}
var ke = [`search`, `refresh`, `author`, `views`, `danmaku`, `ago`, `dur`, `reason`],
  Ae = [`hero`, `toolbar`, `feed`, `footer`],
  je = { hero: `搜索区`, toolbar: `分类栏`, feed: `视频列表`, footer: `页脚` };
function Me(e) {
  let t = [],
    n = (e) => {
      if (typeof e != `string`) return;
      let n = e;
      Ae.includes(n) && !t.includes(n) && t.push(n);
    };
  return (Array.isArray(e) && e.forEach(n), Ae.forEach(n), t);
}
var U = {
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
  homeOrder: [...Ae],
  appFeed: !1,
  rerank: !1,
  filters: { keywords: [], ups: [], minViews: 0, minDuration: 0 },
  bg: { mode: `random`, shader: `ridge`, intensity: 0.6 },
};
function Ne(e) {
  return typeof e == `string`
    ? e
        .replace(/[^\p{L}\p{N} ._-]/gu, ``)
        .replace(/\s+/g, ` `)
        .trim()
        .slice(0, 64)
    : ``;
}
function Pe(e) {
  let t = typeof e == `string` ? e.trim().toLowerCase() : ``;
  return /^[a-z0-9-]+(\.[a-z0-9-]+)*\.(bilivideo\.com|bilivideo\.cn|akamaized\.net)$/.test(t) ? t : ``;
}
function Fe(e) {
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
var W = `biliglade:settings`,
  Ie = `biliglade:bg-image`;
function G(e) {
  let { weather, intro, idDrag, ...t } = e ?? {};
  const bg = { ...U.bg, ...t.bg };
  if (!$e.includes(bg.shader)) bg.shader = U.bg.shader;
  if (Array.isArray(bg.pool)) bg.pool = bg.pool.filter((id) => id === "mine" || $e.includes(id));
  return {
    ...U,
    ...t,
    filters: { ...U.filters, ...(t.filters ?? {}) },
    bg,
    homeHide: Array.isArray(t.homeHide) ? ke.filter((e) => t.homeHide.includes(e)) : [],
    titleFont: t.titleFont === `sans` ? `sans` : `serif`,
    monoNum: t.monoNum !== !1,
    headHide: Fe(t.headHide),
    headOrder: Fe(t.headOrder),
    zoom: t.zoom === 110 || t.zoom === 120 ? t.zoom : 100,
    cmdK: t.cmdK !== !1,
    cdn: Pe(t.cdn),
    bodyFont: Ne(t.bodyFont),
    reduceMotion: t.reduceMotion === !0,
    wide: t.wide === !0,
    hideAds: t.hideAds !== !1,
    showFeedHot: t.showFeedHot === !0,
    msgRemind: t.msgRemind !== !1,
    homeOrder: Me(t.homeOrder),
    appFeed: t.appFeed === !0,
    rerank: t.rerank === !0,
    palette: `classic`,
  };
}
async function Le() {
  return G((await withExtension(() => chrome.storage.local.get(W), {}))[W]);
}
async function Re(e) {
  return withExtension(async () => {
    const current = await chrome.storage.local.get(W);
    const settings = G({ ...current[W], ...e });
    await chrome.storage.local.set({ [W]: settings });
    return settings;
  }, null);
}
function ze(e) {
  if (!connected()) return;
  chrome.storage.onChanged.addListener((t, n) => {
    n === `local` && t[W] && e(G(t[W].newValue), G(t[W].oldValue));
  });
}
function Be(e) {
  if (!e || typeof e != `object` || Array.isArray(e)) return null;
  let t = e,
    n = {},
    r = (e) => {
      typeof t[e] == `boolean` && (n[e] = t[e]);
    };
  (r(`enabled`),
    r(`hoverPreview`),
    r("recordSearchHistory"),
    r(`summaryEnabled`),
    r(`hideDanmakuList`), r(`hideWatchRecommendations`),
    r(`watch`),
    r(`autoWeb`),
    r(`webScroll`),
    r(`speedKeys`),
    r(`replyTree`),
    r(`monoNum`),
    r(`reduceMotion`),
    r(`wide`),
    r(`hideAds`),
    r(`showFeedHot`),
    r(`msgRemind`),
    r(`appFeed`),
    r(`rerank`),
    typeof t.bodyFont == `string` && (n.bodyFont = Ne(t.bodyFont)),
    Array.isArray(t.headHide) && (n.headHide = Fe(t.headHide)),
    Array.isArray(t.headOrder) && (n.headOrder = Fe(t.headOrder)),
    typeof t.cmdK == `boolean` && (n.cmdK = t.cmdK),
    typeof t.cdn == `string` && (n.cdn = Pe(t.cdn)),
    (t.zoom === 100 || t.zoom === 110 || t.zoom === 120) && (n.zoom = t.zoom),
    (t.titleFont === `serif` || t.titleFont === `sans`) && (n.titleFont = t.titleFont),
    (t.cols === 0 || t.cols === 4 || t.cols === 5) && (n.cols = t.cols),
    Array.isArray(t.homeHide) && (n.homeHide = ke.filter((e) => t.homeHide.includes(e))),
    Array.isArray(t.homeOrder) && (n.homeOrder = Me(t.homeOrder)),
    (t.theme === `auto` || t.theme === `light` || t.theme === `dark`) && (n.theme = t.theme));
  let i = (e) =>
      Array.isArray(e) ? e.filter((e) => typeof e == `string` && e.length <= 200).slice(0, 500) : void 0,
    a = (e, t) => (typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= t ? e : void 0),
    o = t.filters && typeof t.filters == `object` ? t.filters : {};
  ((n.filters = { ...U.filters }),
    (n.filters.keywords = i(o.keywords) ?? U.filters.keywords),
    (n.filters.ups = i(o.ups) ?? U.filters.ups),
    (n.filters.minViews = a(o.minViews, 1e10) ?? U.filters.minViews),
    (n.filters.minDuration = a(o.minDuration, 86400) ?? U.filters.minDuration));
  let s = t.bg && typeof t.bg == `object` ? t.bg : {},
    c = $e;
  return (
    (n.bg = {
      mode: [`random`, `fixed`, `image`, `off`].includes(s.mode) ? s.mode : U.bg.mode,
      shader: c.includes(s.shader) ? s.shader : U.bg.shader,
      intensity: a(s.intensity, 1) ?? U.bg.intensity,
      pool: Array.isArray(s.pool)
        ? [...c.filter((e) => s.pool.includes(e)), ...(s.pool.includes(`mine`) ? [`mine`] : [])]
        : [],
    }),
    G(n)
  );
}
async function Ve(e) {
  return withExtension(async () => {
    await chrome.storage.local.set({ [W]: G(e) });
    return true;
  }, false);
}
var Ze = `
precision mediump float;
uniform vec2 u_res; uniform vec3 u_c1; uniform vec3 u_c2; uniform vec3 u_c3; uniform vec3 u_bg;
float hash(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),u.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x), u.y); }
`,
  $e = Object.keys(presetNames),
  nt = presetNames,
  it = presetColors;
function rt(id) {
  return Ze + presetShaders[id];
}
var dt = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,
  pt = class {
    gl;
    id;
    prog;
    loc = {};
    position;
    lastTheme = NaN;
    constructor(e, t) {
      ((this.gl = e), (this.id = t));
      let n = (n, r) => {
          let i = e.createShader(n);
          return (
            e.shaderSource(i, r),
            e.compileShader(i),
            e.getShaderParameter(i, e.COMPILE_STATUS) ||
              console.warn(`[BiliGlade] shader`, t, e.getShaderInfoLog(i)),
            i
          );
        },
        r = e.createProgram();
      (e.attachShader(r, n(e.VERTEX_SHADER, dt)),
        e.attachShader(r, n(e.FRAGMENT_SHADER, rt(t))),
        e.linkProgram(r),
        (this.prog = r),
        (this.position = e.getAttribLocation(r, `p`)));
      let i = [`u_res`, `u_c1`, `u_c2`, `u_c3`, `u_bg`];
      for (let t of i) this.loc[t] = e.getUniformLocation(r, t);
    }
    bind() {
      let e = this.gl;
      e.useProgram(this.prog);
      let t = this.position;
      (e.enableVertexAttribArray(t), e.vertexAttribPointer(t, 2, e.FLOAT, !1, 0, 0));
    }
    draw(e, t, r) {
      let i = this.gl,
        a = this.loc,
        o = typeof r == `number` ? r : +(r === `dark`),
        s = (e, t) => e.map((e, n) => e + (t[n] - e) * o),
        c = this.lastTheme !== o;
      this.lastTheme = o;
      {
        let r = it.light[this.id],
          o = it.dark[this.id];
        (i.uniform2f(a.u_res, e, t),
          c &&
            (i.uniform3fv(a.u_bg, s(Array.from(r.bg), Array.from(o.bg))),
            i.uniform3fv(a.u_c1, s(Array.from(r.c[0]), Array.from(o.c[0]))),
            i.uniform3fv(a.u_c2, s(Array.from(r.c[1]), Array.from(o.c[1]))),
            i.uniform3fv(a.u_c3, s(Array.from(r.c[2]), Array.from(o.c[2])))));
      }
      i.drawArrays(i.TRIANGLES, 0, 3);
    }
  };
function mt(e) {
  let t = e.createBuffer();
  (e.bindBuffer(e.ARRAY_BUFFER, t),
    e.bufferData(e.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), e.STATIC_DRAW));
}
var ht = `biliglade:thumbs:v7`,
  gt = new Map(
    Object.entries(
      (() => {
        try {
          return JSON.parse(localStorage.getItem(ht) || `{}`);
        } catch {
          return {};
        }
      })(),
    ),
  ),
  _t = null,
  vt = null,
  yt = 0;
function bt(e, t) {
  return gt.get(`${e}:${t}`) ?? null;
}
function xt(e, t) {
  let n = `${e}:${t}`;
  if (gt.has(n)) return gt.get(n);
  if (!_t) {
    if (
      ((vt = document.createElement(`canvas`)),
      (vt.width = 160),
      (vt.height = 120),
      (_t = vt.getContext(`webgl`, { preserveDrawingBuffer: !0, antialias: !1 })),
      !_t)
    )
      return null;
    mt(_t);
  }
  let r = new pt(_t, e);
  (r.bind(), _t.viewport(0, 0, 160, 120), r.draw(160, 120, t));
  let i = vt.toDataURL(`image/jpeg`, 0.8);
  return (
    _t.deleteProgram(r.prog),
    gt.set(n, i),
    clearTimeout(yt),
    (yt = window.setTimeout(() => {
      try {
        localStorage.setItem(ht, JSON.stringify(Object.fromEntries(gt)));
      } catch {}
    }, 500)),
    i
  );
}
function q(e, t = {}, ...n) {
  let r = document.createElement(e);
  for (let [e, n] of Object.entries(t))
    n !== void 0 &&
      n !== !1 &&
      (e.startsWith(`on`) && typeof n == `function`
        ? r.addEventListener(e.slice(2), n)
        : e === `class`
          ? (r.className = String(n))
          : r.setAttribute(e, n === !0 ? `` : String(n)));
  for (let e of n) e && r.append(e);
  return r;
}
var St = new DOMParser();
function Ct(e, t) {
  let n = St.parseFromString(t ? `<svg xmlns="http://www.w3.org/2000/svg">${e}</svg>` : e, `text/html`);
  return [...(t ? n.body.firstElementChild : n.body).childNodes].map((e) => document.importNode(e, !0));
}
function wt(e, t) {
  e.replaceChildren(...Ct(t, e instanceof SVGElement));
}
function Tt(e, t) {
  e.append(...Ct(t, e instanceof SVGElement));
}
function Et(e, t) {
  let n = (e) => St.parseFromString(e.replace(/<[^>]*>/g, ``), `text/html`).body.textContent ?? ``,
    r = [];
  (t.split(/(<em class="suggest_high_light">[\s\S]*?<\/em>)/).forEach((e, t) => {
    if (e) {
      if (t % 2) {
        let t = document.createElement(`mark`);
        ((t.textContent = n(e)), r.push(t));
      } else r.push(document.createTextNode(n(e)));
    }
  }),
    e.replaceChildren(...r));
}
function Dt(e) {
  return Ct(e.trim(), !1)[0];
}
var Ot = /* @__PURE__ */ new Map(),
  J = (e) => {
    let t = Ot.get(e);
    return (
      t ||
        ((t = Dt(
          `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,
        )),
        Ot.set(e, t)),
      t.cloneNode(!0)
    );
  },
  Y = {
    logo: `<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M8 5v14M16 5v14M3 12h18"/>`,
    search: `<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>`,
    moments: `<g stroke-width="2"><path d="M12 12C10.8 8.2 11.8 4.3 15.6 3.7C18.4 4.6 18.6 8.8 12 12Z"/><path d="M12 12C15.8 10.8 19.7 11.8 20.3 15.6C19.4 18.4 15.2 18.6 12 12Z"/><path d="M12 12C13.2 15.8 12.2 19.7 8.4 20.3C5.6 19.4 5.4 15.2 12 12Z"/><path d="M12 12C8.2 13.2 4.3 12.2 3.7 8.4C4.6 5.6 8.8 5.4 12 12Z"/></g>`,
    message: `<g stroke-width="2"><path d="M5.2 16.7L5.2 15.5C5.6 12.8 6 10.2 6.6 8.4C7.1 6.9 8.3 5.8 9.4 4.9C9.9 4.5 10.2 4.3 10.4 4.2A1.75 1.75 0 0 1 13.6 4.2C13.8 4.3 14.1 4.5 14.6 4.9C15.7 5.8 16.9 6.9 17.4 8.4C18 10.2 18.4 12.8 18.8 15.5L18.8 16.7"/><path d="M3.6 16.7H20.4"/><path d="M9.2 18a2.8 2.8 0 0 0 5.6 0"/></g>`,
    fav: `<g stroke-width="1.869" transform="translate(0 .72) translate(12 12) scale(1.07) translate(-12 -12)"><path d="M11.49 4.16Q12 3.3 12.51 4.16L14.37 7.28Q14.88 8.14 15.86 8.36L19.39 9.16Q20.37 9.38 19.71 10.13L17.32 12.86Q16.66 13.61 16.75 14.61L17.08 18.22Q17.17 19.22 16.25 18.83L12.92 17.39Q12 17 11.08 17.39L7.75 18.83Q6.83 19.22 6.92 18.22L7.25 14.61Q7.34 13.61 6.68 12.86L4.29 10.13Q3.63 9.38 4.61 9.16L8.14 8.36Q9.12 8.14 9.63 7.28Z"/></g>`,
    heat: `<rect x="3.5" y="3.5" width="4.5" height="4.5" rx="1"/><rect x="9.75" y="3.5" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="16" y="3.5" width="4.5" height="4.5" rx="1"/><rect x="3.5" y="9.75" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="9.75" y="9.75" width="4.5" height="4.5" rx="1"/><rect x="16" y="9.75" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="3.5" y="16" width="4.5" height="4.5" rx="1"/><rect x="9.75" y="16" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="16" y="16" width="4.5" height="4.5" rx="1"/>`,
    history: `<g stroke-width="2.051" transform="translate(12 12) scale(0.975) translate(-12 -12)"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></g>`,
    sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>`,
    moon: `<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>`,
    refresh: `<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 5v6h-6"/>`,
    close: `<path d="M6 6l12 12M18 6 6 18"/>`,
    gear: `<g stroke-width="2.552" transform="translate(12 12) scale(0.784) translate(-12 -12)"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></g>`,
    block: `<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>`,
    image: `<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>`,
    folder: `<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`,
    arrow: `<path d="M7 17 17 7M9 7h8v8"/>`,
    back: `<path d="M15 6l-6 6 6 6"/>`,
    link: `<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>`,
    copy: `<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>`,
    user: `<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>`,
    later: `<g stroke-width="2" transform="translate(.29 0)"><path d="M19.9 8.8A8.5 8.5 0 1 0 19.9 15.2"/><path d="m10.6 8.9 4.4 3.1-4.4 3.1z"/></g>`,
    top: `<path d="M6 15l6-6 6 6"/><path d="M5 5h14"/>`,
    command: `<path d="M9 6.5a2.5 2.5 0 1 0-2.5 2.5H9V6.5Zm0 0v11m0-11h6m-6 11a2.5 2.5 0 1 1-2.5-2.5H9v2.5Zm0 0h6m0-11a2.5 2.5 0 1 1 2.5 2.5H15V6.5Zm0 0v11m0 0a2.5 2.5 0 1 0 2.5-2.5H15v2.5ZM9 9h6v6H9z"/>`,
    palette: `<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17" opacity=".0"/><path d="M15.5 8.5a5 5 0 0 0-7 7"/>`,
    zone: `<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>`,
    live: `<rect x="3.5" y="7" width="17" height="12.5" rx="2.5"/><path d="m8.5 3.5 3.5 3.5 3.5-3.5"/><circle cx="12" cy="13.25" r="2.25"/>`,
    vip: `<path d="M4 8.5l4 3.5 4-6 4 6 4-3.5-1.6 9.5H5.6z"/>`,
    creator: `<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>`,
    upload: `<g stroke-width="2"><path d="M8.2 9.8H6Q4 9.8 4 11.8V19Q4 21 6 21H18Q20 21 20 19V11.8Q20 9.8 18 9.8H15.8"/><path d="M12 14.4V6.6M8.2 6.6 12 2.6 15.8 6.6"/></g>`,
    wallet: `<rect x="3.5" y="6" width="17" height="13" rx="2.5"/><path d="M3.5 10h17M16 14.5h1.5"/>`,
    exit: `<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4"/><path d="M10 16l-4-4 4-4M6 12h10"/>`,
    share: `<path d="M14 5.5 20 11l-6 5.5"/><path d="M20 11H9.5A5.5 5.5 0 0 0 4 16.5V18"/>`,
    comment: `<path d="M20.5 15.5a2 2 0 0 1-2 2H8l-4.5 3.5V6.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2z"/>`,
    thumb: `<path d="M4.5 10.5h2.5v9H4.5z"/><path d="M7 19.5h9.1a2 2 0 0 0 1.95-1.56l1.1-4.7a2 2 0 0 0-1.95-2.44H13l.75-4.1A1.9 1.9 0 0 0 10.4 5.4L7 10.5"/>`,
  };
function kt(e) {
  return e >= 1e8
    ? `${(e / 1e8).toFixed(1).replace(/\.0$/, ``)}亿`
    : e >= 1e4
      ? `${(e / 1e4).toFixed(1).replace(/\.0$/, ``)}万`
      : String(e);
}
function At(e) {
  let t = Math.floor(e / 3600),
    n = Math.floor((e % 3600) / 60),
    r = e % 60,
    i = (e) => String(e).padStart(2, `0`);
  return t ? `${t}:${i(n)}:${i(r)}` : `${n}:${i(r)}`;
}
function jt(e) {
  if (!e) return ``;
  let t = Date.now() / 1e3 - e;
  if (t < 3600) return `${Math.max(1, Math.floor(t / 60))} 分钟前`;
  if (t < 86400) return `${Math.floor(t / 3600)} 小时前`;
  if (t < 2592e3) return `${Math.floor(t / 86400)} 天前`;
  let n = /* @__PURE__ */ new Date(e * 1e3);
  return `${n.getFullYear() === /* @__PURE__ */ new Date().getFullYear() ? `` : `${n.getFullYear()}-`}${n.getMonth() + 1}-${n.getDate()}`;
}
function Mt(e, t = !1) {
  if (!e) return `更早`;
  let n = (e) => {
      let t = new Date(e);
      return (t.setHours(0, 0, 0, 0), t.getTime());
    },
    r = Math.round((n(Date.now()) - n(e * 1e3)) / 864e5);
  if (r <= 0) return `今天`;
  if (r === 1) return `昨天`;
  if (t) {
    let t = /* @__PURE__ */ new Date(e * 1e3);
    return `${t.getMonth() + 1} 月 ${t.getDate()} 日`;
  }
  return r < 7 ? `本周` : `更早`;
}
var Nt = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`,
  Pt = `precision highp float;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec4 u_rect;    // x, y (左下角), w, h —— 画布像素，y 向上
uniform float u_rad;
uniform float u_span;   // rim 伸进去的距离（画布像素）
uniform vec3 u_bend;    // R/G/B 位移量（画布像素）
uniform float u_blur;   // 模糊半径（画布像素）
uniform float u_tint;   // 白色 tint alpha
uniform float u_sheen;  // 顶部光泽强度
uniform vec3 u_canvas;  // 页面底色
uniform float u_o;      // 背景强度

vec3 seen(vec2 px) {
  vec3 c = mix(u_canvas, texture2D(u_tex, px / u_res).rgb, u_o);
  float t = 1.0 - px.y / u_res.y;
  float a = t < 0.55 ? t : mix(0.55, 0.88, (t - 0.55) / 0.45);
  return mix(c, u_canvas, a);
}

float sdRound(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

// 和 feDisplacementMap 一样先位移再模糊。画布本身只有 ~0.45 倍分辨率，blur(2px) 只相当于 ~1 个画布像素，
// 4 个半像素对角取样（借双线性插值）就够了，比 3×3 高斯省一半以上的取样
vec3 tap(vec2 at) {
  vec2 o = vec2(u_blur * 0.5);
  return (seen(at + o) + seen(at - o) + seen(at + vec2(o.x, -o.y)) + seen(at + vec2(-o.x, o.y))) * 0.25;
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec3 bg = seen(fc);
  vec2 hb = u_rect.zw * 0.5;
  vec2 p = fc - (u_rect.xy + hb);
  float sd = sdRound(p, hb, u_rad);
  float inside = clamp(0.5 - sd, 0.0, 1.0);
  if (inside <= 0.0) { gl_FragColor = vec4(bg, 1.0); return; }

  vec2 e = vec2(1.0, 0.0);
  vec2 n = vec2(sdRound(p + e.xy, hb, u_rad) - sdRound(p - e.xy, hb, u_rad),
                sdRound(p + e.yx, hb, u_rad) - sdRound(p - e.yx, hb, u_rad));
  n /= max(length(n), 1e-5);
  float l = 1.0 - min(-sd / max(u_span, 1.0), 1.0);
  l = l * l * l * (l * (l * 6.0 - 15.0) + 10.0);
  vec2 d = n * pow(l, 1.6) * (127.0 / 255.0);   // 位移贴图 (C - 0.5)

  vec3 col = vec3(tap(fc + d * u_bend.r).r, tap(fc + d * u_bend.g).g, tap(fc + d * u_bend.b).b);
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col = clamp(mix(vec3(lum), col, 1.4), 0.0, 1.0);          // saturate(1.4)
  col = mix(col, vec3(1.0), u_tint);                         // rgb(255 255 255 / tint)
  float ty = (u_rect.y + u_rect.w - fc.y) / u_rect.w;        // 0 = 顶边
  float sh = 0.55 * clamp(1.0 - ty / 0.38, 0.0, 1.0) * u_sheen;
  col = mix(col, 1.0 - (1.0 - col) * (1.0 - sh), 0.8);       // SHEEN, mix-blend-mode: screen, opacity .8
  gl_FragColor = vec4(mix(bg, col, inside), 1.0);
}`,
  Ft = { rim: 18, bend: 36, blur: 2, aberration: 5, tint: 0.1 },
  It = class {
    gl;
    prog;
    fbo;
    tex;
    w = 0;
    h = 0;
    loc = {};
    constructor(e) {
      this.gl = e;
      let t = (t, n) => {
        let r = e.createShader(t);
        return (
          e.shaderSource(r, n),
          e.compileShader(r),
          e.getShaderParameter(r, e.COMPILE_STATUS) ||
            console.warn(`[BiliGlade] lens`, e.getShaderInfoLog(r)),
          r
        );
      };
      ((this.prog = e.createProgram()),
        e.attachShader(this.prog, t(e.VERTEX_SHADER, Nt)),
        e.attachShader(this.prog, t(e.FRAGMENT_SHADER, Pt)),
        e.linkProgram(this.prog));
      for (let t of [
        `u_tex`,
        `u_res`,
        `u_rect`,
        `u_rad`,
        `u_span`,
        `u_bend`,
        `u_blur`,
        `u_tint`,
        `u_sheen`,
        `u_canvas`,
        `u_o`,
      ])
        this.loc[t] = e.getUniformLocation(this.prog, t);
      ((this.tex = e.createTexture()),
        e.bindTexture(e.TEXTURE_2D, this.tex),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.LINEAR),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE),
        e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE),
        (this.fbo = e.createFramebuffer()));
    }
    target(e, t) {
      let n = this.gl;
      ((e !== this.w || t !== this.h) &&
        ((this.w = e),
        (this.h = t),
        n.bindTexture(n.TEXTURE_2D, this.tex),
        n.texImage2D(n.TEXTURE_2D, 0, n.RGBA, e, t, 0, n.RGBA, n.UNSIGNED_BYTE, null),
        n.bindFramebuffer(n.FRAMEBUFFER, this.fbo),
        n.framebufferTexture2D(n.FRAMEBUFFER, n.COLOR_ATTACHMENT0, n.TEXTURE_2D, this.tex, 0)),
        n.bindFramebuffer(n.FRAMEBUFFER, this.fbo),
        n.viewport(0, 0, e, t));
    }
    present(e, t, n, r, i = 0.6) {
      let a = this.gl,
        o = this.loc;
      (a.bindFramebuffer(a.FRAMEBUFFER, null), a.viewport(0, 0, e, t), a.useProgram(this.prog));
      let s = a.getAttribLocation(this.prog, `p`);
      (a.enableVertexAttribArray(s),
        a.vertexAttribPointer(s, 2, a.FLOAT, !1, 0, 0),
        a.activeTexture(a.TEXTURE0),
        a.bindTexture(a.TEXTURE_2D, this.tex),
        a.uniform1i(o.u_tex, 0),
        a.uniform2f(o.u_res, e, t),
        a.uniform4f(o.u_rect, n.x, n.y, n.w, n.h),
        a.uniform1f(o.u_rad, Math.min(n.r, n.h / 2, n.w / 2)));
      let c = typeof r == `number` ? r : +(r === `dark`),
        l = c >= 0.5,
        u = (Math.min(70, Math.max(6, Ft.rim)) - 6) / 64;
      (a.uniform1f(o.u_span, (Math.min(n.w, n.h) / 2) * (0.16 + 0.84 * u)),
        a.uniform3fv(o.u_bend, [
          (Ft.bend + Ft.aberration) * n.px,
          Ft.bend * n.px,
          (Ft.bend - Ft.aberration) * n.px,
        ]),
        a.uniform1f(o.u_blur, Ft.blur * n.px),
        a.uniform1f(o.u_tint, Ft.tint * (1 - 0.64 * c)),
        a.uniform1f(o.u_sheen, 1 - 0.55 * c),
        a.uniform3fv(o.u_canvas, l ? [17 / 255, 17 / 255, 18 / 255] : [245 / 255, 244 / 255, 241 / 255]),
        a.uniform1f(o.u_o, i),
        a.drawArrays(a.TRIANGLES, 0, 3));
    }
  },
  Lt = matchMedia(`(prefers-reduced-motion: reduce)`),
  Rt = `biliglade:motion`,
  zt = () => Lt.matches,
  Bt = () => document.documentElement.classList.contains(`biliglade-reduce`),
  X = () => Bt() || zt();
function Vt(e) {
  (document.addEventListener(Rt, e), Lt.addEventListener(`change`, e));
}
var Ht = `biliglade:last-shader`,
  Lb = async () => {
    try {
      return (window.__biligladeBgLib ??= await import(chrome.runtime.getURL(`pages/bg-library.js`)));
    } catch {
      return null;
    }
  },
  Ut = class {
    el = q(`div`, { class: `bg`, "aria-hidden": `true` });
    canvas = q(`canvas`, {});
    img = q(`div`, { class: `bg-img` });
    gl = null;
    prog = null;
    raf = 0;
    last = 0;
    current = null;
    pick = null;
    theme = `dark`;
    palette = `classic`;
    cfg;
    lens = null;
    lensEl = null;
    pending = 0;
    constructor() {
      (this.el.append(this.canvas, this.img, q(`div`, { class: `bg-scrim` })),
        document.addEventListener(`visibilitychange`, () => (document.hidden ? this.stop() : this.loop())),
        chrome.storage.onChanged.addListener((e, t) => {
          t === `local` &&
            e[Ie] &&
            this.cfg?.mode === `image` &&
            ((this.img.style.backgroundImage = e[Ie].newValue ? `url("${e[Ie].newValue}")` : ``),
            e[Ie].newValue || (this.el.dataset.mode = `off`));
        }),
        new ResizeObserver(([e]) => {
          ((this.size = { w: e.contentRect.width, h: e.contentRect.height }), this.resize());
        }).observe(this.el),
        Vt(() => {
          (this.stop(),
            this.syncLens(),
            (this.cfg?.mode === `random` || this.cfg?.mode === `fixed`) &&
              (X() && ((this.kFrom = this.kTo = +(this.theme === `dark`)), (this.kT0 = 0)),
              this.draw(performance.now()),
              this.loop()));
        }));
    }
    fadeMs = 1740;
    kFrom = 0;
    kTo = 0;
    kT0 = 0;
    kNow(e) {
      if (!this.kT0) return this.kTo;
      let t = Math.min(1, (e - this.kT0) / this.fadeMs);
      if (t >= 1) return ((this.kT0 = 0), this.kTo);
      let n = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      return this.kFrom + (this.kTo - this.kFrom) * n;
    }
    async apply(e, t, n = `classic`) {
      this.palette = n;
      let r = !this.cfg,
        i = this.cfg?.mode;
      this.cfg = e;
      let a = +(t === `dark`);
      if (
        (!r && t !== this.theme && !X() && !this.soft
          ? ((this.kFrom = this.kNow(performance.now())), (this.kTo = a), (this.kT0 = performance.now()))
          : ((this.kFrom = this.kTo = a), (this.kT0 = 0)),
        (this.theme = t),
        (this.el.dataset.mode = e.mode),
        this.el.style.setProperty(`--bg-o`, String(e.intensity)),
        e.mode === `off`)
      ) {
        (this.stop(), this.syncLens());
        return;
      }
      if (e.mode === `image`) {
        (this.stop(), this.syncLens());
        let e = (await withExtension(() => chrome.storage.local.get(Ie), {}))[Ie];
        if (this.cfg?.mode !== "image") return;
        ((this.img.style.backgroundImage = e ? `url("${e}")` : ``), e || (this.el.dataset.mode = `off`));
        return;
      }
      let o = $e.includes(e.shader) ? e.shader : U.bg.shader;
      if (e.mode === `random`) {
        let reuse = !r && i === `random` && this.pick;
        if (!reuse) {
          this.pick = null;
          let t = localStorage.getItem(Ht) || ``,
            n = e.pool?.length ? $e.filter((x) => e.pool.includes(x)) : $e,
            lib = e.pool?.includes(`mine`) ? await Lb() : null,
            ids = lib ? await lib.randomIds().catch(() => []) : [],
            lastImg = t.startsWith(`img:`) ? t.slice(4) : ``,
            styles = n.length > 1 ? n.filter((e) => e !== t) : n.slice(),
            imgs = ids.length > 1 ? ids.filter((e) => e !== lastImg) : ids.slice(),
            imgId = imgs.length ? imgs[Math.floor(Math.random() * imgs.length)] : ``,
            total = styles.length + (imgId ? 1 : 0),
            pick = Math.floor(Math.random() * Math.max(1, total));
          if (imgId && total && pick >= styles.length) {
            let data = await lib.data(imgId).catch(() => ``);
            if (this.cfg !== e) return;
            if (data) {
              this.pick = { kind: `image`, id: imgId, data };
              localStorage.setItem(Ht, `img:` + imgId);
            }
          }
          if (this.cfg !== e) return;
          if (!this.pick) {
            let s = styles.length ? styles[Math.min(pick, styles.length - 1)] : n[0] || U.bg.shader;
            this.pick = { kind: `shader`, id: s };
            localStorage.setItem(Ht, s);
          }
        }
        if (this.pick.kind === `image`) {
          (this.stop(),
            this.syncLens(),
            (this.el.dataset.mode = `image`),
            (this.img.style.backgroundImage = `url("${this.pick.data}")`));
          return;
        }
        o = this.pick.id;
      }
      (this.use(o), this.syncLens(), this.draw(performance.now()), this.loop());
    }
    get shader() {
      return this.current;
    }
    setLens(e) {
      (this.lensEl?.removeAttribute(`data-lens`), (this.lensEl = e), this.syncLens());
    }
    redraw() {
      X() ||
        this.pending ||
        !this.lensEl?.hasAttribute(`data-lens`) ||
        document.hidden ||
        (this.pending = requestAnimationFrame(() => {
          ((this.pending = 0), this.draw(performance.now(), !0));
        }));
    }
    soft = !1;
    syncLens() {
      let e =
        !this.soft &&
        !X() &&
        !!this.lensEl &&
        !!this.prog &&
        (this.cfg?.mode === `random` || this.cfg?.mode === `fixed`);
      this.lensEl?.toggleAttribute(`data-lens`, e);
    }
    use(e) {
      if (!this.gl) {
        if (
          ((this.gl = this.canvas.getContext(`webgl`, {
            antialias: !1,
            alpha: !1,
            preserveDrawingBuffer: !1,
            powerPreference: `low-power`,
          })),
          !this.gl)
        ) {
          this.el.dataset.mode = `off`;
          return;
        }
        (mt(this.gl), (this.soft = Gt(this.gl)), this.soft && (this.el.dataset.soft = ``));
      }
      (e === this.current && this.prog) ||
        (this.prog && this.gl.deleteProgram(this.prog.prog),
        (this.prog = new pt(this.gl, e)),
        this.prog.bind(),
        (this.current = e),
        (this.el.dataset.shader = e),
        this.resize());
    }
    size = null;
    resize() {
      let e = { width: this.size?.w || innerWidth, height: this.size?.h || innerHeight },
        t = Math.min(1, 1440 / Math.max(1, e.width)),
        n = Math.max(1, Math.round(e.width * t)),
        r = Math.max(1, Math.round(e.height * t));
      (this.canvas.width !== n && (this.canvas.width = n),
        this.canvas.height !== r && (this.canvas.height = r),
        this.gl?.viewport(0, 0, this.canvas.width, this.canvas.height),
        this.draw(performance.now()));
    }
    texKey = ``;
    hadRect = !1;
    draw(e, t = !1) {
      if (!this.gl || !this.prog) return;
      let n = this.gl,
        r = this.canvas.width,
        i = this.canvas.height,
        o = this.lensRect();
      if (t && !o && !this.hadRect) return;
      ((this.hadRect = !!o), this.el.toggleAttribute(`data-composite`, !!o));
      let s = this.kNow(e);
      if (!o) {
        ((this.texKey = ``), this.shade(r, i, s));
        return;
      }
      this.lens ??= new It(n);
      let c = `${this.current}|${r}x${i}|${s}`;
      ((t && this.texKey === c) || (this.shade(r, i, s, () => this.lens.target(r, i)), (this.texKey = c)),
        this.lens.present(r, i, o, s, this.cfg.intensity));
    }
    shade(e, t, r, i) {
      i?.();
      this.prog.bind();
      this.prog.draw(e, t, r);
    }
    lensRect() {
      let e = this.lensEl;
      if (!e || !e.hasAttribute(`data-lens`)) return null;
      let t = this.el.getBoundingClientRect(),
        n = e.getBoundingClientRect();
      if (n.bottom < t.top || n.top > t.bottom || n.width < 2) return null;
      let r = this.canvas.width / Math.max(1, t.width);
      (this.radFor !== e || this.radW !== n.width) &&
        ((this.radFor = e),
        (this.radW = n.width),
        (this.rad = parseFloat(getComputedStyle(e).borderTopLeftRadius) || 18));
      let i = this.rad;
      return {
        x: (n.left - t.left) * r,
        y: (t.bottom - n.bottom) * r,
        w: n.width * r,
        h: n.height * r,
        r: i * r,
        px: r,
      };
    }
    radFor = null;
    radW = 0;
    rad = 18;
    frameMs = 1e3 / 60;
    nextFrame = 0;
    slow = 0;
    fastRun = 0;
    holds = /* @__PURE__ */ new Set();
    hold(e, t) {
      t !== this.holds.has(e) && (t ? (this.holds.add(e), this.stop()) : (this.holds.delete(e), this.loop()));
    }
    capMs = 0;
    cap(e) {
      this.capMs = e > 0 ? 1e3 / e : 0;
    }
    loop = () => {
      if (
        this.soft ||
        this.holds.size ||
        this.raf ||
        !this.cfg ||
        (this.cfg.mode !== `random` && this.cfg.mode !== `fixed`) ||
        document.hidden ||
        !this.kT0
      )
        return;
      let e = (t) => {
        this.raf = 0;
        {
          if (t + 0.1 >= this.nextFrame) {
            let e = t - this.last;
            this.last = t;
            let n = performance.now();
            this.draw(t);
            let r = performance.now() - n;
            (e < 200 && (r > 6 || e > this.frameMs * 1.8)
              ? this.slow++
              : (this.slow = Math.max(0, this.slow - 0.25)),
              this.slow > 30 && this.frameMs < 30
                ? ((this.frameMs = 1e3 / 30), (this.slow = 0))
                : this.frameMs > 30 && this.slow === 0 && e < 40
                  ? (this.fastRun++, this.fastRun > 600 && ((this.frameMs = 1e3 / 60), (this.fastRun = 0)))
                  : (this.fastRun = 0));
            let i = Math.max(this.frameMs, this.capMs);
            ((!this.nextFrame || t - this.nextFrame > i * 2) && (this.nextFrame = t), (this.nextFrame += i));
          }
          this.kT0 && (this.raf = requestAnimationFrame(e));
        }
      };
      this.raf = requestAnimationFrame(e);
    };
    stop() {
      (cancelAnimationFrame(this.raf), (this.raf = 0), (this.nextFrame = 0));
    }
  };
async function Wt(e) {
  let t = await createImageBitmap(e),
    n = Math.min(1, 2400 / Math.max(t.width, t.height)),
    r = document.createElement(`canvas`);
  return (
    (r.width = Math.round(t.width * n)),
    (r.height = Math.round(t.height * n)),
    r.getContext(`2d`).drawImage(t, 0, 0, r.width, r.height),
    r.toDataURL(`image/jpeg`, 0.82)
  );
}
function Gt(e) {
  try {
    if (localStorage.getItem(`biliglade:force-gl`)) return !1;
  } catch {}
  let t = e.getExtension(`WEBGL_debug_renderer_info`),
    n = String(t ? e.getParameter(t.UNMASKED_RENDERER_WEBGL) : e.getParameter(e.RENDERER));
  return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
}
function Kt(e) {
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
function qt(e) {
  let t = e.keywords.map(Kt).filter(Boolean),
    n = /* @__PURE__ */ new Set(),
    r = /* @__PURE__ */ new Set();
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
function Jt(e) {
  let t = e.keywords.map(Kt).filter(Boolean),
    n = /* @__PURE__ */ new Set(),
    r = /* @__PURE__ */ new Set();
  for (let t of e.ups) {
    let e = t.trim();
    /^\d+$/.test(e) ? n.add(Number(e)) : e && r.add(e.toLowerCase());
  }
  if (!t.length && !n.size && !r.size) return () => !0;
  let i = (e) =>
      [e.title, e.text, e.video?.title, e.article?.title, e.orig ? i(e.orig) : ``].filter(Boolean).join(`
`),
    a = (e) => !n.has(e.mid) && !r.has(String(e.author).toLowerCase());
  return (e) => a(e) && (!e.orig || a(e.orig)) && !t.some((t) => t(i(e)));
}
var Yt = class {
  keep;
  hideAds;
  signature;
  subscribers = /* @__PURE__ */ new Set();
  constructor(e) {
    ((this.keep = qt(e.filters)),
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
      (this.keep = qt(e.filters)),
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
function Xt(e) {
  if (!e) return null;
  let t = String(e)
    .replace(/\s+/g, ` `)
    .match(/(\d+(?:\.\d+)?)\s*(万|亿)?/);
  if (!t) return null;
  let n = Number(t[1]);
  return Number.isFinite(n) ? Math.round(n * (t[2] === `万` ? 1e4 : t[2] === `亿` ? 1e8 : 1)) : null;
}
function Zt(e) {
  if (!e) return null;
  let t = String(e).match(/(?:(\d+):)?(\d{1,2}):(\d{2})/);
  if (!t) return null;
  let n = Number(t[1] || 0),
    r = Number(t[2]),
    i = Number(t[3]);
  return Number.isFinite(n + r + i) ? n * 3600 + r * 60 + i : null;
}
var Qt = (e) => ({
    title: e.title,
    author: e.author,
    mid: e.mid,
    views: e.views,
    duration: e.duration,
    ad: e.ad,
  }),
  $t = (e) => ({ title: e.title, author: e.author, mid: e.mid, duration: e.duration }),
  en = (e) => ({ title: e.title, author: e.author, mid: e.mid, duration: e.duration }),
  tn = (e) =>
    e
      .replace(/<[^>]+>/g, ` `)
      .replace(/\s+/g, ` `)
      .trim(),
  nn = (e) => {
    let t = e.video;
    return {
      title: t?.title ?? e.article?.title ?? e.title ?? e.live?.title ?? e.link?.title ?? tn(e.text || ``),
      author: e.author,
      mid: e.mid,
      views: Xt(t?.play),
      duration: Zt(t?.dur),
      ad: t?.ad,
    };
  },
  rn = (e) => ({ title: e.title, author: e.who, duration: e.dur ?? Zt(e.sub) }),
  an = (e) => ({ title: e.title });
async function on(e, t) {
  return (
    (
      await (
        await fetch(`https://s.search.bilibili.com/main/suggest?term=${encodeURIComponent(e)}&main_ver=v1`, {
          credentials: `include`,
          signal: t,
        })
      ).json()
    )?.result?.tag ?? []
  )
    .slice(0, 8)
    .map((e) => ({ term: e.value, html: e.name }));
}
var sn = null,
  cn = 0,
  ln = 3e5,
  un = (e) => (e?.trending?.list ?? []).map((e) => ({ keyword: e.keyword, name: e.show_name || e.keyword }));
function dn() {
  return (
    (sn && Date.now() - cn < ln) ||
      ((cn = Date.now()),
      (sn = f(`/x/web-interface/wbi/search/square`, { limit: 10, platform: `web` })
        .then(un)
        .then((e) => (e.length ? e : Promise.reject(/* @__PURE__ */ Error(`empty`))))
        .catch(() =>
          fetch(`https://api.bilibili.com/x/web-interface/search/square?limit=10`, { credentials: `include` })
            .then((e) => e.json())
            .then((e) => un(e?.data)),
        )
        .catch(() => ((sn = null), [])))),
    sn
  );
}
var fn = () => document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1] ?? ``;
async function pn(e) {
  let t = fn();
  if (!t) return { ok: !1, msg: `登录 B 站后才能用稍后再看` };
  let n = await (
    await fetch(`https://api.bilibili.com/x/v2/history/toview/add`, {
      method: `POST`,
      credentials: `include`,
      headers: { "Content-Type": `application/x-www-form-urlencoded` },
      body: new URLSearchParams({ bvid: e, csrf: t }),
    })
  )
    .json()
    .catch(() => ({ code: -1 }));
  return n.code === 0
    ? (dispatchEvent(new Event(`biliglade:later-changed`)), { ok: !0, msg: `已加入稍后再看` })
    : { ok: !1, msg: n.message || `没加上，稍后再试` };
}
var mn = `biliglade:search-history`;
function hn() {
  try {
    return JSON.parse(localStorage.getItem(mn) || `[]`);
  } catch {
    return [];
  }
}
async function gn(e, source) {
  if (source === `hot`) return;
  try {
    const stored = await withExtension(() => chrome.storage.local.get(W), null);
    if (!stored || stored[W]?.recordSearchHistory === false) return;
    const history = [e, ...hn().filter(term => term !== e)].slice(0, 8);
    localStorage.setItem(mn, JSON.stringify(history));
  } catch {
    // Skip recording when storage or the privacy preference is unavailable.
  }
}
function _n(e) {
  localStorage.setItem(mn, JSON.stringify(e ? hn().filter((t) => t !== e) : []));
}
var vn = (e) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(e)}`;
var laterGone = /* @__PURE__ */ new Map();
async function yn() {
  let e = await (
    await fetch(`https://api.bilibili.com/x/v2/history/toview`, { credentials: `include`, cache: `no-store` })
  ).json();
  if (e.code === -101) return null;
  if (e.code !== 0) throw Error(e.message || `code ${e.code}`);
  let t = e.data?.list ?? [],
    n = Date.now();
  laterGone.forEach((e, i) => {
    (!t.some((e) => String(e.aid) === i) || e < n) && laterGone.delete(i);
  });
  return t
    .filter((e) => !laterGone.has(String(e.aid)))
    .map((e) => ({
      aid: e.aid,
      bvid: e.bvid,
      title: e.title,
      cover: (e.pic ?? ``).replace(/^http:/, `https:`),
      duration: e.duration ?? 0,
      progress: e.progress ?? 0,
      author: e.owner?.name ?? ``,
      mid: e.owner?.mid ?? 0,
      addAt: e.add_at ?? 0,
    }));
}
async function bn(e) {
  let t = fn();
  return t
    ? (
        await (
          await fetch(`https://api.bilibili.com/x/v2/history/toview/del`, {
            method: `POST`,
            credentials: `include`,
            cache: `no-store`,
            headers: { "Content-Type": `application/x-www-form-urlencoded` },
            body: new URLSearchParams({ aid: String(e), csrf: t }),
          })
        )
          .json()
          .catch(() => ({ code: -1 }))
      ).code === 0
      ? (laterGone.set(String(e), Date.now() + 3e4), dispatchEvent(new Event(`biliglade:later-changed`)), !0)
      : !1
    : !1;
}
function xn(e) {
  let t = q(
    `button`,
    { class: `card-later`, type: `button`, title: `稍后再看`, "aria-label": `加入稍后再看` },
    J(Y.later),
  );
  return (
    t.addEventListener(`click`, async (n) => {
      if ((n.preventDefault(), n.stopPropagation(), t.dataset.state === `ok` || t.dataset.state === `busy`))
        return;
      t.dataset.state = `busy`;
      let r = await pn(e).catch(() => ({ ok: !1, msg: `没加上，稍后再试` }));
      ((t.dataset.state = r.ok ? `ok` : ``),
        (t.title = r.msg),
        t.setAttribute(`aria-label`, r.msg),
        r.ok
          ? t.replaceChildren(J(`<path d="m5 12 5 5 9-10"/>`))
          : (t.classList.add(`err`), setTimeout(() => t.classList.remove(`err`), 1600)));
    }),
    t
  );
}
var Sn = (e) => (e ? `${e}@672w_378h_1c.webp` : ``),
  Cn = /* @__PURE__ */ new WeakMap();
function wn(e, t, n = {}) {
  let r = `https://www.bilibili.com/video/${e.bvid}`,
    i = q(
      `a`,
      { class: `cover`, href: r, target: `_blank`, rel: `noopener`, title: e.title },
      q(`img`, {
        src: Sn(e.cover),
        alt: ``,
        loading: `lazy`,
        decoding: `async`,
        referrerpolicy: `no-referrer`,
      }),
      e.duration && !n.hide?.has(`dur`) ? q(`span`, { class: `dur` }, At(e.duration)) : null,
      xn(e.bvid),
    ),
    a = [];
  (n.onDislike &&
    e.trackId &&
    a.push(
      q(
        `button`,
        {
          class: `card-nope`,
          type: `button`,
          title: `不感兴趣：以后少推这类视频`,
          "aria-label": `不感兴趣：${e.title}`,
          onclick: (t) => {
            (t.preventDefault(), t.stopPropagation(), n.onDislike(e, o));
          },
        },
        J(Y.close),
        q(`span`, {}, `不感兴趣`),
      ),
    ),
    n.onBlock &&
      a.push(
        q(
          `button`,
          {
            class: `card-block`,
            type: `button`,
            title: `不看 ${e.author} 的视频`,
            "aria-label": `屏蔽 UP 主 ${e.author}`,
            onclick: (t) => {
              (t.preventDefault(), t.stopPropagation(), n.onBlock(e));
            },
          },
          J(Y.block),
          q(`span`, {}, `屏蔽 UP`),
        ),
      ),
    a.length && i.append(q(`div`, { class: `card-acts` }, ...a)));
  let o = q(
    `article`,
    { class: `card${n.compact ? ` compact` : ``}`, style: `--i:${t % 12}` },
    i,
    q(
      `div`,
      { class: `body` },
      q(`a`, { class: `title`, href: r, target: `_blank`, rel: `noopener` }, e.title),
      Tn(e, n),
      e.reason && !n.hide?.has(`reason`) ? q(`span`, { class: `reason` }, e.reason) : null,
    ),
  );
  return (Cn.set(o, e), o);
}
function Tn(e, t) {
  let n = (e) => !!t.hide?.has(e),
    r = [];
  (n(`author`) ||
    r.push([
      q(
        `a`,
        { class: `author`, href: `https://space.bilibili.com/${e.mid}`, target: `_blank`, rel: `noopener` },
        e.author,
      ),
      ``,
    ]),
    n(`views`) || r.push([q(`span`, {}, `${kt(e.views)} 播放`), ``]),
    e.danmaku && !n(`danmaku`) && r.push([q(`span`, {}, `${kt(e.danmaku)} 弹幕`), ``]),
    e.pubdate && !t.compact && !n(`ago`) && r.push([q(`span`, { class: `m-ago` }, jt(e.pubdate)), `m-ago`]));
  let i = q(`div`, { class: `meta` });
  return (
    r.forEach(([e, t], n) => {
      (n && i.append(q(`span`, { class: t ? `dot ${t}` : `dot` }, `·`)), i.append(e));
    }),
    r.length || (i.style.display = `none`),
    i
  );
}
function En(e) {
  let t = document.createDocumentFragment();
  for (let n = 0; n < e; n++)
    t.append(
      q(
        `div`,
        { class: `card sk` },
        q(`div`, { class: `cover` }),
        q(`div`, { class: `line` }),
        q(`div`, { class: `line short` }),
      ),
    );
  return t;
}
function Dn(e, t, n) {
  let r = q(`span`, { class: `seg-thumb`, "aria-hidden": `true` }),
    i = q(`div`, { class: `seg`, role: `radiogroup` }, r),
    a = e.map(([e, t]) => {
      let r = q(
        `button`,
        {
          type: `button`,
          role: `radio`,
          class: `seg-opt`,
          onclick: () => {
            (i.set(e), n(e));
          },
        },
        t,
      );
      return ((r.dataset.v = e), i.append(r), r);
    }),
    o = () => {
      let e = a.find((e) => e.getAttribute(`aria-checked`) === `true`);
      e &&
        e.offsetWidth &&
        ((r.style.width = `${e.offsetWidth}px`), (r.style.transform = `translateX(${e.offsetLeft - 3}px)`));
    },
    s = 0,
    c = !1,
    l = () => i.checkVisibility?.({ visibilityProperty: !0 }) ?? !0,
    u = () => {
      l() && o();
    };
  return (
    (i.set = (e) => {
      let t = a.find((e) => e.getAttribute(`aria-checked`) === `true`)?.dataset.v;
      (a.forEach((t) => t.setAttribute(`aria-checked`, String(t.dataset.v === e))),
        c &&
          t !== e &&
          !s &&
          (s = requestAnimationFrame(() => {
            ((s = 0), u());
          })));
    }),
    new ResizeObserver(u).observe(i),
    new IntersectionObserver((e) => {
      e.some((e) => e.isIntersecting) && u();
    }).observe(i),
    i.set(t),
    (c = !0),
    i
  );
}
function Z(e, t, n) {
  let r = q(`button`, {
    type: `button`,
    class: `switch`,
    role: `switch`,
    "aria-checked": String(e),
    "aria-label": t,
  });
  return (
    r.addEventListener(`click`, () => {
      let e = r.getAttribute(`aria-checked`) !== `true`;
      (r.setAttribute(`aria-checked`, String(e)), n(e));
    }),
    r
  );
}
function On(e, t, n) {
  let r = [...e],
    i = q(`input`, { type: `text`, placeholder: t, "aria-label": t }),
    a = q(`div`, { class: `chips`, onclick: () => i.focus() }),
    o = (e = !1) => {
      a.replaceChildren(
        ...r.map((t, i) =>
          q(
            `span`,
            { class: `chip${e && i === r.length - 1 ? ` pop` : ``}` },
            q(`span`, {}, t),
            q(
              `button`,
              {
                type: `button`,
                title: `移除`,
                "aria-label": `移除 ${t}`,
                onclick: (e) => {
                  (e.stopPropagation(), r.splice(i, 1), o(), n(r));
                },
              },
              J(Y.close),
            ),
          ),
        ),
        i,
      );
    },
    s = () => {
      let e = i.value
        .split(/[,，\n]/)
        .map((e) => e.trim())
        .filter((e) => e && !r.includes(e));
      ((i.value = ``), e.length && (r.push(...e), o(!0), n(r), i.focus()));
    };
  return (
    i.addEventListener(`keydown`, (e) => {
      e.isComposing ||
        (e.key === `Enter` || e.key === `,`
          ? (e.preventDefault(), s())
          : e.key === `Backspace` && !i.value && r.length && (r.pop(), o(), n(r), i.focus()));
    }),
    i.addEventListener(`blur`, s),
    (a.set = (e) => {
      ((r = [...e]), o());
    }),
    o(),
    a
  );
}
function kn(e, t, n, r, i = ``) {
  let a = Math.max(
      0,
      e.findIndex((e) => e >= t),
    ),
    o = q(`output`, {}, n(e[a])),
    s = q(`input`, {
      type: `range`,
      min: 0,
      max: e.length - 1,
      step: 1,
      value: a,
      "aria-valuetext": n(e[a]),
      "aria-label": i || void 0,
    }),
    c = () => s.style.setProperty(`--p`, `${(Number(s.value) / (e.length - 1)) * 100}%`);
  return (
    s.addEventListener(`input`, () => {
      ((o.textContent = n(e[Number(s.value)])), s.setAttribute(`aria-valuetext`, o.textContent), c());
    }),
    s.addEventListener(`change`, () => r(e[Number(s.value)])),
    c(),
    q(`div`, { class: `slider` }, s, o)
  );
}
function An(e, t, n, r = ``) {
  let i = q(`output`, {}, t(e)),
    a = q(`input`, {
      type: `range`,
      min: 0,
      max: 100,
      step: 1,
      value: Math.round(e * 100),
      "aria-label": r || void 0,
      "aria-valuetext": t(e),
    }),
    o = () => a.style.setProperty(`--p`, `${a.value}%`);
  return (
    a.addEventListener(`input`, () => {
      ((i.textContent = t(Number(a.value) / 100)),
        a.setAttribute(`aria-valuetext`, i.textContent),
        o(),
        n(Number(a.value) / 100));
    }),
    o(),
    q(`div`, { class: `slider` }, a, i)
  );
}
function Q(e, t, n) {
  return q(
    `div`,
    { class: `row` },
    q(`div`, { class: `row-label` }, q(`span`, {}, e), t ? q(`small`, {}, t) : null),
    n,
  );
}
function $(e, t, n) {
  return q(
    `div`,
    { class: `block` },
    q(`div`, { class: `row-label` }, q(`span`, {}, e), t ? q(`small`, {}, t) : null),
    n,
  );
}
var jn = 0;
function Mn(e, t, n) {
  e.querySelector(`.toast`)?.remove();
  let r = q(
    `div`,
    { class: `toast`, role: `status` },
    q(`span`, {}, t),
    n
      ? q(
          `button`,
          {
            type: `button`,
            onclick: () => {
              (n.run(), r.remove());
            },
          },
          n.label,
        )
      : null,
  );
  (e.append(r),
    clearTimeout(jn),
    (jn = window.setTimeout(() => {
      (r.classList.add(`out`), setTimeout(() => r.remove(), 300));
    }, 4200)));
}
function Nn(e, t, n) {
  let r = q(`div`, { class: `pills`, role: `group` }),
    i = e.map(([e, t]) => {
      let a = q(
        `button`,
        {
          type: `button`,
          class: `pill`,
          "aria-pressed": `false`,
          onclick: () => {
            (a.setAttribute(`aria-pressed`, String(a.getAttribute(`aria-pressed`) !== `true`)),
              n(i.filter((e) => e.getAttribute(`aria-pressed`) === `true`).map((e) => e.dataset.v)));
          },
        },
        t,
      );
      return ((a.dataset.v = e), r.append(a), a);
    });
  return (
    (r.set = (e) => i.forEach((t) => t.setAttribute(`aria-pressed`, String(e.includes(t.dataset.v))))),
    r.set(t),
    r
  );
}
async function Pn() {
  let e = await u();
  return !e?.isLogin || !e.mid
    ? null
    : ((await o(`/x/v3/fav/folder/created/list`, { up_mid: e.mid, pn: 1, ps: 50 })).list ?? []).map((t) => ({
        id: t.id,
        title: t.title,
        count: t.media_count,
        cover: String(t.cover || ``).replace(/^http:/, `https:`),
        mid: e.mid,
        isDefault: !(t.attr & 2),
        isPrivate: (t.attr & 1) == 1,
      }));
}
async function Fn(e, t) {
  let n = await o(`/x/v3/fav/resource/list`, { media_id: e, pn: t, ps: 20, platform: `web` });
  return {
    list: (n.medias ?? [])
      .filter((e) => e.type === 2 && e.bvid && e.attr === 0)
      .map((e) => ({
        bvid: e.bvid,
        cid: e.ugc?.first_cid ?? 0,
        title: e.title,
        cover: String(e.cover || ``).replace(/^http:/, `https:`),
        duration: e.duration ?? 0,
        author: e.upper?.name ?? ``,
        mid: e.upper?.mid ?? 0,
        face: e.upper?.face ?? ``,
        views: e.cnt_info?.play ?? 0,
        danmaku: e.cnt_info?.danmaku ?? 0,
        pubdate: e.fav_time ?? e.pubtime ?? 0,
      })),
    more: !!n.has_more,
  };
}
var Bn = {
  aurora: {
    style: `streak`,
    colors: [`#f4efe9`, `#e9c2b8`, `#c2433f`, `#2a1e2a`, `#22395e`, `#6f97c2`, `#e5edf4`],
    scale: 0.7,
    warp: 1.4,
    angle: -0.62,
    gloss: 0.18,
    veins: 0,
  },
  ember: {
    style: `marble`,
    colors: [`#07090c`, `#16252c`, `#3d5f68`, `#1a1416`, `#a3201a`, `#ef4a2b`, `#ff8a5c`],
    scale: 0.62,
    warp: 3.2,
    angle: -0.5,
    gloss: 0.55,
    veins: 0.6,
  },
  dusk: {
    style: `marble`,
    colors: [`#120c18`, `#3e2850`, `#8f6c9c`, `#2b1a24`, `#b3502f`, `#eab08a`, `#fbe7d2`],
    scale: 0.75,
    warp: 3.6,
    angle: 0.8,
    gloss: 0.5,
    veins: 0.5,
  },
  glacier: {
    style: `streak`,
    colors: [`#f7f8fa`, `#d9e2ea`, `#9fb4c7`, `#e8edf2`, `#bccbd8`, `#ffffff`],
    scale: 0.7,
    warp: 1.6,
    angle: 0.35,
    gloss: 0.25,
    veins: 0,
  },
  verdant: {
    style: `marble`,
    colors: [`#070b08`, `#173024`, `#4f7a5a`, `#141812`, `#a7843a`, `#e9cf87`, `#fbf3d6`],
    scale: 0.7,
    warp: 3.4,
    angle: 2.1,
    gloss: 0.5,
    veins: 0.5,
  },
};
function Vn(e) {
  let t = e.trim().replace(/^#/, ``);
  t.length === 3 && (t = t[0] + t[0] + t[1] + t[1] + t[2] + t[2]);
  let n = /^[0-9a-f]{6}$/i.test(t) ? parseInt(t, 16) : 8421504;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function Hn(e) {
  let t = e >>> 0;
  return () => {
    t = (t + 1831565813) >>> 0;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function Un(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
  return t >>> 0;
}
function Wn(e) {
  let t = Hn(e),
    n = /* @__PURE__ */ new Uint8Array(512),
    r = /* @__PURE__ */ new Float32Array(512),
    i = [];
  for (let e = 0; e < 256; e++) i.push(e);
  for (let e = 255; e > 0; e--) {
    let n = Math.floor(t() * (e + 1)),
      r = i[e];
    ((i[e] = i[n]), (i[n] = r));
  }
  for (let e = 0; e < 512; e++) n[e] = i[e & 255];
  for (let e = 0; e < 256; e++) {
    let n = t() * Math.PI * 2;
    ((r[e * 2] = Math.cos(n)), (r[e * 2 + 1] = Math.sin(n)));
  }
  let a = (e, t) => {
    let i = Math.floor(e),
      a = Math.floor(t),
      o = e - i,
      s = t - a,
      c = i & 255,
      l = a & 255,
      u = n[c + n[l]] * 2,
      d = n[c + 1 + n[l]] * 2,
      f = n[c + n[l + 1]] * 2,
      p = n[c + 1 + n[l + 1]] * 2,
      m = r[u] * o + r[u + 1] * s,
      h = r[d] * (o - 1) + r[d + 1] * s,
      g = r[f] * o + r[f + 1] * (s - 1),
      _ = r[p] * (o - 1) + r[p + 1] * (s - 1),
      v = o * o * o * (o * (o * 6 - 15) + 10),
      y = s * s * s * (s * (s * 6 - 15) + 10);
    return m + v * (h - m) + y * (g - m + v * (_ - g - h + m));
  };
  return (e, t, n) => {
    let r = 0,
      i = 0.5;
    for (let o = 0; o < n; o++) {
      r += i * a(e, t);
      let n = 1.6 * e + 1.2 * t + 7.1;
      ((t = -1.2 * e + 1.6 * t + 3.3), (e = n), (i *= 0.5));
    }
    return r;
  };
}
function Gn(e, t, n, r) {
  let i = Math.max(1, Math.round(e)),
    a = Math.max(1, Math.round(t)),
    o = n.colors.length >= 2 ? n.colors : [`#111111`, `#eeeeee`],
    s = o.map((e, t) => ({ t: t / (o.length - 1), c: Vn(e) })),
    c = n.scale ?? 0.7,
    l = n.warp ?? 3,
    u = n.gloss ?? 0.4,
    d = n.veins ?? 0,
    f = n.style === `streak`,
    p = Wn(r * 977 + 13),
    m = Hn(r + 1),
    h = m() * 50,
    g = m() * 50,
    _ = (n.angle ?? 0) + (m() - 0.5) * 0.5,
    v = Math.cos(_),
    y = Math.sin(_),
    b = Math.min(i, a),
    x = Math.ceil(i / 2) + 3,
    S = Math.ceil(a / 2) + 3,
    C = new Float32Array(x * S),
    w = new Float32Array(x * S),
    T = new Float32Array(i * a),
    E = new Float32Array(i * a),
    D = new Uint8ClampedArray(i * a * 4),
    O = 0,
    k = (e) => {
      for (let t = 0; t < x; t++) {
        let n = ((t - 1) * 2 - i / 2) / b,
          r = ((e - 1) * 2 - a / 2) / b,
          o = (n * v - r * y) * c,
          s = (n * y + r * v) * c;
        (f && ((o *= 0.14), (s *= 2.2)), (o += h), (s += g));
        let u = p(o, s, 3),
          d = p(o + 5.2, s + 1.3, 3),
          m = p(o + l * u + 1.7, s + l * d + 9.2, 3),
          _ = p(o + l * u + 8.3, s + l * d + 2.8, 3);
        ((C[e * x + t] = p(o + l * m, s + l * _, 4)), (w[e * x + t] = Math.sqrt(u * u + d * d)));
      }
    },
    A = () => {
      let e = (e, t, n, r) => (-e + 9 * t + 9 * n - r) / 16,
        t = new Float32Array(i * S);
      for (let n = 0; n < S; n++) {
        let r = n * x;
        for (let a = 0; a < i; a++) {
          let o = (a >> 1) + 1;
          t[n * i + a] = a & 1 ? e(C[r + o - 1], C[r + o], C[r + o + 1], C[r + o + 2]) : C[r + o];
        }
      }
      for (let n = 0; n < a; n++) {
        let r = (n >> 1) + 1;
        for (let a = 0; a < i; a++) {
          T[n * i + a] =
            n & 1
              ? e(t[(r - 1) * i + a], t[r * i + a], t[(r + 1) * i + a], t[(r + 2) * i + a])
              : t[r * i + a];
          let o = (a >> 1) + 1,
            s = w[r * x + o],
            c = a & 1 ? (s + w[r * x + o + 1]) / 2 : s,
            l = n & 1 ? (a & 1 ? (w[(r + 1) * x + o] + w[(r + 1) * x + o + 1]) / 2 : w[(r + 1) * x + o]) : c;
          E[n * i + a] = (c + l) / 2;
        }
      }
    },
    j = () => {
      let e = [],
        t = Math.max(1, Math.floor(T.length / 4096));
      for (let n = 0; n < T.length; n += t) e.push(T[n]);
      e.sort((e, t) => e - t);
      let n = e[Math.floor(e.length * 0.02)],
        r = 1 / (e[Math.floor(e.length * 0.98)] - n || 1),
        o = r * b * 0.012;
      for (let e = 0; e < a; e++)
        for (let t = 0; t < i; t++) {
          let c = e * i + t,
            l = (T[c] - n) * r;
          l = l < 0 ? 0 : l > 1 ? 1 : l;
          let f = 1;
          for (; f < s.length - 1 && s[f].t < l; ) f++;
          let p = s[f - 1],
            m = s[f],
            h = (l - p.t) / (m.t - p.t || 1);
          ((h = h < 0 ? 0 : h > 1 ? 1 : h), (h = h * h * (3 - 2 * h)));
          let g = (T[t < i - 1 ? c + 1 : c] - T[t > 0 ? c - 1 : c]) * o,
            _ = (T[e < a - 1 ? c + i : c] - T[e > 0 ? c - i : c]) * o,
            v = (-g * -0.55 - _ * -0.65 + 0.52) / Math.sqrt(g * g + _ * _ + 1),
            y = (v > 0 ? v : 0) ** 24 * u * 255,
            b = 1 + 0.035 * Math.sin(l * 150 + E[c] * 24),
            x = d * Math.max(0, 1 - Math.abs(E[c] - 0.42) * 14) * 0.6,
            S = (0.82 + 0.28 * v) * b * (1 - x);
          ((D[c * 4] = (p.c[0] + (m.c[0] - p.c[0]) * h) * S + y),
            (D[c * 4 + 1] = (p.c[1] + (m.c[1] - p.c[1]) * h) * S + y),
            (D[c * 4 + 2] = (p.c[2] + (m.c[2] - p.c[2]) * h) * S + y),
            (D[c * 4 + 3] = 255));
        }
    };
  return {
    width: i,
    height: a,
    pixels: D,
    step: (e) => {
      if (O >= S) return !0;
      let t = Math.min(S, O + Math.max(1, e));
      for (; O < t; ) k(O++);
      return O < S ? !1 : (A(), j(), !0);
    },
  };
}
function Kn(e, t) {
  return t <= 1 ? 0 : (e / (t - 1)) * 2 - 1;
}
var qn = (e) => (typeof e == `string` ? Bn[e] : e),
  Jn = /* @__PURE__ */ new Map(),
  Yn = [],
  Xn = !1;
function Zn() {
  if (Xn) return;
  Xn = !0;
  let e = () => {
    let t = performance.now() + 7;
    for (; Yn.length && performance.now() < t; ) {
      let e = Yn[0];
      if (e.job.step(4)) {
        Yn.shift();
        let t = document.createElement(`canvas`);
        ((t.width = e.job.width),
          (t.height = e.job.height),
          t.getContext(`2d`)?.putImageData(new ImageData(e.job.pixels, t.width, t.height), 0, 0),
          e.done(t));
      }
    }
    Yn.length ? requestAnimationFrame(e) : (Xn = !1);
  };
  requestAnimationFrame(e);
}
function Qn(e, t, n, r, i) {
  let a = JSON.stringify([e, t, n, r]),
    o = Jn.get(a);
  return (
    o ||
      ((o = new Promise((a) => {
        let o = Yn.length;
        for (; o > 1 && Yn[o - 1].priority > i; ) o--;
        (Yn.splice(o, 0, { job: Gn(n, r, e, t), priority: i, done: a }), Zn());
      })),
      Jn.set(a, o)),
    o
  );
}
var $n = `http://www.w3.org/2000/svg`,
  er = 340,
  tr = 272,
  nr = 90,
  rr = 198,
  ir = 272,
  ar = 184,
  or = 4,
  sr = `M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z`,
  cr = `M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 ${rr}L22 ${rr}A22 22 0 0 1 0 176Z`,
  lr = 0;
function ur(e, t, n, r, i, a) {
  let o = document.createElementNS($n, `svg`);
  (o.setAttribute(`class`, e),
    o.setAttribute(`viewBox`, `0 0 ${t} ${n}`),
    o.setAttribute(`aria-hidden`, `true`),
    a && o.append(a));
  let s = document.createElementNS($n, `path`);
  return (s.setAttribute(`d`, r), i && s.setAttribute(`stroke`, i), o.append(s), o);
}
function dr(e, t, n, r, i, a, o, s) {
  let c = q(`canvas`, {
    class: o,
    "aria-hidden": `true`,
    style: `width:${n}px;height:${r}px;max-width:none`,
  });
  return (
    Qn(qn(e), t, Math.round(n * i), Math.round(r * i), a).then((e) => {
      ((c.width = e.width),
        (c.height = e.height),
        c.getContext(`2d`)?.drawImage(e, 0, 0),
        (c.dataset.ready = ``),
        s?.());
    }),
    c
  );
}
function fr(e) {
  let t = `gf${++lr}`,
    n = e.width ?? er,
    r = n / er,
    i = Math.min(1.5, Math.max(1, devicePixelRatio || 1)) * r,
    a = !1,
    o = !1,
    s = [],
    c = q(`div`, {
      class: `gf-root`,
      "data-place": `bottom-left`,
      style: `width:${n}px;height:${362 * r}px`,
    }),
    l = q(`div`, { class: `gf-stage`, style: `transform:translateY(${nr * r}px) scale(${r})` }),
    u = q(`div`, { class: `gf-tilt` }),
    d = q(`div`, { class: `gf-back`, style: `clip-path:path('${sr}')`, "aria-hidden": `true` });
  (e.image
    ? d.append(
        q(`img`, {
          class: `gf-art`,
          src: e.image,
          alt: ``,
          width: 364,
          height: 296,
          draggable: `false`,
          referrerpolicy: `no-referrer`,
        }),
      )
    : e.art && e.art !== `none` && d.append(dr(e.art, e.seed ?? 3, 364, 296, i, 0, `gf-art`, () => w())),
    d.append(q(`div`, { class: `gf-back-sheen` })));
  let f = document.createElementNS($n, `defs`);
  wt(
    f,
    `<linearGradient id="${t}-rim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>`,
  );
  let p = q(`button`, { type: `button`, class: `gf-hit`, "aria-expanded": `false` }),
    m = q(`span`, { class: `gf-meta` }),
    h = q(`div`, { class: `gf-frost`, "aria-hidden": `true` }),
    g = q(`div`, { class: `gf-spec`, "aria-hidden": `true` }),
    _ = q(
      `div`,
      { class: `gf-front`, style: `clip-path:path('${cr}')` },
      h,
      q(`div`, { class: `gf-tint`, "aria-hidden": `true` }),
      g,
      ur(`gf-rim gf-front-rim`, er, rr, cr, `url(#${t}-rim)`, f),
      p,
      q(`div`, { class: `gf-label` }, q(`span`, { class: `gf-title` }, e.label), m),
    ),
    v = q(`div`, { class: `gf-files`, role: `list`, "aria-label": `${e.label} 内容` });
  v.toggleAttribute(`inert`, !0);
  let y = q(`button`, {
      type: `button`,
      class: `gf-key gf-key--more`,
      "aria-label": `${e.label} 更多操作`,
      "aria-haspopup": `menu`,
      "aria-expanded": `false`,
      "aria-controls": `${t}-menu`,
    }),
    b = document.createElementNS($n, `svg`);
  (b.setAttribute(`class`, `gf-glyph gf-glyph--more`),
    b.setAttribute(`viewBox`, `0 0 30 12`),
    b.setAttribute(`aria-hidden`, `true`),
    wt(
      b,
      `<rect x="1" y="1.5" width="8" height="9" rx="3.4"/><rect x="11" y="1.5" width="8" height="9" rx="3.4"/><rect x="21" y="1.5" width="8" height="9" rx="3.4"/>`,
    ),
    y.append(b));
  let x = q(`div`, { class: `gf-menu`, role: `menu`, id: `${t}-menu`, "aria-label": `${e.label} 选项` }),
    S = q(`div`, { class: `gf-shadow`, "aria-hidden": `true` });
  (u.append(S, d, ur(`gf-rim gf-back-rim`, er, tr, sr), _, v, y, x), l.append(u), c.append(l));
  let C = 0;
  function w() {
    C ||= requestAnimationFrame(() => {
      C = 0;
      let e = d.cloneNode(!0),
        t = v.cloneNode(!0);
      (t.removeAttribute(`role`), t.toggleAttribute(`inert`, !0));
      for (let [n, r] of [
        [d, e],
        [v, t],
      ]) {
        let e = n.querySelectorAll(`canvas`),
          t = r.querySelectorAll(`canvas`);
        e.forEach((e, n) => {
          let r = t[n];
          ((r.width = e.width), (r.height = e.height), e.width > 1 && r.getContext(`2d`)?.drawImage(e, 0, 0));
        });
      }
      h.replaceChildren(e, t);
    });
  }
  let T = m,
    E = (e) => {
      let t = T.cloneNode();
      ((t.textContent = e), T.replaceWith(t), (T = t));
    };
  function D() {
    let t = [{ label: a ? `收起文件夹` : `打开文件夹`, onSelect: () => k(!a) }, ...(e.menu ?? [])];
    x.replaceChildren(
      ...t.map((e) =>
        q(
          `button`,
          {
            type: `button`,
            role: `menuitem`,
            class: `gf-menu-item${e.danger ? ` gf-menu-item--danger` : ``}`,
            tabindex: o ? -1 : void 0,
            disabled: o ? void 0 : ``,
            onclick: () => {
              (O(!1), y.focus(), e.onSelect?.());
            },
          },
          e.label,
        ),
      ),
    );
  }
  function O(e) {
    ((o = e),
      x.toggleAttribute(`data-open`, e),
      y.setAttribute(`aria-expanded`, String(e)),
      D(),
      e && x.querySelector(`[role=menuitem]`)?.focus(),
      B());
  }
  function k(t) {
    a !== t &&
      ((a = t),
      c.toggleAttribute(`data-open`, t),
      p.setAttribute(`aria-expanded`, String(t)),
      v.toggleAttribute(`inert`, !t),
      A(),
      o && D(),
      B(),
      e.onOpenChange?.(t));
  }
  function A() {
    let t = e.meta ?? `${s.length} 项`;
    p.setAttribute(`aria-label`, `${a ? `收起` : `打开`}${e.label}，${t}`);
  }
  function j(t) {
    let n = !s.length;
    s = t;
    let r = Math.max(0, s.length - or),
      a = s.slice(r);
    (v.replaceChildren(
      ...a.map((t, o) => {
        let s = Hn(Un(t.name) + r + o),
          c = !!(t.art || t.image),
          l = [
            t.image
              ? q(`img`, {
                  class: `gf-sheet-art`,
                  src: t.image,
                  alt: ``,
                  width: ir,
                  height: ar,
                  draggable: `false`,
                  loading: `lazy`,
                  referrerpolicy: `no-referrer`,
                })
              : t.art
                ? dr(t.art, Un(t.name) % 997, ir, ar, Math.min(i, 1.25), 1, `gf-sheet-art`, () => w())
                : q(
                    `span`,
                    { class: `gf-lines`, "aria-hidden": `true` },
                    ...[86, 92, 64, 88, 42].map((e) => q(`i`, { style: `width:${e}%` })),
                  ),
            q(
              `span`,
              { class: `gf-sheet-head` },
              q(`span`, { class: `gf-sheet-name` }, t.name),
              t.meta ? q(`span`, { class: `gf-sheet-meta` }, t.meta) : null,
            ),
          ],
          u = `--gf-slot:${Kn(o, a.length)};--gf-depth:${a.length - 1 - o};--gf-jx:${((s() - 0.5) * 10).toFixed(2)}px;--gf-jr:${((s() - 0.5) * 3.2).toFixed(2)}deg;z-index:${o + 1}${n ? `;animation-delay:${0.1 + o * 0.09}s` : ``}`,
          d = `gf-sheet${c ? ` gf-sheet--art` : ``}${n ? ` gf-sheet--drop` : ``}`,
          f = () => e.onFileSelect?.(t, r + o),
          p = t.href
            ? q(
                `a`,
                {
                  class: d,
                  style: u,
                  href: t.href,
                  target: `_blank`,
                  rel: `noopener`,
                  title: t.name,
                  onclick: f,
                },
                ...l,
              )
            : q(`button`, { class: d, style: u, type: `button`, onclick: f }, ...l);
        return (
          p.addEventListener(`animationend`, () => p.classList.remove(`gf-sheet--drop`), { once: !0 }),
          q(`div`, { role: `listitem`, class: `gf-sheet-slot` }, p)
        );
      }),
    ),
      e.meta || E(`${s.length} 项`),
      A(),
      w());
  }
  let M = 0,
    N = 0,
    P = 0,
    ee = 0,
    F = 0,
    I = !1,
    L = () => {
      if (((M = 0), X())) {
        ((u.style.transform = ``),
          (S.style.transform = ``),
          (g.style.transform = ``),
          c.querySelectorAll(`.gf-art`).forEach((e) => {
            e.style.transform = ``;
          }));
        return;
      }
      if (I) {
        let e = c.getBoundingClientRect();
        ((N = ((ee - e.left) / e.width) * 2 - 1), (P = ((F - e.top) / e.height) * 2 - 1));
      } else N = P = 0;
      ((u.style.transform = N || P ? `translate(${(N * 3).toFixed(2)}px, ${(P * 2).toFixed(2)}px)` : ``),
        (S.style.transform = N ? `translateX(${(N * -8).toFixed(2)}px)` : ``));
      let e = N || P ? `translate(${(N * -7).toFixed(2)}px, ${(P * -6).toFixed(2)}px) scale(1.02)` : ``;
      (c.querySelectorAll(`.gf-art`).forEach((t) => {
        t.style.transform = e;
      }),
        (g.style.transform =
          N || P ? `translate(${(N * er * 0.46).toFixed(1)}px, ${(P * rr * 0.4).toFixed(1)}px)` : ``));
    };
  (c.addEventListener(`pointermove`, (e) => {
    e.pointerType === `touch` ||
      X() ||
      ((ee = e.clientX), (F = e.clientY), (I = !0), (M ||= requestAnimationFrame(L)));
  }),
    c.addEventListener(`pointerleave`, () => {
      ((I = !1), (M ||= requestAnimationFrame(L)));
    }),
    p.addEventListener(`click`, () => {
      (O(!1), e.direct?.() ? (a && k(!1), e.onDirect?.()) : k(!a));
    }),
    y.addEventListener(`click`, () => O(!o)),
    x.addEventListener(`keydown`, (e) => {
      let t = [...x.querySelectorAll(`[role=menuitem]`)],
        n = c.getRootNode().activeElement,
        r = t.indexOf(n),
        i = (n) => {
          (e.preventDefault(), t[(n + t.length) % t.length]?.focus());
        };
      e.key === `ArrowDown`
        ? i(r + 1)
        : e.key === `ArrowUp`
          ? i(r - 1)
          : e.key === `Home`
            ? i(0)
            : e.key === `End`
              ? i(t.length - 1)
              : e.key === `Tab` && O(!1);
    }));
  let R = (e) => {
      e.key === `Escape` && (e.stopPropagation(), o ? (O(!1), y.focus()) : (k(!1), p.focus()));
    },
    z = (e) => {
      let t = e.composedPath();
      (o && !t.includes(x) && !t.includes(y) && O(!1), a && !o && !t.includes(c) && k(!1));
    },
    te = !1;
  function B() {
    let e = a || o;
    if (e === te) return;
    te = e;
    let t = e ? `addEventListener` : `removeEventListener`;
    (document[t](`keydown`, R), document[t](`pointerdown`, z));
  }
  let V = new IntersectionObserver(
    (t) => {
      t.some((e) => e.isIntersecting) &&
        (V.disconnect(), setTimeout(() => c.toggleAttribute(`data-entered`, !0), e.appearDelay ?? 0));
    },
    { threshold: 0.25 },
  );
  V.observe(c);
  let ne = { el: c, setFiles: j, setOpen: k, isOpen: () => a };
  return (e.meta && E(e.meta), D(), j(e.files ?? []), ne);
}
function pr(e) {
  let t = q(`div`, { class: `sheet-body` }),
    n = q(`button`, { class: `sheet-x`, title: `关闭`, "aria-label": `关闭` }, J(Y.close)),
    r = q(
      `aside`,
      {
        class: `sheet`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": e.title,
        tabindex: -1,
        style: `--w:${e.width ?? 420}px`,
      },
      q(
        `header`,
        { class: `sheet-head` },
        q(
          `div`,
          {},
          q(`div`, { class: `eyebrow` }, q(`span`, { class: `en` }, e.eyebrow)),
          q(`h2`, {}, e.title),
        ),
        n,
      ),
      t,
    ),
    i = q(`div`, { class: `scrim` }),
    a = q(`div`, { class: `sheet-layer` + (e.center ? ` center` : ``), "data-open": `false` }, i, r);
  a.inert = !0;
  let o = null,
    s = {
      el: a,
      body: t,
      open() {
        s.isOpen() ||
          ((o = a.getRootNode().activeElement),
          (a.dataset.open = `true`),
          (a.inert = !1),
          e.onOpen?.(),
          a.dispatchEvent(new CustomEvent(`biliglade:sheet`, { bubbles: !0 })),
          requestAnimationFrame(() => r.focus({ preventScroll: !0 })));
      },
      close() {
        s.isOpen() &&
          ((a.dataset.open = `false`),
          (a.inert = !0),
          a.dispatchEvent(new CustomEvent(`biliglade:sheet`, { bubbles: !0 })),
          o?.focus?.({ preventScroll: !0 }));
      },
      isOpen: () => a.dataset.open === `true`,
    };
  return (
    i.addEventListener(`click`, s.close),
    n.addEventListener(`click`, s.close),
    addEventListener(`keydown`, (e) => {
      e.key === `Escape` && s.isOpen() && s.close();
    }),
    s
  );
}
const favoritesLogin = "https://passport.bilibili.com/login";
let favoritesUser;
function favoritesUrl(user) {
  return user?.mid ? "https://space.bilibili.com/" + user.mid + "/favlist" : favoritesLogin;
}
function bindFavorites(link) {
  const pending = (favoritesUser ??= xe());
  link.addEventListener("click", (event) => {
    if (link.href === favoritesLogin && !event.defaultPrevented) {
      event.preventDefault();
      openFavorites();
    }
  });
  pending
    .then((user) => {
      link.href = favoritesUrl(user);
    })
    .catch(() => {});
  return link;
}
async function openFavorites() {
  const user = await (favoritesUser ??= xe()).catch(() => null);
  window.open(favoritesUrl(user), "_blank", "noopener");
}
var hr = /* @__PURE__ */ new Set(),
  gr = 0,
  _r = 1 / 0,
  vr = !1,
  yr = (e) => !e.dead && (e.hidden || !document.hidden);
function br() {
  let e = 1 / 0;
  for (let t of hr) yr(t) && t.due < e && (e = t.due);
  (e === _r && gr) ||
    (clearTimeout(gr),
    (gr = 0),
    (_r = e),
    e !== 1 / 0 && (gr = window.setTimeout(xr, Math.max(0, e - performance.now()))));
}
function xr() {
  if (!connected()) {
    hr.clear();
    gr = 0;
    return;
  }
  ((gr = 0), (_r = 1 / 0));
  let e = performance.now();
  for (let t of [...hr]) {
    if (!yr(t)) continue;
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
  br();
}
function Sr() {
  vr ||
    ((vr = !0),
    document.addEventListener(`visibilitychange`, () => {
      if (!document.hidden) {
        let e = performance.now();
        for (let t of hr) t.due < e && (t.due = e);
      }
      br();
    }));
}
function Cr(e, t, n = {}) {
  Sr();
  let r = { ms: e, fn: t, due: performance.now() + (n.immediate ? 0 : e), hidden: !!n.hidden, dead: !1 };
  return (
    hr.add(r),
    br(),
    () => {
      ((r.dead = !0), hr.delete(r), br());
    }
  );
}
function wr(e, t) {
  let n = q(`nav`, { class: `et`, "aria-label": `快捷入口` }),
    r = q(`span`, { class: `et-thumb`, "aria-hidden": `true` });
  n.append(r);
  let i = [],
    a = /* @__PURE__ */ new Map(),
    o = null,
    s = null,
    c = 0,
    l = 0,
    u = 0,
    d = 0,
    f = 0,
    p = !1,
    m = () => {
      let e = o === null ? null : i[o];
      if (!e) return null;
      let t = e.getBoundingClientRect(),
        r = n.getBoundingClientRect();
      return { x: t.left - r.left - n.clientLeft, w: t.width };
    },
    h = () => {
      ((r.style.translate = `${d}px 0`), (r.style.width = `${f}px`));
    },
    g = (e) => {
      let t = m();
      if (t) {
        let e = X() ? 1 : 0.2;
        ((d += (t.x - d) * e), (f += (t.w - f) * e), h());
      }
      l = e < u || (t && (Math.abs(t.x - d) > 0.3 || Math.abs(t.w - f) > 0.3)) ? requestAnimationFrame(g) : 0;
    },
    _ = (e) => {
      if (e === o) return;
      let n = o;
      if (((o = e), i.forEach((t, n) => t.toggleAttribute(`data-selected`, n === e)), e === null))
        (r.removeAttribute(`data-on`), (p = !1));
      else {
        let e = m();
        (!p && e && ((d = e.x), (f = e.w), h()),
          r.setAttribute(`data-on`, ``),
          p &&
            n !== null &&
            !X() &&
            r.animate([{ scale: `1 1` }, { scale: `1.18 1.12`, offset: 0.45 }, { scale: `1 1` }], {
              duration: 520,
              easing: `cubic-bezier(.3, 0, .2, 1)`,
            }),
          (p = !0),
          (u = performance.now() + 900),
          (l ||= requestAnimationFrame(g)));
      }
      t?.(e);
    };
  for (let t of e) {
    if (t === `separator`) {
      n.append(q(`div`, { class: `et-sep`, "aria-hidden": `true` }));
      continue;
    }
    let e = i.length,
      r = q(`span`, {}, t.title),
      l = t.href
        ? q(
            `a`,
            { class: `act et-btn`, href: t.href, target: `_blank`, rel: `noopener`, "aria-label": t.title },
            J(t.icon),
            r,
          )
        : q(`button`, { class: `act et-btn`, type: `button`, "aria-label": t.title }, J(t.icon), r);
    (l.addEventListener(`click`, () => {
      (clearTimeout(c), (s = e), _(e), t.run?.());
    }),
      l.addEventListener(`pointerenter`, (t) => {
        t.pointerType !== `touch` &&
          (clearTimeout(c), (c = window.setTimeout(() => _(e), o === null ? 90 : 0)));
      }),
      t.id === "fav" && bindFavorites(l),
      t.id && a.set(t.id, l),
      i.push(l),
      n.append(l));
  }
  return (
    n.addEventListener(`pointerleave`, () => {
      (clearTimeout(c), (c = window.setTimeout(() => _(s), 120)));
    }),
    addEventListener(
      `pointerdown`,
      (e) => {
        o !== null && !e.composedPath().includes(n) && ((s = null), _(null));
      },
      !0,
    ),
    {
      el: n,
      thumb: r,
      buttons: i,
      select: _,
      badge: (e, t, n = !1) => {
        let r = a.get(e);
        if (!r) return;
        let i = r.querySelector(`.et-badge`);
        t <= 0
          ? (i?.remove(), r.setAttribute(`aria-label`, r.querySelector(`span`)?.textContent ?? ``))
          : (i || ((i = q(`i`, { class: `et-badge`, "aria-hidden": `true` })), r.append(i)),
            i.toggleAttribute(`data-dot`, n),
            (i.textContent = n ? `` : t > 99 ? `99+` : String(t)),
            r.setAttribute(
              `aria-label`,
              `${r.querySelector(`span`)?.textContent ?? ``}（${t > 99 ? `99+` : t}）`,
            ));
      },
    }
  );
}
function Br(user) {
  const space = "https://space.bilibili.com/" + user.mid;
  const link = (href, ...children) => q("a", { href, target: "_blank", rel: "noopener" }, ...children);
  const portrait = q(
    "span",
    { class: "account-portrait" },
    q("img", { src: user.face + "@160w_160h_1c.webp", alt: "", referrerpolicy: "no-referrer" }),
  );
  let frameRequested = false;
  async function loadFrame() {
    if (frameRequested) return;
    frameRequested = true;
    try {
      let pendant = user.pendant;
      if (!pendant) {
        const data = await H("https://api.bilibili.com/x/web-interface/card", { mid: user.mid });
        pendant = data?.card?.pendant;
      }
      const urls = new Set([pendant?.image_enhance, pendant?.image].filter(Boolean));
      for (const url of urls) {
        const frame = q("img", {
          class: "account-frame",
          alt: "",
          referrerpolicy: "no-referrer",
          src: I(url),
        });
        try {
          await frame.decode();
        } catch {
          continue;
        }
        portrait.append(frame);
        return;
      }
      if (urls.size) frameRequested = false;
    } catch {
      frameRequested = false;
    }
  }
  const trigger = link(space, portrait);
  trigger.className = "user in";
  trigger.setAttribute("aria-label", user.name + " 的个人空间");
  trigger.setAttribute("aria-expanded", "false");
  const following = q("b", {}, "–"),
    fans = q("b", {}, "–");
  const name = link(space, q("strong", {}, user.name), q("small", {}, "LV" + user.level));
  name.className = "account-name";
  name.title = "个人空间 · UID " + user.mid;
  const stats = q(
    "div",
    { class: "account-stats" },
    link(space + "/relation/follow", following, "关注"),
    link(space + "/relation/fans", fans, "粉丝"),
    link("https://pay.bilibili.com/", q("b", {}, String(user.coins)), "硬币"),
  );
  const row = (icon, label, href, detail) => link(href, J(icon), label, detail && q("small", {}, detail));
  const logout = q("button", { type: "button" }, J(Y.exit), "退出登录");
  const menu = q(
    "nav",
    { class: "account-menu", hidden: true, "aria-label": "账号" },
    name,
    stats,
    row(Y.upload, "投稿管理", "https://member.bilibili.com/platform/upload-manager/article"),
    row(Y.vip, "大会员", "https://account.bilibili.com/big", user.vip && user.vipLabel),
    row(Y.wallet, "我的钱包", "https://pay.bilibili.com/", user.bcoin + " B币"),
    row(Y.gear, "账号设置", "https://account.bilibili.com/account/home"),
    logout,
  );
  const wrap = q("div", { class: "um-wrap" }, trigger, menu);
  let loaded = false,
    closeTimer;
  function outside(event) {
    if (!event.composedPath().includes(wrap)) toggle(false);
  }
  function toggle(open) {
    clearTimeout(closeTimer);
    menu.hidden = !open;
    trigger.setAttribute("aria-expanded", String(open));
    if (!open) {
      document.removeEventListener("pointerdown", outside, true);
      return;
    }
    document.addEventListener("pointerdown", outside, true);
    loadFrame();
    if (!loaded) {
      loaded = true;
      Se()
        .then((data) => {
          following.textContent = kt(data.following);
          fans.textContent = kt(data.follower);
        })
        .catch(() => {
          loaded = false;
        });
    }
  }
  wrap.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") toggle(true);
  });
  wrap.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    closeTimer = setTimeout(() => {
      if (!menu.matches(":focus-within")) toggle(false);
    }, 160);
  });
  trigger.onclick = (event) => {
    if (menu.hidden && (event.pointerType === "touch" || event.pointerType === "pen")) {
      event.preventDefault();
      toggle(true);
    } else toggle(false);
  };
  trigger.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "ArrowDown") {
      event.preventDefault();
      toggle(true);
      name.focus();
    }
  });
  wrap.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !wrap.contains(event.relatedTarget)) toggle(false);
  });
  wrap.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      event.stopPropagation();
      toggle(false);
      trigger.focus();
    }
  });
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) toggle(false);
  });
  logout.onclick = async () => {
    if (!confirm("退出当前 B 站账号？")) return;
    logout.disabled = true;
    try {
      if (await Oe()) location.reload();
    } finally {
      logout.disabled = false;
    }
  };
  return wrap;
}
function Ur(e, t = 300) {
  let n = document.createElement(`button`);
  ((n.type = `button`),
    (n.className = `ts`),
    n.setAttribute(`role`, `switch`),
    wt(
      n,
      `<span class="ts-c" aria-hidden="true"><span class="ts-clouds"></span><span class="ts-stars"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 144 55" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M135.831 3.00688C135.055 3.85027 134.111 4.29946 133 4.35447C134.111 4.40947 135.055 4.85867 135.831 5.71123C136.607 6.55462 136.996 7.56303 136.996 8.72727C136.996 7.95722 137.172 7.25134 137.525 6.59129C137.886 5.93124 138.372 5.39954 138.98 5.00535C139.598 4.60199 140.268 4.39114 141 4.35447C139.88 4.2903 138.936 3.85027 138.16 3.00688C137.384 2.16348 136.996 1.16425 136.996 0C136.996 1.16425 136.607 2.16348 135.831 3.00688ZM31 23.3545C32.1114 23.2995 33.0551 22.8503 33.8313 22.0069C34.6075 21.1635 34.9956 20.1642 34.9956 19C34.9956 20.1642 35.3837 21.1635 36.1599 22.0069C36.9361 22.8503 37.8798 23.2903 39 23.3545C38.2679 23.3911 37.5976 23.602 36.9802 24.0053C36.3716 24.3995 35.8864 24.9312 35.5248 25.5913C35.172 26.2513 34.9956 26.9572 34.9956 27.7273C34.9956 26.563 34.6075 25.5546 33.8313 24.7112C33.0551 23.8587 32.1114 23.4095 31 23.3545ZM0 36.3545C1.11136 36.2995 2.05513 35.8503 2.83131 35.0069C3.6075 34.1635 3.99559 33.1642 3.99559 32C3.99559 33.1642 4.38368 34.1635 5.15987 35.0069C5.93605 35.8503 6.87982 36.2903 8 36.3545C7.26792 36.3911 6.59757 36.602 5.98015 37.0053C5.37155 37.3995 4.88644 37.9312 4.52481 38.5913C4.172 39.2513 3.99559 39.9572 3.99559 40.7273C3.99559 39.563 3.6075 38.5546 2.83131 37.7112C2.05513 36.8587 1.11136 36.4095 0 36.3545ZM56.8313 24.0069C56.0551 24.8503 55.1114 25.2995 54 25.3545C55.1114 25.4095 56.0551 25.8587 56.8313 26.7112C57.6075 27.5546 57.9956 28.563 57.9956 29.7273C57.9956 28.9572 58.172 28.2513 58.5248 27.5913C58.8864 26.9312 59.3716 26.3995 59.9802 26.0053C60.5976 25.602 61.2679 25.3911 62 25.3545C60.8798 25.2903 59.9361 24.8503 59.1599 24.0069C58.3837 23.1635 57.9956 22.1642 57.9956 21C57.9956 22.1642 57.6075 23.1635 56.8313 24.0069ZM81 25.3545C82.1114 25.2995 83.0551 24.8503 83.8313 24.0069C84.6075 23.1635 84.9956 22.1642 84.9956 21C84.9956 22.1642 85.3837 23.1635 86.1599 24.0069C86.9361 24.8503 87.8798 25.2903 89 25.3545C88.2679 25.3911 87.5976 25.602 86.9802 26.0053C86.3716 26.3995 85.8864 26.9312 85.5248 27.5913C85.172 28.2513 84.9956 28.9572 84.9956 29.7273C84.9956 28.563 84.6075 27.5546 83.8313 26.7112C83.0551 25.8587 82.1114 25.4095 81 25.3545ZM136 36.3545C137.111 36.2995 138.055 35.8503 138.831 35.0069C139.607 34.1635 139.996 33.1642 139.996 32C139.996 33.1642 140.384 34.1635 141.16 35.0069C141.936 35.8503 142.88 36.2903 144 36.3545C143.268 36.3911 142.598 36.602 141.98 37.0053C141.372 37.3995 140.886 37.9312 140.525 38.5913C140.172 39.2513 139.996 39.9572 139.996 40.7273C139.996 39.563 139.607 38.5546 138.831 37.7112C138.055 36.8587 137.111 36.4095 136 36.3545ZM101.831 49.0069C101.055 49.8503 100.111 50.2995 99 50.3545C100.111 50.4095 101.055 50.8587 101.831 51.7112C102.607 52.5546 102.996 53.563 102.996 54.7273C102.996 53.9572 103.172 53.2513 103.525 52.5913C103.886 51.9312 104.372 51.3995 104.98 51.0053C105.598 50.602 106.268 50.3911 107 50.3545C105.88 50.2903 104.936 49.8503 104.16 49.0069C103.384 48.1635 102.996 47.1642 102.996 46C102.996 47.1642 102.607 48.1635 101.831 49.0069Z"/></svg></span><span class="ts-circle"><span class="ts-sm"><span class="ts-moon"><span class="ts-spot"></span><span class="ts-spot"></span><span class="ts-spot"></span></span></span></span></span>`,
    ));
  let r = null;
  return (
    n.addEventListener(`click`, e),
    {
      el: n,
      duration: t,
      set(e, t = !0) {
        let i = e === `dark` ? `切换到亮色` : `切换到暗色`;
        if (
          ((n.title = i),
          n.setAttribute(`aria-label`, i),
          n.setAttribute(`aria-checked`, String(e === `dark`)),
          e === r)
        )
          return;
        let a = !r,
          o = !a && !t;
        ((r = e),
          (a || o) && n.classList.add(`ts-still`),
          (n.dataset.state = e),
          o && getComputedStyle(n).opacity,
          (a || o) &&
            requestAnimationFrame(() => requestAnimationFrame(() => n.classList.remove(`ts-still`))));
      },
    }
  );
}
function Wr(e, t = e) {
  let n = q(`div`, { class: `tt`, role: `tooltip`, "aria-hidden": `true` });
  t.append(n);
  let r = 0,
    i = 0,
    a = null,
    o = (e) => {
      let t = e.getAttribute(`title`);
      t && (e.setAttribute(`data-tip`, t), e.removeAttribute(`title`));
    };
  (e.querySelectorAll(`[title]`).forEach(o),
    new MutationObserver((e) =>
      e.forEach((e) => {
        e.type === `attributes`
          ? o(e.target)
          : e.addedNodes.forEach((e) => {
              e instanceof Element && (o(e), e.querySelectorAll(`[title]`).forEach(o));
            });
      }),
    ).observe(e, { subtree: !0, childList: !0, attributes: !0, attributeFilter: [`title`] }));
  let s = (e) => {
      let t = e.dataset.tip;
      if (!t || e.matches(`[data-selected]`)) return;
      let r = e.dataset.kbd;
      (n.replaceChildren(
        q(`span`, {}, t),
        ...(r ? [q(`span`, { class: `tt-kbd` }, ...r.split(` `).map((e) => q(`kbd`, {}, e)))] : []),
      ),
        n.setAttribute(`data-open`, ``));
      let i = e.getBoundingClientRect(),
        a = n.offsetWidth,
        o = Math.max(8, Math.min(innerWidth - a - 8, i.left + i.width / 2 - a / 2));
      ((n.style.left = `${o}px`),
        (n.style.top = `${i.bottom + 8}px`),
        n.style.setProperty(`--ox`, `${i.left + i.width / 2 - o}px`));
    },
    c = () => {
      (clearTimeout(r),
        n.hasAttribute(`data-open`) && (i = performance.now()),
        n.removeAttribute(`data-open`),
        (a = null));
    };
  (e.addEventListener(`pointerover`, (t) => {
    let o = t.target.closest(`[data-tip]`);
    if (o === a) return;
    if (!o || !e.contains(o)) {
      c();
      return;
    }
    clearTimeout(r);
    let l = n.hasAttribute(`data-open`) || performance.now() - i < 600;
    (n.removeAttribute(`data-open`), (a = o), l ? s(o) : (r = window.setTimeout(() => s(o), 400)));
  }),
    e.addEventListener(`pointerleave`, c),
    e.addEventListener(`pointerdown`, c, !0),
    e.addEventListener(`focusin`, (e) => {
      let t = e.target.closest(`[data-tip]`);
      t && t.matches(`:focus-visible`) && ((a = t), s(t));
    }),
    e.addEventListener(`focusout`, c),
    addEventListener(`scroll`, c, { capture: !0, passive: !0 }));
}
var Gr = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#fff" d="M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z"/></svg>`,
  Kr = Gr.replace(`viewBox="0 0 24 24"`, `viewBox="0 1.32 24 21"`).replace(
    `fill="#fff"`,
    `fill="currentColor"`,
  );
var $r = 220;
function ei(e, t = ``) {
  if (!e) return t;
  let n = Math.max(0, Date.now() / 1e3 - e);
  if (n < 60) return `刚刚`;
  if (n < 3600) return `${Math.floor(n / 60)} 分钟前`;
  if (n < 86400) return `${Math.floor(n / 3600)} 小时前`;
  if (n < 604800) return `${Math.floor(n / 86400)} 天前`;
  let r = /* @__PURE__ */ new Date(e * 1e3);
  return t || `${r.getMonth() + 1} 月 ${r.getDate()} 日`;
}
var ti = (e, t, n) => (e ? `${e}@${t}w_${n}h_1c.webp` : ``),
  ni = (e, t, n, r = n) =>
    q(`img`, { class: t, src: ti(e, n, r), alt: ``, loading: `lazy`, referrerpolicy: `no-referrer` });
function ri(e) {
  const removeButton = e.remove
    ? q(
        `button`,
        {
          type: `button`,
          class: `dp-x`,
          title: e.removeLabel || `移出稍后再看`,
          "aria-label": e.removeLabel || `移出稍后再看`,
          onclick: async (n) => {
            (n.preventDefault(), n.stopPropagation());
            let r = n.currentTarget.closest(`a`);
            if (!r || r.dataset.busy) return;
            ((r.dataset.busy = `1`), r.classList.add(`out`));
            try {
              (await e.remove(), r.remove());
            } catch {
              (r.classList.remove(`out`),
                delete r.dataset.busy,
                (r.dataset.err = `1`),
                setTimeout(() => delete r.dataset.err, 1200));
            }
          },
        },
        J(Y.close),
      )
    : ``;

  let t =
    e.cover === void 0
      ? null
      : q(
          `span`,
          { class: `dp-cover` },
          e.cover ? ni(e.cover, ``, 128, 72) : ``,
          e.dur ? q(`i`, { class: `dp-dur` }, At(e.dur)) : ``,
          e.progress === void 0
            ? ``
            : q(`i`, { class: `dp-prog`, style: `--p:${Math.max(0, Math.min(1, e.progress))}` }),
          e.removeInMeta ? null : removeButton,
        );
  let L = q(`p`, { class: `dp-line` }, e.title),
    M =
      e.who || e.sub || e.removeInMeta ? q(`div`, { class: `dp-meta` }, e.who ? q(`b`, {}, e.who) : ``, e.sub ? q(`span`, {}, e.sub) : ``)
        : null;
  if (e.removeInMeta && removeButton) M.append(removeButton);
  return q(`a`,
    { class: `dp-row`, href: e.href, target: `_blank`, rel: `noopener` },
    e.face === void 0
      ? ``
      : q(`span`, { class: `dp-face` + (e.live ? ` live` : ``) }, e.face ? ni(e.face, ``, 64) : ``),
    q(`div`, { class: `dp-body` }, ...(e.rev ? [L, M] : [M, L])),
    e.count === void 0
      ? ``
      : q(`em`, { class: e.count ? `dp-count` : `dp-count zero` }, e.count > 99 ? `99+` : String(e.count)),
    t,
  );
}
function ii(e) {
  const link = q("a", { href: e.all.href, target: "_blank", rel: "noopener" }, e.all.label + " →");
  return e.fav ? bindFavorites(link) : link;
}
function ai(e, t, n) {
  let r = q(`div`, {
      class: `dp` + (t.compact ? ` compact` : ``) + (t.grid ? ` grid` : ``) + (t.fav ? ` fav` : ``),
      role: `dialog`,
      "aria-label": t.title,
      hidden: ``,
    }),
    i = q(`div`, { class: `dp-list` }),
    sideEl = null,
    barEl = null,
    nowEl = null;
  r.append(
    ...(t.fav
      ? ((sideEl = q(`div`, { class: `dp-fav-side`, role: `tablist`, "aria-label": `收藏夹` })),
        (barEl = q(`div`, { class: `dp-fav-bar` })),
        (nowEl = q(`span`, { class: `dp-fav-now` }, t.title)),
        [
          q(`div`, { class: `dp-head` }, nowEl, barEl),
          q(`div`, { class: `dp-fav` }, sideEl, q(`div`, { class: `dp-fav-main` }, i)),
        ])
      : [q(`div`, { class: `dp-head` }, q(`span`, {}, t.title), ii(t)), i]),
  );
  let a = 0,
    o = 0,
    s = !1,
    c = !0,
    l = !1,
    u = (e) =>
      n && t.filterRow
        ? e.filter((e) => {
            let r = t.filterRow(e);
            return !r || n.allows(r);
          })
        : e,
    d = q(`i`, { class: `dp-tail`, "aria-hidden": `true` }),
    f = !1,
    p = () => {
      if (c || l || !t.more || !s || (d.isConnected || i.append(d), !f)) return;
      l = !0;
      let e = q(`div`, { class: `dp-skel` });
      (d.before(e),
        t
          .more()
          .then((t) => {
            if ((e.remove(), !t.length)) {
              ((c = !0), d.before(q(`p`, { class: `dp-end` }, `没有更多了`)));
              return;
            }
            let n = u(t);
            (d.before(...n.map(ri)), n.length || requestAnimationFrame(p));
          })
          .catch(() => {
            (e.remove(), (c = !0));
          })
          .finally(() => {
            ((l = !1), requestAnimationFrame(p));
          }));
    };
  t.more &&
    new IntersectionObserver(
      (e) => {
        ((f = e[e.length - 1].isIntersecting), f && p());
      },
      { root: i, rootMargin: `0px 0px 160px 0px` },
    ).observe(d);
  // Watch Later already returns the full queue. Only mount more rows near the bottom.
  let pending = [], loadId = 0;
  if (t.batchSize) {
    i.addEventListener("scroll", () => {
      if (pending.length && i.scrollHeight - i.scrollTop - i.clientHeight <= 160) {
        i.append(...pending.splice(0, t.batchSize).map(ri));
      }
    }, { passive: true });
  }
  let m = async () => {
      if (t.refresh) return t.refresh();
      if (Date.now() - o < 6e4 && i.querySelector(`.dp-row`)) return;
      const id = ++loadId;
      const keepRows = t.batchSize && i.querySelector(".dp-row");
      o = Date.now();
      if (!keepRows) {
        i.replaceChildren(...Array.from({ length: t.compact ? 5 : 4 }, () => q("div", { class: "dp-skel" })));
      }
      try {
        const items = await t.load();
        if (id !== loadId) return;
        pending = [];
        if (items === null) {
          o = 0;
          i.replaceChildren(q("p", { class: "dp-empty" }, `登录后可在这里看到${t.title}`));
          return;
        }
        const rows = u(items);
        if (t.batchSize) {
          const mounted = i.querySelectorAll(".dp-row").length;
          const batches = Math.max(1, Math.ceil(mounted / t.batchSize));
          pending = rows.splice(batches * t.batchSize);
        }
        const scrollTop = keepRows ? i.scrollTop : 0;
        i.replaceChildren(...(rows.length ? rows.map(ri) : [q("p", { class: "dp-empty" }, t.empty)]));
        if (keepRows) i.scrollTop = scrollTop;
        c = !t.more || !items.length;
        if (!c) requestAnimationFrame(p);
      } catch {
        if (id !== loadId) return;
        o = 0;
        if (!keepRows) i.replaceChildren(q("p", { class: "dp-empty" }, "暂时没取到，稍后再试"));
      }
    },
    h = () => {
      let t = r.parentElement ?? e,
        n = e.getBoundingClientRect(),
        i = t.getBoundingClientRect(),
        a = r.offsetWidth || 360,
        o = Math.min(Math.max(12, n.left + n.width / 2 - a / 2), innerWidth - a - 12);
      ((r.style.left = `${o - i.left}px`), (r.style.top = `${n.bottom - i.top + 10}px`));
    },
    g = () => {
      if (s || (t.enabled && !t.enabled())) return;
      ((s = !0),
        r.parentElement
          ?.querySelectorAll(`.dp[data-open]`)
          .forEach((e) => e !== r && e.dispatchEvent(new Event(`dp-close`))));
      let n = e.closest(`header`) ?? e.parentElement;
      (r.parentNode !== n && n.append(r),
        n
          .querySelectorAll(`.dp[data-open]`)
          .forEach((e) => e !== r && e.dispatchEvent(new Event(`dp-close`))),
        (r.hidden = !1),
        h(),
        m(),
        r.offsetWidth,
        r.setAttribute(`data-open`, ``),
        e.setAttribute(`aria-expanded`, `true`),
        t.onOpen?.());
    },
    _ = () => {
      s &&
        ((s = !1),
        r.removeAttribute(`data-open`),
        e.setAttribute(`aria-expanded`, `false`),
        setTimeout(() => {
          s || (r.hidden = !0);
        }, 200));
    };
  (r.addEventListener(`dp-close`, _),
    t.title === `稍后再看` &&
      addEventListener(`biliglade:later-changed`, () => {
        ((o = 0), s && m());
      }));
  let v = (e) => {
      e.pointerType !== `touch` &&
        (!t.enabled || t.enabled()) &&
        (clearTimeout(a), s || (clearTimeout(0), g()));
    },
    y = () => {
      (clearTimeout(0), clearTimeout(a), (a = window.setTimeout(_, $r)));
    };
  return (
    e.setAttribute(`aria-haspopup`, `dialog`),
    e.setAttribute(`aria-expanded`, `false`),
    e.addEventListener(`pointerenter`, v),
    e.addEventListener(`pointerleave`, y),
    e.addEventListener(`click`, () => {
      (clearTimeout(0), _());
    }),
    r.addEventListener(`pointerenter`, () => clearTimeout(a)),
    r.addEventListener(`pointerleave`, y),
    addEventListener(`keydown`, (e) => {
      e.key === `Escape` && _();
    }),
    addEventListener(`resize`, () => {
      s && h();
    }),
    t.paint &&
      t.paint({
        trigger: e,
        side: sideEl,
        bar: barEl,
        now: nowEl,
        list: i,
        reload() {
          ((o = 0), s && m());
        },
      }),
    {
      close: _,
      invalidate() {
        ((o = 0), s && m());
      },
    }
  );
}
function oi(e) {
  if (e.locked) return { line: e.locked.title, cover: "", kind: e.locked.charge ? "充电专属" : "暂不可见" };
  if (e.video) return { line: e.video.title, cover: e.video.cover, kind: `视频` };
  if (e.article) return { line: e.article.title, cover: e.article.cover, kind: `专栏` };
  let t = e.orig;
  if (t && !e.text) {
    let e = oi(t);
    return { line: `转发 @${t.author}：${e.line}`, cover: e.cover, kind: `转发` };
  }
  return {
    line: e.title || e.text || `分享了动态`,
    cover: e.pics[0] ?? ``,
    kind: e.pics.length ? `图文` : `动态`,
  };
}
var ci = [
    [`番剧`, `anime/`],
    [`国创`, `guochuang/`],
    [`电影`, `movie/`],
    [`电视剧`, `tv/`],
    [`纪录片`, `documentary/`],
    [`综艺`, `variety/`],
    [`动画`, `c/douga/`],
    [`游戏`, `c/game/`],
    [`鬼畜`, `c/kichiku/`],
    [`音乐`, `c/music/`],
    [`舞蹈`, `c/dance/`],
    [`影视`, `c/cinephile/`],
    [`娱乐`, `c/ent/`],
    [`知识`, `c/knowledge/`],
    [`科技`, `c/tech/`],
    [`资讯`, `c/information/`],
    [`美食`, `c/food/`],
    [`生活`, `c/life/`],
    [`汽车`, `c/car/`],
    [`时尚`, `c/fashion/`],
    [`运动`, `c/sports/`],
    [`动物圈`, `c/animal/`],
    [`课堂`, `cheese/`],
    [`排行榜`, `v/popular/rank/all`],
  ],
  li = {
    在看: () => watchingPanel(q, o),
    分区: () => ({
      title: `分区`,
      all: { href: `https://www.bilibili.com/v/popular/all`, label: `热门` },
      empty: ``,
      grid: !0,
      load: async () => ci.map(([e, t]) => ({ href: `https://www.bilibili.com/${t}`, title: e })),
    }),
    直播: () => ({
      title: `正在直播`,
      all: { href: `https://link.bilibili.com/p/center/index#/user-center/follow/1`, label: `我的关注` },
      empty: `关注的主播都还没开播`,
      load: async () =>
        (await te()).live
          .slice(0, 8)
          .map((e) => ({
            href: e.url,
            face: e.face,
            live: !0,
            who: e.name,
            sub: `直播中`,
            title: e.title || `正在直播`,
          })),
    }),
    消息: (e) => ({
      title: `消息`,
      all: { href: `https://message.bilibili.com/`, label: `消息中心` },
      empty: ``,
      compact: !0,
      enabled: e.msgRemind,
      load: async () => {
        let e = await ae(),
          t = `https://message.bilibili.com/#/`;
        return [
          { href: `${t}reply`, title: `回复我的`, count: e.reply },
          { href: `${t}at`, title: `@ 我的`, count: e.at },
          { href: `${t}love`, title: `收到的赞`, count: e.like },
          { href: `${t}system`, title: `系统通知`, count: e.system },
          { href: `${t}whisper`, title: `我的消息`, count: e.chat },
        ];
      },
    }),
    关注: (e) => {
      let t = ``,
        n = !0,
        r = (e) => {
          let t = oi(e);
          return {
            href: e.url,
            face: e.face,
            who: e.author,
            sub: `${ei(e.ts, e.time)} · ${t.kind}`,
            title: t.line,
            cover: t.cover || void 0,
          };
        },
        i = async (e) => {
          if ((e && ((t = ``), (n = !0)), !n)) return [];
          let i = await z(`all`, t);
          return ((t = i.offset), (n = i.more && !!i.offset), i.list.map(r));
        };
      return {
        title: `最新动态`,
        all: { href: `https://t.bilibili.com/`, label: `全部动态` },
        empty: `还没有新动态`,
        onOpen: e.onDyn,
        filterRow: (e) => rn(e),
        load: () => i(!0),
        more: () => i(!1),
      };
    },
    历史: () => ({
      title: `最近看过`,
      all: { href: `https://www.bilibili.com/history`, label: `全部历史` },
      empty: `还没有观看记录`,
      filterRow: (e) => rn(e),
      load: async () =>
        (await j(`all`, null)).list
          .slice(0, 8)
          .map((e) => ({
            href: e.url,
            title: e.title,
            who: e.author,
            sub: `${ei(e.viewAt)} · ${e.device}`,
            cover: e.cover,
            progress: e.duration > 0 ? (e.progress < 0 ? 1 : e.progress / e.duration) : void 0,
            removeLabel: `移出最近看过`,
            remove: () => N(e.kid),
          })),
    }),
    收藏: () => {
      let sideEl = null,
        barEl = null,
        nowEl = null,
        listEl = null,
        reload = null,
        folders = [],
        cur = 0,
        page = 1,
        gen = 0,
        hasMore = !0,
        loading = !1,
        pending = null,
        logged = !0,
        mapRow = (e) => ({
          href: `https://www.bilibili.com/video/${e.bvid}`,
          title: e.title,
          cover: e.cover,
          dur: e.duration,
          who: e.author,
          rev: !0,
        }),
        ensure = () =>
          (pending ??= Pn()
            .then((e) => {
              ((logged = !!e), (folders = e || []));
            })
            .catch(() => {
              folders = [];
            })),
        folder = () => folders[cur] ?? null,
        appendMore = async () => {
          if (loading || !hasMore) return;
          let f = folder();
          if (!f || !listEl) return;
          loading = !0;
          let g = gen,
            e = q(`div`, { class: `dp-skel` });
          listEl.append(e);
          try {
            let t = await Fn(f.id, page + 1);
            if ((e.remove(), g !== gen)) return;
            (page++,
              (hasMore = !!t.more),
              listEl.append(...t.list.map(mapRow).map(ri)),
              hasMore || listEl.append(q(`p`, { class: `dp-end` }, `没有更多了`)));
          } catch {
            e.remove();
          } finally {
            loading = !1;
          }
        },
        paintSide = () => {
          sideEl &&
            sideEl.replaceChildren(
              ...folders.map((f, i) =>
                q(
                  `button`,
                  {
                    type: `button`,
                    class: `dp-fav-tab`,
                    role: `tab`,
                    "aria-selected": String(i === cur),
                    "data-on": i === cur ? `` : !1,
                    onclick: () => {
                      i !== cur &&
                        ((cur = i),
                        (page = 1),
                        gen++,
                        (hasMore = !0),
                        listEl && (listEl.scrollTop = 0),
                        paintSide(),
                        paintBar(),
                        reload && reload());
                    },
                  },
                  q(`span`, { class: `dp-fav-name` }, f.title),
                ),
              ),
            );
        },
        paintBar = () => {
          let f = folder();
          nowEl && (nowEl.textContent = f ? f.title : `收藏夹`);
          if (!barEl) return;
          barEl.replaceChildren(
            ...(f
              ? [
                  q(
                    `a`,
                    {
                      href: `https://www.bilibili.com/list/ml${f.id}`,
                      target: `_blank`,
                      rel: `noopener`,
                      title: `播放这个收藏夹里的全部视频`,
                    },
                    `播放全部`,
                  ),
                  q(
                    `a`,
                    {
                      href: `https://space.bilibili.com/${f.mid}/favlist?fid=${f.id}`,
                      target: `_blank`,
                      rel: `noopener`,
                    },
                    `查看更多`,
                  ),
                ]
              : []),
          );
        };
      return {
        title: `收藏夹`,
        all: { href: favoritesLogin, label: `全部收藏` },
        empty: `这个收藏夹还是空的`,
        fav: !0,
        paint: (e) => {
          ((sideEl = e.side),
            (barEl = e.bar),
            (nowEl = e.now),
            (reload = e.reload),
            (listEl = e.list) &&
              !listEl.dataset.more &&
              ((listEl.dataset.more = `1`),
              listEl.addEventListener(
                `scroll`,
                () => {
                  listEl.scrollTop + listEl.clientHeight >= listEl.scrollHeight - 80 && appendMore();
                },
                { passive: !0 },
              )));
        },
        onOpen: () => {
          folders.length
            ? (paintSide(), paintBar())
            : ensure().then(() => {
                (paintSide(), paintBar());
              });
        },
        load: async () => {
          if ((await ensure(), !logged)) return null;
          let f = folder();
          if (!f) return [];
          ((page = 1), gen++);
          let e = await Fn(f.id, 1);
          return ((hasMore = !!e.more), e.list.map(mapRow));
        },
      };
    },
    稍后: () => ({
      title: `稍后再看`,
      all: { href: `https://www.bilibili.com/list/watchlater`, label: `全部` },
      empty: `稍后再看是空的`,
      batchSize: 24,
      filterRow: (e) => rn(e),
      load: async () => {
        let e = await yn();
        return (
          e &&
          e.map((e) => ({
            href: `https://www.bilibili.com/list/watchlater?bvid=${e.bvid}`,
            title: e.title,
            who: e.author,
            dur: e.duration > 0 ? Math.floor(e.duration) : undefined,
            cover: e.cover,
            progress: e.duration > 0 ? (e.progress < 0 ? 1 : e.progress / e.duration) : void 0,
            removeInMeta: true, removeLabel: `移出稍后再看`,
            remove: () =>
              bn(e.aid).then((t) => {
                if (!t) throw Error(`fail`);
              }),
          }))
        );
      },
    }),
  };
((li.最近看过 = li.历史), (li.稍后再看 = li.稍后));
function ui() {
  let e = q(`span`, { class: `tv`, "aria-hidden": `true` });
  return (wt(e, Kr), e);
}
var di = [
  { title: `关注`, icon: Y.moments, href: `https://t.bilibili.com/`, id: `dyn`, run: Ee },
  { title: `稍后再看`, icon: Y.later, id: `later`, href: `https://www.bilibili.com/list/watchlater` },
  {
    title: "在看",
    id: "watching",
    icon: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 4l3 5m3-5 3 5"/><path d="M10 12v5l4-2.5z" fill="currentColor" stroke="none"/>',
    href: "https://passport.bilibili.com/login",
  },
  { title: `收藏`, id: "fav", icon: Y.fav, href: favoritesLogin },
  { title: `最近看过`, icon: Y.history, href: `https://www.bilibili.com/history` },
  { title: `消息`, icon: Y.message, href: `https://message.bilibili.com/`, id: `msg` },
  { title: `设置`, icon: Y.gear },
];
function hd(e) {
  return di.map((e) => e.title);
}
function fi(e) {
  const onLaterList = e.onLaterList;
  let t = e.msgRemind?.() ?? !0,
    n = q(
      `a`,
      { class: `user`, href: `https://passport.bilibili.com/login`, target: `_blank`, rel: `noopener` },
      `登录`,
    ),
    r = q(`div`, { class: `um-wrap` }, n),
    a = q(`input`, {
      class: `hs-input`,
      type: `search`,
      autocomplete: `off`,
      spellcheck: `false`,
      "aria-label": `搜索视频、UP 主`,
      role: `combobox`,
      "aria-expanded": `false`,
      "aria-controls": `hd-hs-list`,
      "aria-autocomplete": `list`,
    }),
    o = q(
      `form`,
      {
        class: `hero-search hs-hd`,
        role: `search`,
        "data-open": `false`,
        onsubmit: (e) => {
          (e.preventDefault(), hsSubmit());
        },
      },
      q(
        `div`,
        { class: `hs-row` },
        q(
          `div`,
          { class: `hs-field` },
          a,
          q(`div`, { class: `hs-ph`, "aria-hidden": `true` }, `搜索视频、UP 主`),
        ),
        q(`button`, { class: `hs-clear`, type: `button`, title: `清空`, "aria-label": `清空` }, J(Y.close)),
        q(`button`, { class: `hs-btn`, type: `submit`, "aria-label": `搜索` }, J(Y.search)),
      ),
      q(
        `div`,
        { class: `hs-drop` },
        q(
          `div`,
          { class: `hs-drop-in` },
          q(`div`, { class: `hs-list`, id: `hd-hs-list`, role: `listbox`, "aria-label": `搜索建议` }),
        ),
      ),
    );
  let hsList = o.querySelector(`.hs-list`),
    hsClear = o.querySelector(`.hs-clear`),
    hsHot = [],
    hsSug = [],
    hsOpts = [],
    hsSel = -1,
    hsT = 0,
    hsAc = null,
    hsOpen = null,
    hsIsOpen = () => o.dataset.open === `true`,
    hsStrip = (e) => e.replace(/<[^>]+>/g, ``),
    hsClose = () => {
      hsIsOpen() && ((o.dataset.open = `false`), a.setAttribute(`aria-expanded`, `false`), hsAc?.abort());
    },
    hsGo = (e, source) => {
      ((e = String(e ?? ``).trim()), e && (gn(e, source), window.open(vn(e), `_blank`, `noopener`), hsClose()));
    },
    hsSubmit = () => {
      let e = a.value.trim();
      e ? (hsGo(e), a.blur()) : a.focus();
    },
    hsSelTo = (e) => {
      ((hsSel = e),
        hsOpts.forEach((t, n) => t.setAttribute(`aria-selected`, String(n === e))),
        e >= 0 && hsOpts[e]
          ? (hsOpts[e].scrollIntoView({ block: `nearest` }),
            a.setAttribute(`aria-activedescendant`, hsOpts[e].id))
          : a.removeAttribute(`aria-activedescendant`));
    },
    hsOpt = (c, term, run, ...kids) => {
      let el = q(`div`, { class: `hs-opt ${c}`, role: `option`, "aria-selected": `false` }, ...kids);
      return (
        (el.dataset.term = term),
        el.addEventListener(`pointerdown`, (e) => e.preventDefault()),
        el.addEventListener(`click`, () => {
          if (a.value.trim()) a.value = term;
          (run(), hsClose());
        }),
        el.addEventListener(`pointermove`, () => hsSelTo(hsOpts.indexOf(el))),
        el
      );
    },
    hsPaint = () => {
      let v = a.value.trim();
      hsList.replaceChildren();
      let n = 0,
        ix = (e) => (e.style.setProperty(`--i`, String(n)), (e.id = `hs-o${n}`), n++, e);
      if (v) {
        let rows = q(`div`, { class: `hs-rows` });
        rows.append(
          ix(
            hsOpt(
              `hs-row-i hs-go`,
              v,
              () => hsSubmit(),
              J(Y.search),
              q(`span`, { class: `hs-t` }, v),
              q(`kbd`, {}, `↵`),
            ),
          ),
        );
        for (let s of hsSug) {
          if (s.term === v) continue;
          let t = q(`span`, { class: `hs-t` });
          (s.html ? Et(t, s.html) : (t.textContent = hsStrip(s.term)),
            t.textContent || (t.textContent = s.term),
            rows.append(ix(hsOpt(`hs-row-i`, s.term, () => hsGo(s.term), J(Y.search), t, J(Y.arrow)))));
        }
        hsList.append(rows);
      } else {
        let rec = hn().slice(0, 8);
        if (rec.length) {
          let chips = q(`div`, { class: `hs-chips` });
          for (let t of rec) {
            let chip = hsOpt(`hs-chip`, t, () => hsGo(t), q(`span`, {}, t)),
              x = q(`button`, { class: `hs-chip-x`, type: `button`, "aria-label": `删除 ${t}` }, J(Y.close));
            (x.addEventListener(`pointerdown`, (e) => e.preventDefault()),
              x.addEventListener(`click`, (e) => {
                (e.stopPropagation(), _n(t), hsPaint());
              }),
              chip.append(x),
              chips.append(ix(chip)));
          }
          let wipe = q(`button`, { class: `hs-wipe`, type: `button` }, `清空`);
          (wipe.addEventListener(`pointerdown`, (e) => e.preventDefault()),
            wipe.addEventListener(`click`, () => {
              (_n(), hsPaint());
            }),
            hsList.append(
              q(
                `div`,
                { class: `hs-sec` },
                q(
                  `div`,
                  { class: `hs-head` },
                  q(`span`, {}, `最近记录`),
                  q(`span`, { class: `en` }, `Recent`),
                  wipe,
                ),
                chips,
              ),
            ));
        }
        if (hsHot.length) {
          let hot = q(`div`, { class: `hs-hot` });
          (hsHot.forEach((t, i) =>
            hot.append(
              ix(
                hsOpt(
                  `hs-hot-i`,
                  t.keyword,
                  () => hsGo(t.keyword, `hot`),
                  q(`span`, { class: `hs-no${i < 3 ? ` lead` : ``}` }, String(i + 1).padStart(2, `0`)),
                  q(`span`, { class: `hs-t` }, t.name),
                ),
              ),
            ),
          ),
            hsList.append(
              q(
                `div`,
                { class: `hs-sec` },
                q(
                  `div`,
                  { class: `hs-head` },
                  q(`span`, {}, `bilibili 热搜`),
                  q(`span`, { class: `en` }, `Trending`),
                ),
                hot,
              ),
            ));
        }
      }
      ((hsOpts = [...hsList.querySelectorAll(`.hs-opt`)]),
        (hsSel = -1),
        v && hsSelTo(0),
        o.classList.toggle(`has-list`, hsOpts.length > 0));
    };
  hsOpen = () => {
    hsIsOpen() || (hsPaint(), (o.dataset.open = `true`), a.setAttribute(`aria-expanded`, `true`));
  };
  (a.addEventListener(`focus`, hsOpen),
    a.addEventListener(`blur`, () =>
      setTimeout(() => {
        o.contains(o.getRootNode().activeElement) || hsClose();
      }, 0),
    ),
    a.addEventListener(`input`, () => {
      (o.classList.toggle(`has-value`, !!a.value), hsIsOpen() || hsOpen());
      let e = a.value.trim();
      (clearTimeout(hsT),
        hsAc?.abort(),
        (hsSug = []),
        e
          ? (hsPaint(),
            (hsT = window.setTimeout(async () => {
              hsAc = new AbortController();
              try {
                let t = await on(e, hsAc.signal);
                a.value.trim() === e && ((hsSug = t), hsPaint());
              } catch {}
            }, 120)))
          : hsPaint());
    }),
    a.addEventListener(`keydown`, (e) => {
      if ((e.stopPropagation(), !e.isComposing))
        if (e.key === `ArrowDown` || e.key === `ArrowUp`) {
          if ((hsIsOpen() || hsOpen(), !hsOpts.length)) return;
          e.preventDefault();
          let t = e.key === `ArrowDown` ? 1 : -1;
          hsSelTo(hsSel < 0 ? (t > 0 ? 0 : hsOpts.length - 1) : (hsSel + t + hsOpts.length) % hsOpts.length);
          if (a.value.trim()) a.value = hsOpts[hsSel].dataset.term;
        } else if (e.key === `Enter`) {
          if ((e.preventDefault(), hsIsOpen() && hsSel >= 0 && hsOpts[hsSel])) {
            hsOpts[hsSel].click();
            return;
          }
          hsSubmit();
        } else
          e.key === `Escape` &&
            (e.preventDefault(),
            a.value && hsIsOpen()
              ? ((a.value = ``), o.classList.remove(`has-value`), hsPaint())
              : (hsClose(), a.blur()));
    }),
    hsClear.addEventListener(`pointerdown`, (e) => e.preventDefault()),
    hsClear.addEventListener(`click`, () => {
      ((a.value = ``), o.classList.remove(`has-value`), (hsSug = []), hsPaint(), a.focus());
    }),
    addEventListener(
      `pointerdown`,
      (e) => {
        hsIsOpen() && !e.composedPath().includes(o) && hsClose();
      },
      !0,
    ),
    dn()
      .then((e) => {
        ((hsHot = e.slice(0, 10)), hsIsOpen() && !a.value.trim() && hsPaint());
      })
      .catch(() => {}));
  favoritesUser = xe();
  let hsSlot = q(`div`, { class: `hs-hd-slot` }, o),
    s = wr(e.tabs),
    c = null,
    l = [],
    th = null,
    av = null;
  for (let n of s.buttons) {
    let r = n.getAttribute(`aria-label`) ?? ``,
      i = li[r];
    if (!i) continue;
    let a = ai(
      n,
      i({
        onDyn: () => {
          (Ee(), s.badge(`dyn`, 0));
        },
        msgRemind: () => t,
      }),
      e.filter,
    );
    (l.push(a), r === `消息` && (c = a));
  }
  let u = (e) => {
    let t = new Map(di.map((e, t) => [e.title, t])),
      n = hd(e);
    for (let r of s.buttons) {
      let i = r.querySelector(`span`)?.textContent ?? ``;
      ((r.hidden = i !== `设置` && e.headHide.includes(i)),
        (r.style.order = t.has(i) ? String(n.indexOf(i) * 2) : `60`));
    }
    let visibleGroup = false;
    for (const item of s.el.children) {
      if (item.classList.contains("et-sep")) {
        item.style.order = String(Number(item.previousElementSibling.style.order) + 1);
        item.hidden = !visibleGroup;
        visibleGroup = false;
      } else if (item.classList.contains("et-btn") && !item.hidden) visibleGroup = true;
    }
    (s.el.querySelector(`.et-thumb`)?.style.setProperty(`order`, `-1`),
      th && (th.hidden = e.headHide.includes(`主题`)),
      ((av ?? r).hidden = e.headHide.includes(`头像`)));
  };
  (Le()
    .then(u)
    .catch(() => {}),
    ze((e, t) => {
      (e.headHide.join() !== t.headHide.join() || e.headOrder.join() !== t.headOrder.join()) && u(e);
    }),
    e.filter?.onChange(() => l.forEach((e) => e.invalidate())));
  let d = Ur(e.onTheme),
    f = q(
      `header`,
      { class: `top` },
      q(
        `a`,
        { class: `brand`, href: `https://www.bilibili.com/`, title: `首页`, "aria-label": `首页` },
        ui(),
      ),
      hsSlot,
      q(`div`, { class: `acts` }, s.el, r),
    );
  ((th = d.el),
    favoritesUser
      .then((e) => {
        if (!e) return;
        const watching = s.buttons.find((b) => b.getAttribute("aria-label") === "在看");
        if (watching) watching.href = "https://space.bilibili.com/" + e.mid + "/bangumi?follow_status=2";
        ((av = Br(e)),
          r.replaceWith(av),
          Le()
            .then(u)
            .catch(() => {}));
        let n = 0;
        addEventListener(`biliglade:unread`, () => {
          t &&
            (clearTimeout(n),
            (n = window.setTimeout(
              () =>
                Ce()
                  .then((e) => s.badge(`msg`, e))
                  .catch(() => {}),
              600,
            )));
        });
        let i = 0,
          lq = 0,
          a = () => {
            t &&
              !document.hidden &&
              ((i = Date.now()),
              Ce()
                .then((e) => s.badge(`msg`, e))
                .catch(() => {}));
          },
          o = () => {
            document.hidden ||
              ((i = Date.now()),
              Te()
                .then((e) => s.badge(`dyn`, e))
                .catch(() => {}));
          },
          lt = () => {
            document.hidden ||
              yn()
                .then((items) => {
                  s.badge(`later`, items ? items.length : 0);
                  onLaterList?.(items);
                })
                .catch(() => {});
          },
          c = () => {
            (o(), a(), lt());
          };
        (c(),
          Cr(12e4, c),
          document.addEventListener(`visibilitychange`, () => {
            Date.now() - i > 3e4 && c();
          }),
          addEventListener(`biliglade:later-changed`, () => {
            (clearTimeout(lq), (lq = window.setTimeout(lt, 600)));
          }));
      })
      .catch(() => {}));
  let p = (e) => {
    t !== e &&
      ((t = e),
      e
        ? document.hidden ||
          Ce()
            .then((e) => s.badge(`msg`, e))
            .catch(() => {})
        : (s.badge(`msg`, 0), c?.close()));
  };
  return (
    n.classList.contains(`in`) || (n.dataset.tip = `登录 B 站`),
    Wr(f),
    addEventListener(`keydown`, (t) => {
      t.key !== `/` ||
        t.ctrlKey ||
        t.metaKey ||
        t.altKey ||
        t
          .composedPath()
          .some(
            (x) =>
              x instanceof HTMLInputElement ||
              x instanceof HTMLTextAreaElement ||
              (x instanceof HTMLElement && x.isContentEditable),
          ) ||
        (t.preventDefault(),
        ((e) => e.visibility === `hidden` || e.opacity === `0`)(getComputedStyle(o))
          ? e.onSearch?.(``)
          : a.focus());
    }),
    { el: f, input: a, sunMoon: d, glass: [o, s.el], thumb: s.thumb, setMsgRemind: p }
  );
}
var pi = `biliglade:activity`,
  mi = (e) => String(e).padStart(2, `0`),
  hi = (e) => `${e.getFullYear()}-${mi(e.getMonth() + 1)}-${mi(e.getDate())}`,
  gi = (e) => `${mi(e.getHours())}:${mi(e.getMinutes())}`,
  _i = /^([01]\d|2[0-3]):[0-5]\d$/,
  vi = /^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/;
function yi(e) {
  if (!e || typeof e != `object` || Array.isArray(e)) return null;
  let t = {};
  for (let [n, r] of Object.entries(e)) {
    if (!vi.test(n) || !r || typeof r != `object`) continue;
    let e = r,
      i = (e) =>
        typeof e == `number` && Number.isFinite(e) && e >= 0 ? Math.min(Math.round(e), 86400) : void 0,
      a = { s: i(e.s) ?? 0 },
      o = i(e.h);
    (o !== void 0 && (a.h = o),
      typeof e.f == `string` && _i.test(e.f) && (a.f = e.f),
      typeof e.hf == `string` && _i.test(e.hf) && (a.hf = e.hf),
      (a.s || a.h || a.f || a.hf) && (t[n] = a));
  }
  return t;
}
const previewUrls = new Map(),
  previewIds = new Map();
function previewRequest(cache, key, load) {
  const hit = cache.get(key);
  if (hit && hit.until > Date.now()) return hit.promise;
  cache.delete(key);
  if (cache.size >= 128) cache.delete(cache.keys().next().value);
  const entry = { until: Date.now() + 300000 };
  entry.promise = Promise.resolve()
    .then(load)
    .catch(() => null)
    .then((value) => {
      if (!value) entry.until = Date.now() + 5000;
      return value;
    });
  cache.set(key, entry);
  return entry.promise;
}
function Ni(bvid, cid) {
  return previewRequest(previewUrls, bvid + ":" + cid, async () => {
    const data = await f("/x/player/wbi/playurl", {
      bvid,
      cid,
      qn: 16,
      fnval: 1,
      fnver: 0,
      fourk: 0,
      platform: "html5",
      high_quality: 1,
    });
    return data.durl?.[0]?.url?.replace(/^http:/, "https:") ?? null;
  });
}
function Fi(bvid) {
  return previewRequest(
    previewIds,
    bvid,
    async () => (await o("/x/player/pagelist", { bvid }))?.[0]?.cid ?? 0,
  );
}
function Ii(e, t) {
  let generation = 0,
    n = 0,
    r = null,
    i = () => {
      ++generation;
      if ((clearTimeout(n), !r)) return;
      let { cover: e, video: t, bar: i } = r;
      ((r = null),
        e.classList.remove(`playing`),
        t.pause(),
        setTimeout(() => {
          (t.removeAttribute(`src`), t.load(), t.remove(), i.remove());
        }, 250));
    };
  (e.addEventListener(`mouseover`, (e) => {
    let a = e.target.closest?.(`.cover, .dy-vcover[data-bvid]`);
    if (!a || a === r?.cover || !t()) return;
    let o = a.closest(`.card, .dy`),
      s = o && Cn.get(o),
      c = s?.bvid ?? a.getAttribute(`data-bvid`) ?? ``;
    if (!c || a.contains(e.relatedTarget instanceof Node ? e.relatedTarget : null)) return;
    i();
    const id = generation,
      valid = () => generation === id && !document.hidden && a.isConnected && a.matches(":hover") && t();
    n = window.setTimeout(async () => {
      if (!valid()) return;
      let e = s?.cid || (await Fi(c));
      if (!e || !valid()) return;
      let url = await Ni(c, e);
      if (!url || !valid()) return;
      let n = q(`video`, { muted: !0, playsinline: !0, loop: !0, preload: `auto`, class: `pv` });
      n.muted = !0;
      let i = q(`span`, { class: `pv-bar` });
      (n.addEventListener(`timeupdate`, () => {
        n.duration && (i.style.transform = `scaleX(${n.currentTime / n.duration})`);
      }),
        n.addEventListener(
          `playing`,
          () => {
            if (r?.video === n) a.classList.add(`playing`);
          },
          { once: !0 },
        ),
        (n.src = url),
        a.append(n, i),
        (r = { cover: a, video: n, bar: i }),
        n.play().catch(() => {
          if (r?.video === n) {
            a.classList.remove("playing");
            n.remove();
            i.remove();
            r = null;
          }
        }));
    }, 500);
  }),
    e.addEventListener(`mouseout`, (e) => {
      let t = e.target.closest?.(`.cover, .dy-vcover[data-bvid]`);
      if (!t) return;
      let n = e.relatedTarget;
      (n && t.contains(n)) || (t !== r?.cover && r) || i();
    }));
}
function Li(e, t) {
  let n = null,
    r = pr({
      title: `设置`,
      eyebrow: `Preferences`,
      width: 924,
      center: !0,
      onOpen: () => {
        if (!connected()) {
          r.close();
          return;
        }
        if (n) {
          n.sync(e(), true);
          n.resetView();
        } else {
          n = Ri(r, e, t);
          n.resetView = organizePreferences(r.body);
        }
      },
    });
  return {
    sheet: r,
    sync(e) {
      n?.sync(e);
    },
  };
}
function Ri(e, t, n) {
  let r = (e) =>
      Re(e).catch(() => {
        i("设置保存失败，请重试");
        return null;
      }),
    i = (t) => Mn(e.el.closest(`.app`) ?? e.el, t),
    a = t(),
    bgLibHost = q(`div`, { class: `bglib` }),
    bgLib = null,
    bgLibCount = 0,
    bgLibHint = () => (bgLibCount ? `${bgLibCount} 张` : `还没有图片`),
    o = Dn(
      [
        [`auto`, `跟随系统`],
        [`light`, `亮色`],
        [`dark`, `暗色`],
      ],
      a.theme,
      (e) => r({ theme: e }),
    ),
    hideRecs = Z(a.hideWatchRecommendations === true, "屏蔽推荐视频", (value) => r({ hideWatchRecommendations: value })),
    dmList = Z(a.hideDanmakuList !== false, "屏蔽弹幕列表", (value) => r({ hideDanmakuList: value })),
    summaryToggle = Z(a.summaryEnabled !== false, "视频总结", (value) => r({ summaryEnabled: value })),
    summaryOptions = q("div", { class: "mg-summary-host" }),
    s = Z(a.watch, `其他页面重设计`, (e) => r({ watch: e })),
    c = Z(a.hoverPreview, `悬停预览`, (e) => r({ hoverPreview: e })),
    u = Z(a.reduceMotion, `减少动画`, (e) => r({ reduceMotion: e })),
    p = (e, n) => {
      let i = new Set(t().homeHide);
      return (n ? i.delete(e) : i.add(e), r({ homeHide: ke.filter((e) => i.has(e)) }));
    },
    m = (e, t) => Z(!a.homeHide.includes(e), t, (t) => p(e, t)),
    h = m(`search`, `搜索框`),
    _ = m(`refresh`, `换一批`),
    v = [
      [`author`, `UP 主`],
      [`views`, `播放`],
      [`danmaku`, `弹幕`],
      [`ago`, `发布时间`],
      [`dur`, `时长`],
      [`reason`, `推荐理由`],
    ],
    y = (e) => v.map(([e]) => e).filter((t) => !e.includes(t)),
    b = Nn(v, y(a.homeHide), (e) => {
      let n = t().homeHide.filter((e) => !v.some(([t]) => t === e)),
        i = v.map(([e]) => e).filter((t) => !e.includes(t));
      return r({ homeHide: ke.filter((e) => n.includes(e) || i.includes(e)) });
    }),
    C = q(`div`, { class: `home-order` }),
    E = Me(a.homeOrder);
  function D() {
    let e = C.getRootNode().activeElement?.dataset.focus ?? ``;
    (C.replaceChildren(
      ...E.map((e, t) => {
        let n = je[e],
          r = q(
            `button`,
            {
              type: `button`,
              class: `home-order-btn`,
              "aria-label": `上移${n}`,
              title: `上移`,
              disabled: t === 0,
              "data-focus": `${e}:up`,
            },
            `↑`,
          ),
          i = q(
            `button`,
            {
              type: `button`,
              class: `home-order-btn`,
              "aria-label": `下移${n}`,
              title: `下移`,
              disabled: t === E.length - 1,
              "data-focus": `${e}:down`,
            },
            `↓`,
          );
        return (
          r.addEventListener(`click`, () => O(e, -1)),
          i.addEventListener(`click`, () => O(e, 1)),
          q(
            `div`,
            { class: `home-order-row`, "data-section": e },
            q(`span`, { class: `home-order-name` }, n),
            q(`span`, { class: `home-order-btns` }, r, i),
          )
        );
      }),
    ),
      e && C.querySelector(`[data-focus="${e}"]`)?.focus());
  }
  function O(e, t) {
    let n = E.indexOf(e),
      i = n + t;
    if (n < 0 || i < 0 || i >= E.length) return;
    let a = [...E];
    (([a[n], a[i]] = [a[i], a[n]]), (E = a), D(), r({ homeOrder: a }));
  }
  D();
  let F = Dn(
      [
        [`0`, `自动`],
        [`4`, `4 个`],
        [`5`, `5 个`],
      ],
      String(a.cols),
      (e) => r({ cols: Number(e) }),
    ),
    I = Dn(
      [
        [`serif`, `衬线`],
        [`sans`, `无衬线`],
      ],
      a.titleFont,
      (e) => r({ titleFont: e }),
    ),
    L = Z(a.monoNum, `数字用等宽字体`, (e) => r({ monoNum: e })),
    R = q(`input`, {
      type: `text`,
      class: `font-field font-in`,
      value: a.bodyFont,
      placeholder: `比如 微软雅黑、HarmonyOS Sans SC`,
      "aria-label": `自定义字体`,
      spellcheck: `false`,
    }),
    z = q(`button`, { type: `button`, class: `ghost small` }, q(`span`, {}, `默认`)),
    te = 0,
    B = () => {
      clearTimeout(te);
      let e = Ne(R.value);
      e !== t().bodyFont &&
        (r({ bodyFont: e }),
        i(
          e
            ? `正文字体：${e}${document.fonts.check(`14px "${e}"`) ? `` : `（本机可能没装这个字体）`}`
            : `正文字体改回默认`,
        ));
    };
  (R.addEventListener(`input`, () => {
    (clearTimeout(te), (te = window.setTimeout(B, 700)));
  }),
    R.addEventListener(`keydown`, (e) => {
      (e.stopPropagation(), e.key === `Enter` && B());
    }),
    R.addEventListener(`blur`, B),
    z.addEventListener(`click`, () => {
      ((R.value = ``), B());
    }));
  let V = q(`div`, { class: `font-box` }, q(`div`, { class: `font-row` }, R, z)),
    ne = [
      [`足迹`, Y.heat],
      [`原版`, Y.exit],
      [`头像`, Y.user],
    ],
    H = q(`div`, { class: `hl`, role: `list`, "aria-label": `顶栏入口` }),
    re = (e) => hd(e),
    ie = () => {
      let e = t(),
        n = re(e),
        i = (i, a, o) => {
          let s = !e.headHide.includes(i),
            c = Z(s, `顶栏显示${i}`, (e) =>
              r({ headHide: e ? t().headHide.filter((e) => e !== i) : [...t().headHide, i] }).then(ie),
            ),
            l = (e, t, a) => {
              let s = q(`button`, { type: `button`, class: `hl-mv`, "aria-label": `${i}${t}`, title: t }, a);
              return (
                o === null || o + e < 0 || o + e >= n.length
                  ? (s.disabled = !0)
                  : (s.onclick = () => {
                      let t = [...n];
                      (([t[o], t[o + e]] = [t[o + e], t[o]]), r({ headOrder: t }).then(ie));
                    }),
                s
              );
            },
            u = q(
              `div`,
              { class: `hl-row`, role: `listitem` },
              J(a),
              q(`span`, {}, i),
              o === null ? q(`span`) : l(-1, `上移`, `↑`),
              o === null ? q(`span`) : l(1, `下移`, `↓`),
              c,
            );
          return (s || (u.dataset.off = ``), u);
        };
      H.replaceChildren(
        ...n.map((e) => i(e, di.find((t) => t.title === e).icon, null)),
        q(`div`, { class: `hl-sep`, "aria-hidden": `true` }),
        ...ne.map(([e, t]) => i(e, t, null)),
      );
    };
  ie();
  let ae = q(
      `button`,
      { type: `button`, class: `ghost small`, onclick: () => r({ headHide: [], headOrder: [] }).then(ie) },
      q(`span`, {}, `恢复默认`),
    ),
    oe = Dn(
      [
        [`100`, `100%`],
        [`110`, `110%`],
        [`120`, `120%`],
      ],
      String(a.zoom),
      (e) => r({ zoom: Number(e) }),
    ),
    se = Z(a.cmdK, `Ctrl+K 打开命令面板`, (e) => r({ cmdK: e })),
    searchHistorySwitch = Z(a.recordSearchHistory !== false, "记录搜索历史", value => r({ recordSearchHistory: value })),
    ce = [
      [``, `B 站默认`],
      [`upos-sz-mirrorali.bilivideo.com`, `阿里云`],
      [`upos-sz-mirroralib.bilivideo.com`, `阿里云 B`],
      [`upos-sz-mirrorcos.bilivideo.com`, `腾讯云`],
      [`upos-sz-mirrorcosb.bilivideo.com`, `腾讯云 B`],
      [`upos-sz-mirrorhw.bilivideo.com`, `华为云`],
      [`upos-sz-mirrorhwb.bilivideo.com`, `华为云 B`],
      [`upos-sz-mirror08c.bilivideo.com`, `华为云 08c`],
      [`upos-sz-mirrorbd.bilivideo.com`, `百度云`],
      [`upos-sz-mirroraliov.bilivideo.com`, `阿里云 海外`],
      [`upos-sz-mirrorcosov.bilivideo.com`, `腾讯云 海外`],
      [`upos-hz-mirrorakam.akamaized.net`, `Akamai 海外`],
    ],
    le = /* @__PURE__ */ new Map(),
    ue = q(`div`, { class: `hl cdn`, role: `radiogroup`, "aria-label": `视频 CDN 节点` }),
    de = () => {
      let e = t().cdn;
      ue.replaceChildren(
        ...ce.map(([t, n]) => {
          let i = le.get(t);
          return q(
            `button`,
            {
              type: `button`,
              class: `hl-row cdn-row`,
              role: `radio`,
              "aria-checked": String(e === t),
              onclick: () => r({ cdn: t }).then(de),
            },
            q(`i`, { class: `cdn-dot`, "aria-hidden": `true` }),
            q(`span`, {}, n),
            q(`small`, { class: `cdn-host` }, t || `自动分配`),
            q(
              `span`,
              {
                class: `cdn-ms`,
                "data-q": i === void 0 ? `` : i < 0 ? `bad` : i < 120 ? `good` : i < 300 ? `ok` : `bad`,
              },
              i === void 0 ? `` : i < 0 ? `超时` : `${i} ms`,
            ),
            q(`span`),
          );
        }),
      );
    };
  de();
  let fe = async (e) => {
      let t = 1 / 0;
      for (let n = 0; n < 3; n++) {
        let n = new AbortController(),
          r = setTimeout(() => n.abort(), 3e3),
          i = performance.now();
        try {
          (await fetch(`https://${e}/?biliglade-ping=${Date.now()}`, {
            mode: `no-cors`,
            cache: `no-store`,
            signal: n.signal,
            credentials: `omit`,
          }),
            (t = Math.min(t, performance.now() - i)));
        } catch {}
        clearTimeout(r);
      }
      return t === 1 / 0 ? -1 : Math.round(t);
    },
    pe = q(
      `button`,
      {
        type: `button`,
        class: `ghost small`,
        onclick: async () => {
          (pe.setAttribute(`disabled`, ``),
            (pe.textContent = `测速中…`),
            await Promise.all(
              ce
                .filter(([e]) => e)
                .map(async ([e]) => {
                  (le.set(e, await fe(e)), de());
                }),
            ),
            pe.removeAttribute(`disabled`),
            (pe.textContent = `重新测速`));
        },
      },
      `测速`,
    ),
    ge = Z(a.wide, `宽屏模式`, (e) => r({ wide: e })),
    _e = Z(a.autoWeb, `自动网页全屏`, (e) => r({ autoWeb: e })),
    ve = Z(a.webScroll, `网页全屏可滚动`, (e) => r({ webScroll: e })),
    ye = Z(a.speedKeys, `倍速快捷键`, (e) => r({ speedKeys: e })),
    be = Z(a.replyTree, `楼中楼对话树`, (e) => r({ replyTree: e })),
    xe = Z(a.msgRemind, `消息提醒`, (e) => r({ msgRemind: e })),
    Se = On(a.filters.keywords, `输入关键词，回车添加；/正则/ 也可以`, (e) =>
      r({ filters: { ...t().filters, keywords: e } }),
    ),
    Ce = On(a.filters.ups, `UP 主昵称或 MID`, (e) => r({ filters: { ...t().filters, ups: e } })),
    we = kn(
      [0, 1e3, 1e4, 5e4, 1e5, 1e6],
      a.filters.minViews,
      (e) => (e ? `≥ ${kt(e)}` : `不限`),
      (e) => r({ filters: { ...t().filters, minViews: e } }),
      `最低播放量`,
    ),
    Te = Dn(
      [
        [`0`, `不限`],
        [`60`, `1 分钟`],
        [`180`, `3 分钟`],
        [`600`, `10 分钟`],
      ],
      String(a.filters.minDuration),
      (e) => r({ filters: { ...t().filters, minDuration: Number(e) } }),
    ),
    Ee = Z(a.hideAds, `隐藏广告`, (e) => r({ hideAds: e })),
    hotSw = Z(a.showFeedHot === !0, `显示关注页热搜栏`, (e) => r({ showFeedHot: e })),
    De = Dn(
      [
        [`random`, `随机`],
        [`fixed`, `固定`],
        [`image`, `图片`],
        [`off`, `关闭`],
      ],
      a.bg.mode,
      (e) => {
        e === `image`
          ? bgLib
            ? bgLib.requestImage()
            : r({ bg: { ...t().bg, mode: e } })
          : r({ bg: { ...t().bg, mode: e } });
      },
    ),
    Oe = q(`div`, { class: `swatches`, role: `radiogroup`, "aria-label": `背景样式` }),
    Ae = (e = t()) => {
      const mode = e.bg.mode;
      Oe.closest(".block")?.toggleAttribute("hidden", mode !== "fixed" && mode !== "random");
      W.closest(".sd")?.toggleAttribute("hidden", mode !== "random");
      He.closest(".block")?.toggleAttribute("hidden", mode === "off");
      let r = e.bg.mode === `fixed` ? e.bg.shader : e.bg.mode === `random` ? n() : null,
        pl = e.bg.pool ?? [];
      (Oe.querySelectorAll(`.sw-item`).forEach((t) => {
        (t.setAttribute(`aria-checked`, String(t.dataset.v === r)),
          t.toggleAttribute(`data-off`, e.bg.mode === `random` && !!pl.length && !pl.includes(t.dataset.v)));
      }),
        Fe());
    },
    U = !1,
    Pe = 0,
    Fe = () => {
      if (!U || Oe.closest("[hidden]")) return;
      let e = Oe.closest(`.app`)?.dataset.theme === `light` ? `light` : `dark`;
      if (Oe.dataset.thumbs === e) return;
      let t = [...Oe.querySelectorAll(`.sw-chip`)],
        n = [];
      for (let r of t) {
        let t = bt(r.dataset.id, e);
        t ? (r.style.backgroundImage = `url(${t})`) : n.push(r);
      }
      if (!n.length) {
        Oe.dataset.thumbs = e;
        return;
      }
      if (!U) return;
      (clearTimeout(Pe), cancelAnimationFrame(Pe));
      let r = () => {
        let t = n.shift();
        if (!t) {
          Oe.dataset.thumbs = e;
          return;
        }
        let i = xt(t.dataset.id, e);
        (i && (t.style.backgroundImage = `url(${i})`), (Pe = requestAnimationFrame(r)));
      };
      Pe = window.setTimeout(r, 480);
    };
  new IntersectionObserver((e) => {
    ((U = e.some((e) => e.isIntersecting)), U ? Fe() : (clearTimeout(Pe), cancelAnimationFrame(Pe)));
  }).observe(Oe);
  for (let e of $e) {
    let n = q(
      `button`,
      {
        type: `button`,
        class: `sw-item`,
        role: `radio`,
        onclick: () => r({ bg: { ...t().bg, mode: `fixed`, shader: e } }),
      },
      q(`span`, { class: `sw-chip sw-${e}`, "data-id": e }),
      q(`span`, {}, nt[e]),
    );
    ((n.dataset.v = e), Oe.append(n));
  }
  let W = q(`div`, { class: `pool-chips`, role: `group`, "aria-label": `随机范围` }),
    G = null,
    Le = () => {
      let e = G ?? t().bg.pool ?? [];
      return e.length ? e : [...$e];
    },
    bgPoolSet = (e) => {
      let n = e.filter((x) => x === `mine` || $e.includes(x)),
        s = n.filter((x) => $e.includes(x)),
        m = n.includes(`mine`);
      ((G = s.length === $e.length && !m ? [] : [...s, ...(m ? [`mine`] : [])]),
        Promise.resolve(r({ bg: { ...t().bg, pool: G } })).then(() => Ae()),
        ze(),
        ((s) => {
          if (s)
            s.textContent =
              !G || !G.length
                ? `全部样式`
                : `${G.filter((x) => x !== `mine`).length} 款${G.includes(`mine`) ? ` + 图片` : ``}`;
        })(W.closest?.(`.sd`)?.querySelector?.(`.sd-sum`)));
    },
    bgPoolChip = (v, label) => {
      let b = q(
        `button`,
        {
          type: `button`,
          class: `pool-chip`,
          onclick: () => {
            let e = Le(),
              i = e.includes(v) ? e.filter((x) => x !== v) : [...e, v];
            if (!i.length || (v !== `mine` && !i.some((x) => x !== `mine`))) return;
            bgPoolSet(i);
          },
        },
        label,
      );
      return ((b.dataset.v = v), b);
    },
    ze = () => {
      let e = Le();
      W.querySelectorAll(`button`).forEach((t) =>
        t.setAttribute(`aria-pressed`, String(e.includes(t.dataset.v))),
      );
    },
    bgMineChip = bgPoolChip(`mine`, `我的图片`);
  for (let e of $e) W.append(bgPoolChip(e, nt[e]));
  (W.append(bgMineChip), ze());
  let He = An(
      a.bg.intensity,
      (e) => `${Math.round(e * 100)}%`,
      (e) => r({ bg: { ...t().bg, intensity: e } }),
      `背景强度`,
    ),
    Ge = async () => {
      if (!connected()) return;
      let n = {
          app: `biliglade`,
          format: 1,
          version: chrome.runtime.getManifest().version,
          exportedAt: /* @__PURE__ */ new Date().toISOString(),
          settings: t(),
        },
        r = new Blob([JSON.stringify(n, null, 2)], { type: `application/json` }),
        a = q(`a`, {
          href: URL.createObjectURL(r),
          download: `settings-backup-${/* @__PURE__ */ new Date().toISOString().slice(0, 10)}.json`,
        });
      (a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 2e3), i(`已导出设置`));
    },
    Ke = q(`input`, {
      type: `file`,
      accept: `application/json,.json`,
      hidden: !0,
      "aria-label": `选择要导入的备份文件`,
    });
  Ke.addEventListener(`change`, async () => {
    let e = Ke.files?.[0];
    if (((Ke.value = ``), !e)) return;
    let t;
    try {
      if (e.size > 5e6) throw Error(`文件太大`);
      if (((t = JSON.parse(await e.text())), !t || typeof t != `object` || t.app !== `biliglade`))
        throw Error(`无法识别此备份文件`);
    } catch (e) {
      i(`导入失败：${e.message || `文件格式不对`}`);
      return;
    }
    let n = t.settings === void 0 ? null : Be(t.settings);
    if (!n) {
      i(`导入失败：备份里没有可用的设置`);
      return;
    }
    let s = typeof t.exportedAt == `string` ? `（${t.exportedAt.slice(0, 10)} 导出）` : ``;
    confirm(`导入备份${s}：\n· 用备份覆盖当前设置（主题、背景、过滤）\n\n继续吗？`) &&
      (await Ve(n)) &&
      i(`已导入设置`);
  });
  let qe = q(`button`, { type: `button`, class: `ghost small`, onclick: Ge }, q(`span`, {}, `导出`)),
    Je = q(
      `button`,
      { type: `button`, class: `ghost small`, onclick: () => Ke.click() },
      q(`span`, {}, `导入`),
    ),
    Ye = Z(a.appFeed, `App 推荐流`, (e) => r({ appFeed: e })),
    Xe = Z(a.rerank, `按观看历史重排`, (e) => r({ rerank: e })),
    Ze = q(`small`, { class: `af-stat` }, `…`),
    Qe = q(`div`, { class: `af-qr`, hidden: !0 }),
    et = q(`small`, { class: `af-note` }),
    tt = q(`button`, { type: `button`, class: `ghost small` }, q(`span`, {}, `扫码授权`)),
    rt = q(`button`, { type: `button`, class: `ghost small`, hidden: !0 }, q(`span`, {}, `取消授权`)),
    K = 0,
    it = !1,
    at = () => {
      (window.clearTimeout(K), (K = 0));
    },
    ot = async () => {
      let e = await x().catch(() => null);
      ((it = !!e?.authed),
        (Ze.textContent = it
          ? `已授权 · UID ${e.mid}${e.exp ? ` · ${/* @__PURE__ */ new Date(e.exp * 1e3).toLocaleDateString()} 到期` : ``}`
          : `未授权：推荐来自 App，但不是你的个性化推荐`),
        (tt.querySelector(`span`).textContent = it ? `重新扫码` : `扫码授权`),
        (rt.hidden = !it),
        ct.forEach((e) => e()));
    },
    st = (e) =>
      import(`./chunk-DtWdxa9d.js`).then(({ default: t }) => {
        let n = t(0, `M`);
        (n.addData(e), n.make());
        let r = n.getModuleCount(),
          i = ``;
        for (let e = 0; e < r; e++) for (let t = 0; t < r; t++) n.isDark(e, t) && (i += `M${t} ${e}h1v1h-1z`);
        let a = new DOMParser().parseFromString(
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${r + 4} ${r + 4}" shape-rendering="crispEdges" role="img" aria-label="授权二维码"><rect x="-2" y="-2" width="${r + 4}" height="${r + 4}" fill="#fff"/><path d="${i}" fill="#111"/></svg>`,
          `image/svg+xml`,
        ).documentElement;
        Qe.replaceChildren(document.importNode(a, !0));
      });
  ((tt.onclick = async () => {
    (at(), (tt.disabled = !0));
    let n = await w().catch((e) => ({ ok: !1, error: String(e) }));
    if (((tt.disabled = !1), !n.ok || !n.url || !n.code)) {
      i(`拿不到二维码：${n.error || `网络错误`}`);
      return;
    }
    (await st(n.url), (Qe.hidden = !1), (et.textContent = `用手机 B 站 App 扫一扫，在手机上点「确认登录」`));
    let a = n.code,
      o = Date.now(),
      s = async () => {
        if (!e.el.isConnected || Date.now() - o > 18e4) {
          ((Qe.hidden = !0), (et.textContent = `二维码已过期，再点一次「扫码授权」`));
          return;
        }
        let n = await T(a).catch(() => null);
        n?.state === `done`
          ? ((Qe.hidden = !0),
            (et.textContent = ``),
            i(`授权好了，推荐换成你手机上的那套`),
            t().appFeed || (await r({ appFeed: !0 })),
            await ot())
          : n?.state === `expired`
            ? ((Qe.hidden = !0), (et.textContent = `二维码已过期，再点一次「扫码授权」`))
            : (n?.state === `scanned` && (et.textContent = `已扫码，请在手机上确认`),
              (K = window.setTimeout(s, 2e3)));
      };
    K = window.setTimeout(s, 2e3);
  }),
    (rt.onclick = async () => {
      (at(), await S(), i(`已取消授权，本机的授权凭证已删除`), await ot());
    }),
    ot());
  let ct = [],
    lt = (e, t, ...n) => {
      let r = `sd-${ct.length}`,
        i = q(`small`, { class: `sd-sum` }),
        a = q(`div`, { class: `sd-in` }, ...n.filter(Boolean)),
        o = q(`div`, { class: `sd-panel`, id: r, role: `region` }, a),
        s = q(
          `button`,
          { type: `button`, class: `sd-head`, "aria-expanded": `false`, "aria-controls": r },
          q(`span`, { class: `sd-t` }, e),
          i,
          q(`span`, { class: `sd-chev`, "aria-hidden": `true` }),
        );
      s.querySelector(`.sd-chev`).innerHTML =
        `<svg viewBox="0 0 16 16" width="16" height="16"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      let c = (e) => {
        (s.setAttribute(`aria-expanded`, String(e)),
          l.toggleAttribute(`data-open`, e),
          a.toggleAttribute(`inert`, !e));
      };
      s.onclick = () => c(s.getAttribute(`aria-expanded`) !== `true`);
      let l = q(`div`, { class: `sd` }, s, o),
        u = () => {
          i.textContent = t();
        };
      return (ct.push(u), u(), c(!1), l);
    };
  return (
    e.body.classList.add("preferences"),
    e.body.append(
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `外观`),
        $(`明暗`, null, o),
        Q(`封面悬停预览`, `鼠标停留半秒后静音播放`, c),
        Q(`减少动画`, `暂停背景与悬停动画，减少界面过渡`, u),
        Q(`其他页面重设计`, `播放页、搜索页、空间、动态等，只换外观不改功能`, s),
        lt(
          `字体与缩放`,
          () => {
            let e = t();
            return [
              e.titleFont === `sans` ? `无衬线标题` : `衬线标题`,
              e.bodyFont || ``,
              e.zoom === 100 ? `` : `${e.zoom}%`,
            ]
              .filter(Boolean)
              .join(` · `);
          },
          $(`标题字体`, `页面标题和大号文字用衬线（宋体）还是无衬线（黑体）`, I),
          $(`正文字体`, `填本机已经装好的字体名；标题选「无衬线」时标题也用它。留空使用默认字体`, V),
          Q(`数字用等宽字体`, `播放量、时间、UID 这些小字；关掉后和正文字体一致`, L),
          $(
            `内容缩放`,
            `字太小时放大首页、空间、消息、历史、动态的内容区；播放页和搜索页用浏览器缩放（Ctrl +）`,
            oe,
          ),
        ),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `顶栏`),
        Q(`消息提醒`, `显示未读消息数，不影响动态角标`, xe),
        Q("记录搜索历史", "关闭后，首页、顶栏和命令面板不再保存新搜索，已有记录保留。", searchHistorySwitch),
        Q(`Ctrl+K 打开命令面板`, `关闭后仍可按 / 打开`, se),
        lt(
          `顶栏入口`,
          () => {
            let e = t().headHide.length;
            return e ? `已隐藏 ${e} 个` : `全部显示`;
          },
          q(`p`, { class: `sd-note` }, `开关控制显示，箭头调整顺序。设置入口始终保留。`),
          H,
          q(`div`, { class: `hl-foot` }, ae),
        ),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `播放页`),
        Q("屏蔽弹幕列表", "隐藏右侧列表，保留视频画面中的弹幕和发送栏。", dmList),
        Q("屏蔽推荐视频", "隐藏播放页右侧的推荐列表，保留合集和分集。", hideRecs),
        Q("评论区信息增强", "显示 B 站已公开的评论者性别和 IP 属地。", commentInfoSwitch(Z, i)),
        lt(
          `播放布局`,
          () => (t().autoWeb ? "网页全屏" : t().wide ? "宽屏" : "默认"),
          Q(`宽屏模式`, `打开视频时进入宽屏，网页全屏优先`, ge),
          Q(`自动网页全屏`, `有播放器的页面打开后自动铺满浏览器窗口，按 Esc 退出`, _e),
          Q(`网页全屏时可滚动`, `网页全屏下往下滚就能看评论，播放器跟着滚走`, ve),
        ),
        Q(`倍速快捷键`, `X 减速、C 加速（每次 0.1×），Z 在当前倍速和 1× 之间切换`, ye),
        Q(`楼中楼对话树`, `展开的楼中楼按「谁回复谁」缩进排列，用细线连起来，最多缩进三层`, be),
        lt(
          `视频 CDN 节点`,
          () => ce.find(([e]) => e === t().cdn)?.[1] ?? `B 站默认`,
          q(
            `p`,
            { class: `sd-note` },
            `卡顿或加载慢时换一个节点试试；测的是连接延迟，数字越小越好。新打开的视频生效`,
          ),
          ue,
          q(`div`, { class: `hl-foot` }, pe),
        ),
      ),
      q(
        `section`,
        { class: `group` },
        q("h3", {}, "视频总结"),
        Q("启用视频总结", "在播放器右侧显示章节、要点和问答。", summaryToggle),
        $("配置助手", "字幕或音频会发送给你配置的服务。", summaryOptions),
      ),
      q(
        "section",
        { class: "group" },
        q(`h3`, {}, `首页与关注`),
        $(`首页每行视频`, `自动按窗口宽度排 6–8 个；也可以固定 4 个或 5 个，卡片更大`, F),
        lt(
          `首页显示`,
          () =>
            [
              ["search", "搜索框"],
              ["refresh", "换一批"],
            ]
              .filter(([key]) => !t().homeHide.includes(key))
              .map(([, name]) => name)
              .join(" · ") || "全部隐藏",
          Q(`搜索框`, `隐藏后可用顶栏搜索`, h),
          Q(`换一批按钮`, null, _),
        ),
        lt(
          `视频卡片`,
          () => `显示 ${y(t().homeHide).length} 项`,
          $(`卡片信息`, `首页视频卡片下面显示哪些，点一下开关`, b),
        ),
        $(`版块顺序`, `上移 / 下移调整首页版块；修改后立即生效`, C),
        Q(`关注页热搜栏`, `开启后在关注页右侧显示热搜，窄窗口下自动隐藏。`, hotSw),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `背景`),
        $(`模式`, `选择随机、固定、图片或关闭背景`, De),
        $(`样式`, null, Oe),
        lt(
          `随机范围`,
          () => {
            let e = t().bg.pool ?? [];
            return e.length
              ? `${e.filter((x) => x !== `mine`).length} 款${e.includes(`mine`) ? ` + 图片` : ``}`
              : `全部样式`;
          },
          q(`p`, { class: `sd-note` }, `只从选中的样式中随机。勾选「我的图片」可加入图库中启用的图片。`),
          W,
        ),
        $(`强度`, null, He),
        lt(
          `我的图片`,
          bgLibHint,
          q(
            `p`,
            { class: `sd-note` },
            `上传、拖拽，或从文件夹一次性导入；压缩后只存在本机。想让它进随机，去上面「随机范围」点亮「我的图片」`,
          ),
          bgLibHost,
        ),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `内容过滤`),
        $(`屏蔽关键词`, `标题包含即隐藏（首页、搜索、播放页推荐、动态等全站生效）`, Se),
        $(`屏蔽 UP 主`, `卡片右上角也能一键屏蔽`, Ce),
        lt(`播放量与时长`, () => ``, $(`最低播放量`, null, we), $(`最短时长`, null, Te)),
        Q(`隐藏广告`, `隐藏播放页、搜索页、热门排行和番剧页的推广内容`, Ee),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `推荐设置`),
        Q(`App 推荐流`, `首页「推荐」改用手机 App 的推荐；关掉就是网页版原来的推荐`, Ye),
        lt(
          `App 授权`,
          () => (it ? `已授权` : `未授权`),
          q(
            `p`,
            { class: `sd-note` },
            `用 B 站 App 扫一次码，推荐就和你手机上一样。授权凭证只存在本机，随时可以取消`,
          ),
          q(`div`, { class: `af-row` }, Ze, q(`div`, { class: `data-acts` }, tt, rt)),
          Qe,
          et,
        ),
        Q(
          `按观看历史重排`,
          `本机优先推荐常看完的 UP 和关注的新稿，过滤已看内容。可与 App 推荐流同时使用。`,
          Xe,
        ),
      ),
      q(
        `section`,
        { class: `group` },
        q(`h3`, {}, `备份与迁移`),
        q(
          `div`,
          { class: `row` },
          q(
            `div`,
            { class: `row-label` },
            q(`span`, {}, `导入或导出设置`),
            q(`small`, {}, `设置导出成 JSON 文件；不含自定义背景图片`),
          ),
          q(`div`, { class: `data-acts` }, qe, Je),
          Ke,
        ),
      ),
    ),
    Ae(a),
    import(chrome.runtime.getURL(`pages/bg-library.js`))
      .then((m) => {
        bgLib = m.mount(bgLibHost, {
          get: () => t(),
          patch: (e) => r(e),
          toast: (e) => i(e),
          onCount: (e, t) => {
            ((bgLibCount = e),
              (bgMineChip.disabled = !t),
              ((s) => {
                s && (s.textContent = bgLibHint());
              })(bgLibHost.closest?.(`.sd`)?.querySelector?.(`.sd-sum`)));
          },
        });
      })
      .catch(() => {
        bgLibHost.textContent = `图库加载失败，请刷新页面重试`;
      }),
    {
      sheet: e,
      sync(e, reopen = false) {
        if (reopen) bgLib?.refresh?.();
        ((G = null),
          ct.forEach((e) => e()),
          ze(),
          o.set(e.theme),
          c.setAttribute(`aria-checked`, String(e.hoverPreview)),
          u.setAttribute(`aria-checked`, String(e.reduceMotion)),
          Ye.setAttribute(`aria-checked`, String(e.appFeed)),
          Xe.setAttribute(`aria-checked`, String(e.rerank)),
          hideRecs.setAttribute("aria-checked", String(e.hideWatchRecommendations === true)),
          dmList.setAttribute("aria-checked", String(e.hideDanmakuList !== false)),
          summaryToggle.setAttribute("aria-checked", String(e.summaryEnabled !== false)),
          s.setAttribute(`aria-checked`, String(e.watch)),
          h.setAttribute(`aria-checked`, String(!e.homeHide.includes(`search`))),
          _.setAttribute(`aria-checked`, String(!e.homeHide.includes(`refresh`))),
          b.set(y(e.homeHide)),
          (E = Me(e.homeOrder)),
          D(),
          ge.setAttribute(`aria-checked`, String(e.wide)),
          _e.setAttribute(`aria-checked`, String(e.autoWeb)),
          ve.setAttribute(`aria-checked`, String(e.webScroll)),
          ye.setAttribute(`aria-checked`, String(e.speedKeys)),
          be.setAttribute(`aria-checked`, String(e.replyTree)),
          xe.setAttribute(`aria-checked`, String(e.msgRemind)),
          Ee.setAttribute(`aria-checked`, String(e.hideAds)),
          hotSw.setAttribute(`aria-checked`, String(e.showFeedHot === !0)),
          F.set(String(e.cols)),
          I.set(e.titleFont),
          L.setAttribute(`aria-checked`, String(e.monoNum)),
          oe.set(String(e.zoom)),
          se.setAttribute(`aria-checked`, String(e.cmdK)),
          searchHistorySwitch.setAttribute("aria-checked", String(e.recordSearchHistory !== false)),
          de(),
          ie(),
          R.matches(`:focus`) || (R.value = e.bodyFont),
          Se.set(e.filters.keywords),
          Ce.set(e.filters.ups),
          De.set(e.bg.mode),
          Ae(e));
      },
    }
  );
}
var zi = `data:image/webp;base64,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`,
  Bi = `data:image/webp;base64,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`,
  Vi = `http://www.w3.org/2000/svg`,
  Hi = 0;
function Ui() {
  let e = (e) => {
      let t = Math.max(1e-4, Math.min(1, e)),
        n = (1 - t) ** 3 / Math.max(1e-6, 1 - (1 - t) ** 4) ** 0.75,
        r = Math.atan(n),
        i = Math.asin(Math.sin(r) / 1.5);
      return Math.sin(r - i);
    },
    t = e(1e-4);
  return (n) => e(n) / t;
}
var Wi = Ui();
function Gi(e, t, n, r) {
  let i = document.createElement(`canvas`);
  ((i.width = e), (i.height = t));
  let a = i.getContext(`2d`),
    o = a.createImageData(e, t),
    s = e / 2,
    c = t / 2,
    l = Math.min(n, e / 2, t / 2),
    u = e / 2 - l,
    d = t / 2 - l;
  for (let n = 0; n < t; n++)
    for (let t = 0; t < e; t++) {
      let i = t + 0.5 - s,
        a = n + 0.5 - c,
        f = Math.abs(i) - u,
        p = Math.abs(a) - d,
        m = 0,
        h = 0,
        g;
      if (f > 0 && p > 0) {
        let e = Math.hypot(f, p) || 1;
        ((m = (f / e) * Math.sign(i)), (h = (p / e) * Math.sign(a)), (g = e - l));
      } else f > p ? ((m = Math.sign(i)), (g = f - l)) : ((h = Math.sign(a)), (g = p - l));
      let _ = -g,
        v = _ <= 0 ? 0 : Wi(_ / r),
        y = (n * e + t) * 4;
      ((o.data[y] = Math.round(128 - m * v * 127)),
        (o.data[y + 1] = Math.round(128 - h * v * 127)),
        (o.data[y + 2] = 128),
        (o.data[y + 3] = 255));
    }
  return (a.putImageData(o, 0, 0), i);
}
var Ki = /* @__PURE__ */ new Map();
function qi(e, t, n, r) {
  let i = `${e}x${t}r${n}b${r}`,
    a = Ki.get(i);
  return (
    a ||
      ((a = new Promise((i) => Gi(e, t, n, r).toBlob((e) => i(e ? URL.createObjectURL(e) : null)))),
      Ki.set(i, a)),
    a
  );
}
function Ji(e, t, n = {}) {
  let r = `lg-${++Hi}`,
    i = document.createElementNS(Vi, `filter`);
  i.id = r;
  for (let [e, t] of Object.entries({
    x: `0`,
    y: `0`,
    width: `1`,
    height: `1`,
    filterUnits: `objectBoundingBox`,
    "color-interpolation-filters": `sRGB`,
  }))
    i.setAttribute(e, t);
  let a = document.createElementNS(Vi, `feImage`);
  for (let [e, t] of Object.entries({ result: `map`, x: `0`, y: `0`, preserveAspectRatio: `none` }))
    a.setAttribute(e, t);
  let o = document.createElementNS(Vi, `feDisplacementMap`);
  for (let [e, t] of Object.entries({
    in: `SourceGraphic`,
    in2: `map`,
    xChannelSelector: `R`,
    yChannelSelector: `G`,
  }))
    o.setAttribute(e, t);
  (i.append(a, o), t.append(i));
  let s = ``,
    c = ``,
    l = 0,
    u = !1,
    d = 0,
    f = 0,
    p = () => {
      let t = d,
        i = f;
      if (t < 4 || i < 4) return;
      let o = `${t}x${i}`;
      o !== c &&
        ((c = o),
        (u = !0),
        qi(
          t,
          i,
          parseFloat(getComputedStyle(e).borderTopLeftRadius) || i / 2,
          Math.min(i / 2, t / 2, 22),
        ).then((t) => {
          o === c &&
            ((u = !1),
            t &&
              ((s = t),
              a.setAttribute(`href`, s),
              (e.style.backdropFilter = `blur(${n.blur ?? 6}px) url(#${r}) saturate(${n.sat ?? `150%`})`)));
        }));
    },
    m = (e) => {
      let t = e?.borderBoxSize?.[0];
      t && ((d = Math.round(t.inlineSize)), (f = Math.round(t.blockSize)));
      let r = d,
        i = f;
      r < 4 ||
        i < 4 ||
        (a.setAttribute(`width`, String(r)),
        a.setAttribute(`height`, String(i)),
        o.setAttribute(`scale`, String(Math.round(i * (n.strength ?? 0.55)))),
        clearTimeout(l),
        !s && !u ? p() : `${r}x${i}` !== c && (l = window.setTimeout(p, 80)));
    };
  new ResizeObserver(([e]) => m(e)).observe(e);
}
function Yi() {
  let e = document.createElementNS(Vi, `svg`);
  (e.setAttribute(`aria-hidden`, `true`),
    e.setAttribute(`width`, `0`),
    e.setAttribute(`height`, `0`),
    (e.style.cssText = `position:absolute;width:0;height:0;overflow:hidden;pointer-events:none`));
  for (let [t, n, r] of [
    [`lg-bar`, zi, `0.008 0.05`],
    [`lg-thumb`, Bi, `0.006 0.02`],
  ]) {
    let i = document.createElementNS(Vi, `filter`);
    ((i.id = t),
      i.setAttribute(`primitiveUnits`, `objectBoundingBox`),
      i.setAttribute(`color-interpolation-filters`, `sRGB`),
      wt(
        i,
        `<feImage result="map" width="100%" height="100%" x="0" y="0" preserveAspectRatio="none" href="${n}"/><feGaussianBlur in="SourceGraphic" stdDeviation="${r}" result="blur"/><feDisplacementMap in="blur" in2="map" scale="0.5" xChannelSelector="R" yChannelSelector="G"/>`,
      ),
      e.append(i));
  }
  return e;
}
function Xi(e) {
  return e.querySelector(`svg[aria-hidden="true"]`) ?? e.appendChild(Yi());
}
var Zi = 400;
function Qi(e, t) {
  let n = q(`span`, { class: `dw-count` }),
    r = q(`p`, { class: `dw-sub` }, `加进来的视频都在这里`),
    i = q(`div`, { class: `dw-body` }),
    a = q(
      `button`,
      { type: `button`, class: `dw-close`, "aria-label": `关闭`, title: `关闭 (Esc)` },
      J(Y.close),
    ),
    o = q(
      `div`,
      { class: `dw-head` },
      q(`div`, { class: `dw-grip`, "aria-hidden": `true` }),
      q(`div`, { class: `dw-ht` }, q(`h2`, {}, `稍后再看`, n), r),
      a,
    ),
    s = q(
      `div`,
      { class: `dw-foot` },
      q(
        `a`,
        {
          class: `ghost`,
          href: `https://www.bilibili.com/watchlater/#/list`,
          target: `_blank`,
          rel: `noopener`,
        },
        J(Y.arrow),
        q(`span`, {}, `在 B 站打开完整列表`),
      ),
    ),
    c = q(
      `aside`,
      {
        class: `dw-panel`,
        role: `dialog`,
        "aria-modal": `true`,
        "aria-label": `稍后再看`,
        tabindex: `-1`,
        style: `width:${Zi}px`,
      },
      o,
      i,
      s,
    ),
    l = q(`div`, { class: `dw-scrim` }),
    u = q(`div`, { class: `dw`, hidden: `` }, l, c),
    d = 424,
    f = 0,
    p = 424,
    m = 0,
    h = !1,
    g = null,
    _ = X,
    v = () => {
      ((c.style.transform = `translateX(${d}px)`),
        (l.style.opacity = String(1 - Math.min(1, Math.abs(d) / Zi))));
    },
    y = (e) => {
      let t = e,
        n = (e) => {
          let r = Math.min(0.05, (e - t) / 1e3);
          for (t = e; r > 0; ) {
            let e = Math.min(r, 1 / 120);
            r -= e;
            let t = (-150 * (d - p) - 27 * f) / 1;
            ((f += t * e), (d += f * e));
          }
          (v(),
            Math.abs(d - p) < (h ? 0.3 : 1) && Math.abs(f) < (h ? 0.3 : 8)
              ? ((d = p), (f = 0), v(), (m = 0), h || (u.hidden = !0))
              : (m = requestAnimationFrame(n)));
        };
      m = requestAnimationFrame(n);
    },
    b = (e) => {
      ((p = e), _() ? ((d = e), (f = 0), v(), h || (u.hidden = !0)) : m || y(performance.now()));
    },
    x = null;
  function S(a) {
    if (a === null) {
      ((n.textContent = ``),
        (r.textContent = `登录 B 站后可以看到你的稍后再看`),
        i.replaceChildren(
          q(
            `div`,
            { class: `dw-empty` },
            J(Y.later),
            q(`p`, {}, `还没登录`),
            q(
              `a`,
              {
                class: `ghost`,
                href: `https://passport.bilibili.com/login`,
                target: `_blank`,
                rel: `noopener`,
              },
              `去登录`,
            ),
          ),
        ));
      return;
    }
    let o = t ? a.filter((e) => t.allows($t(e))) : a;
    ((n.textContent = String(o.length)),
      (r.textContent = o.length ? `右键视频卡片也能加进来` : `右键视频卡片 →「稍后再看」`),
      o.length
        ? i.replaceChildren(
            ...o.map((t, r) => {
              let i = `https://www.bilibili.com/list/watchlater?bvid=${t.bvid}`,
                a = t.progress === -1 ? 100 : t.duration ? Math.min(100, (t.progress / t.duration) * 100) : 0,
                o = q(
                  `a`,
                  {
                    class: `dw-item`,
                    href: i,
                    target: `_blank`,
                    rel: `noopener`,
                    style: `--i:${Math.min(r, 12)}`,
                  },
                  q(
                    `span`,
                    { class: `dw-cover` },
                    q(`img`, {
                      src: t.cover ? `${t.cover}@320w_180h_1c.webp` : ``,
                      alt: ``,
                      loading: `lazy`,
                      referrerpolicy: `no-referrer`,
                    }),
                    t.duration ? q(`span`, { class: `dur` }, At(t.duration)) : null,
                    a ? q(`span`, { class: `dw-prog`, style: `--p:${a}%` }) : null,
                    q(
                      `button`,
                      {
                        type: `button`,
                        class: `dw-x`,
                        title: `移出稍后再看`,
                        "aria-label": `移出稍后再看`,
                        onclick: async (r) => {
                          (r.preventDefault(),
                            r.stopPropagation(),
                            o.classList.add(`out`),
                            (await bn(t.aid).catch(() => !1))
                              ? ((x = x?.filter((e) => e !== t) ?? null),
                                setTimeout(() => o.remove(), 220),
                                (n.textContent = String(Math.max(0, Number(n.textContent) - 1))))
                              : (o.classList.remove(`out`), Mn(e(), `没移掉，稍后再试`)));
                        },
                      },
                      J(Y.close),
                    ),
                  ),
                  q(
                    `span`,
                    { class: `dw-meta` },
                    q(`span`, { class: `dw-t` }, t.title),
                    q(
                      `span`,
                      { class: `dw-a` },
                      t.author,
                      t.addAt ? ` · ${jt(t.addAt)}加入` : ``,
                      a >= 100 ? ` · 已看完` : ``,
                    ),
                  ),
                );
              return o;
            }),
          )
        : i.replaceChildren(
            q(
              `div`,
              { class: `dw-empty` },
              J(Y.later),
              q(`p`, {}, a.length ? `都被屏蔽词藏起来了` : `列表是空的`),
            ),
          ));
  }
  async function C() {
    i.replaceChildren(
      ...Array.from({ length: 5 }, () =>
        q(
          `div`,
          { class: `dw-item sk` },
          q(`span`, { class: `dw-cover` }),
          q(`span`, { class: `dw-meta` }, q(`span`, { class: `line` }), q(`span`, { class: `line short` })),
        ),
      ),
    );
    try {
      ((x = await yn()), S(x));
    } catch {
      i.replaceChildren(
        q(
          `div`,
          { class: `dw-empty` },
          q(`p`, {}, `加载失败`),
          q(`button`, { type: `button`, class: `ghost`, onclick: () => C() }, `重试`),
        ),
      );
    }
  }
  t?.onChange(() => {
    x !== null && S(x);
  });
  function w() {
    h ||
      ((h = !0),
      (u.style.pointerEvents = ``),
      (g = u.getRootNode().activeElement ?? null),
      (u.hidden = !1),
      v(),
      b(0),
      c.focus({ preventScroll: !0 }),
      C());
  }
  function T() {
    h && ((h = !1), (u.style.pointerEvents = `none`), b(424), g?.focus?.({ preventScroll: !0 }));
  }
  let E = null;
  (o.addEventListener(`pointerdown`, (e) => {
    e.target.closest(`button`) ||
      ((E = { x0: e.clientX, t0: performance.now(), xs: d, last: e.clientX, lt: performance.now() }),
      o.setPointerCapture(e.pointerId),
      cancelAnimationFrame(m),
      (m = 0),
      c.classList.add(`dragging`));
  }),
    o.addEventListener(`pointermove`, (e) => {
      if (!E) return;
      let t = e.clientX - E.x0;
      ((d = Math.max(t < 0 ? t * 0.15 : 0, E.xs + t)),
        (f = ((e.clientX - E.last) / Math.max(1, performance.now() - E.lt)) * 1e3),
        (E.last = e.clientX),
        (E.lt = performance.now()),
        v());
    }));
  let D = () => {
    E && ((E = null), c.classList.remove(`dragging`), d > Zi * 0.38 || f > 600 ? T() : b(0));
  };
  return (
    o.addEventListener(`pointerup`, D),
    o.addEventListener(`pointercancel`, D),
    u.addEventListener(
      `wheel`,
      (e) => {
        e.target.closest(`.dw-body`) || e.preventDefault();
      },
      { passive: !1 },
    ),
    a.addEventListener(`click`, T),
    l.addEventListener(`click`, T),
    u.addEventListener(`keydown`, (e) => {
      if (e.key === `Tab`) {
        let t = [...c.querySelectorAll(`a[href],button:not([disabled])`)];
        if (!t.length) return;
        let n = u.getRootNode().activeElement;
        e.shiftKey && (n === t[0] || n === c)
          ? (e.preventDefault(), t[t.length - 1].focus())
          : !e.shiftKey && n === t[t.length - 1] && (e.preventDefault(), t[0].focus());
      }
    }),
    addEventListener(
      `keydown`,
      (e) => {
        e.key === `Escape` && h && (u.getRootNode().querySelector(`.cp[data-open="true"]`) || T());
      },
      !0,
    ),
    { el: u, open: w, close: T, refresh: C }
  );
}
var $i = `:host{all:initial}:host,.app{--ease-out:cubic-bezier(.23, 1, .32, 1);--ease-in-out:cubic-bezier(.77, 0, .175, 1);--ease-spring:cubic-bezier(.34, 1.36, .5, 1)}@media (resolution>=2x){.app{--hair:.5px}}.app{--shadow-rgb:24 22 20;--hair:1px;--ring:0 0 0 var(--hair) #0000000f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .05), 0 2px 2px rgb(var(--shadow-rgb) / .04), 0 5px 3px rgb(var(--shadow-rgb) / .03), 0 8px 3px rgb(var(--shadow-rgb) / .01);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .06), 0 7px 7px rgb(var(--shadow-rgb) / .05), 0 16px 9px rgb(var(--shadow-rgb) / .03), 0 29px 11px rgb(var(--shadow-rgb) / .01);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .08), 0 14px 14px rgb(var(--shadow-rgb) / .07), 0 32px 19px rgb(var(--shadow-rgb) / .04), 0 57px 22px rgb(var(--shadow-rgb) / .01);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .12), 0 27px 25px rgb(var(--shadow-rgb) / .1), 0 60px 34px rgb(var(--shadow-rgb) / .06), 0 106px 41px rgb(var(--shadow-rgb) / .02);--canvas:#f5f4f1;--surface:#fff;--ink:#17181a;--muted:#5f6167;--faint:#66686d;--accent-text:#006e9a;--g:max(32px, calc((100vw - 1440px) / 2));--line:#17181a17;--chip:#17181a0d;--accent:#00aeec;--serif:var(--biliglade-title,"Instrument Serif", "BiliGlade Serif SC", "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif);--sans:var(--biliglade-sans,"Geist", "BiliGlade Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif);--display:var(--biliglade-title,"Instrument Serif", "BiliGlade Serif SC", Georgia, serif);--mono:var(--biliglade-mono,"Geist Mono", "BiliGlade Sans SC", ui-monospace, SFMono-Regular, Menlo, monospace);z-index:2147483000;background:var(--canvas);color:var(--ink);font:14px/1.5 var(--sans);-webkit-font-smoothing:antialiased;--lightningcss-light:initial;--lightningcss-dark: ;color-scheme:light;scrollbar-gutter:stable;scrollbar-width:thin;scrollbar-color:color-mix(in srgb, var(--ink) 22%, transparent) transparent;position:fixed;inset:0;overflow:hidden auto}.app[data-theme=dark]{--shadow-rgb:0 0 0;--ring:0 0 0 var(--hair) #ffffff1f;--sh-xs:0 1px 1px rgb(var(--shadow-rgb) / .13), 0 2px 2px rgb(var(--shadow-rgb) / .11), 0 5px 3px rgb(var(--shadow-rgb) / .07), 0 8px 3px rgb(var(--shadow-rgb) / .02);--sh-sm:0 2px 4px rgb(var(--shadow-rgb) / .15), 0 7px 7px rgb(var(--shadow-rgb) / .13), 0 16px 9px rgb(var(--shadow-rgb) / .08), 0 29px 11px rgb(var(--shadow-rgb) / .02);--sh-md:0 4px 8px rgb(var(--shadow-rgb) / .2), 0 14px 14px rgb(var(--shadow-rgb) / .18), 0 32px 19px rgb(var(--shadow-rgb) / .1), 0 57px 22px rgb(var(--shadow-rgb) / .03);--sh-lg:0 7px 14px rgb(var(--shadow-rgb) / .31), 0 27px 25px rgb(var(--shadow-rgb) / .27), 0 60px 34px rgb(var(--shadow-rgb) / .16), 0 106px 41px rgb(var(--shadow-rgb) / .05), 0 166px 45px rgb(var(--shadow-rgb) / .01);--canvas:#111112;--surface:#1a1a1c;--ink:#ededee;--muted:#b0b1b6;--faint:#8a8b90;--accent-text:#00aeec;--line:#ffffff14;--chip:#ffffff0f;--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark}*{box-sizing:border-box}a{color:inherit;text-decoration:none}button{font:inherit;color:inherit;cursor:pointer;background:0 0;border:0;padding:0}:focus-visible{outline:2px solid var(--accent);outline-offset:3px;border-radius:6px}:host([data-kbd]) :is(.search,.hi-search,.hs-row):focus-within{outline:2px solid var(--accent);outline-offset:2px}:host([data-kbd]) .hs-row:focus-within{outline-offset:-4px;border-radius:28px}.top,.main{z-index:1;position:relative}.top{z-index:5;height:72px;padding:0 var(--g);background:color-mix(in srgb, var(--canvas) 82%, transparent);backdrop-filter:blur(16px)saturate(1.3);border-bottom:1px solid var(--line);grid-template-columns:minmax(max-content,1fr) minmax(220px,520px) minmax(max-content,1fr);align-items:center;gap:24px;display:grid;position:sticky;top:0}.brand,.user,.tab,.ghost{white-space:nowrap}.brand{border-radius:8px;flex:none;place-self:center start;align-items:baseline;gap:10px;display:flex}.brand .tv{color:#00aeec;width:32px;height:28px;transition:transform .3s var(--ease-spring);display:block}.app[data-theme=dark] .brand .tv{color:var(--ink)}.brand .tv svg{width:100%;height:100%;display:block}.brand:hover .tv{transform:rotate(-6deg)scale(1.05)}.brand .mark{background:var(--ink);width:38px;height:38px;color:var(--canvas);transition:transform .3s var(--ease-spring);border-radius:12px;align-self:center;place-items:center;display:grid}.brand:hover .mark{transform:rotate(-6deg)scale(1.05)}.brand .mark svg{width:20px;height:20px}.brand b{font:600 24px/1 var(--serif);letter-spacing:.04em}.brand small{font:10px/1 var(--mono);letter-spacing:.24em;color:var(--faint)}.search{background:var(--chip);height:42px;color:var(--muted);transition:border-color .2s var(--ease-out), background .2s var(--ease-out), box-shadow .2s var(--ease-out);border:1px solid #0000;border-radius:999px;align-items:center;gap:10px;padding:0 12px 0 16px;display:flex}.search:focus-within{background:var(--surface);border-color:var(--line)}.search svg{flex:none;width:18px;height:18px}.search input{min-width:0;height:100%;color:var(--ink);font:inherit;background:0 0;border:0;outline:0;flex:1;font-size:14px}.search input::-webkit-search-cancel-button{display:none}.search{position:relative}.sh-drop{z-index:40;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--sh-md);width:max(100%,260px);padding:6px;opacity:0;transform:translateY(-4px);transition:opacity .18s var(--ease-out), transform .18s var(--ease-out);position:absolute;top:calc(100% + 8px);left:0}.sh-drop[data-open]{opacity:1;transform:none}.sh-drop[hidden]{display:none}.sh-rows{scrollbar-width:thin;flex-direction:column;gap:1px;max-height:min(400px, 60vh);display:flex;overflow-y:auto}.sh-row{border-radius:10px;align-items:center;gap:10px;color:var(--ink);cursor:pointer;padding:9px 10px;font-size:14px;display:flex}.sh-cap{color:var(--faint);letter-spacing:.08em;padding:6px 10px 4px;font:500 11px/1 var(--mono)}.sh-row[aria-selected=true]{background:var(--chip)}.sh-row.go{color:var(--accent-text)}.sh-ic{color:var(--faint);flex:none;display:flex}.sh-ic svg{width:16px;height:16px}.sh-t{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.sh-x{width:22px;height:22px;color:var(--faint);border-radius:50%;flex:none;place-items:center;display:grid}.sh-x:hover{color:var(--ink);background:var(--canvas)}.sh-x svg{width:13px;height:13px}.search kbd{font:11px/1 var(--mono);border:1px solid var(--line);color:var(--faint);border-radius:6px;padding:4px 8px}.acts{justify-self:end;align-items:center;gap:10px;display:flex}.et{--et-ease:cubic-bezier(.22, 1, .36, 1);border:1px solid var(--line);background:var(--surface);border-radius:16px;align-items:center;gap:8px;padding:4px;display:flex;box-shadow:0 1px 2px #0000000d}.et-sep{background:var(--line);width:1.2px;height:24px;margin:0 4px}.et-btn{height:36px;color:var(--muted);white-space:nowrap;transition:gap .6s var(--et-ease) .15s, padding .6s var(--et-ease) .15s, color .3s var(--ease-out), background-color .3s var(--ease-out);border-radius:12px;flex:none;align-items:center;gap:0;padding:0 8px;font-size:13px;font-weight:500;display:inline-flex}.et-btn>svg{flex:none}.et-btn>span{opacity:0;max-width:0;transition:max-width .6s var(--et-ease) .15s, opacity .6s var(--et-ease) .15s;display:block;overflow:hidden}.et-btn:hover{background:var(--chip);color:var(--ink)}.et-btn[data-selected]{background:var(--chip);color:var(--accent-text);gap:8px;padding:0 16px}.et-btn[data-selected]>span{opacity:1;max-width:4em}.user{background:var(--accent);color:#fff;border-radius:999px;place-items:center;min-width:36px;height:36px;margin-left:10px;padding:0 16px;font-size:13px;font-weight:600;display:grid}.user.in{background:0 0;padding:0}.user img{width:36px;height:36px;box-shadow:var(--ring);border-radius:50%;display:block}.main{padding:0 var(--g) 48px}.bar{z-index:4;margin:0 calc(-1 * var(--g));padding:24px var(--g) 16px;background:linear-gradient(var(--canvas) 78%, transparent);position:sticky;top:72px}.app:not([data-bg=off]) .bar{background:0 0}.app:not([data-bg=off]) .top{background:color-mix(in srgb, var(--canvas) 55%, transparent);border-bottom-color:#0000}.eyebrow{font:500 11px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--faint);align-items:baseline;gap:20px;margin-bottom:16px;display:flex}.eyebrow .caps,.eyebrow .no{letter-spacing:.16em}.eyebrow .en{font:italic 400 18px/1 var(--display);letter-spacing:.01em;text-transform:none;color:var(--accent)}.bar-row{justify-content:space-between;align-items:center;display:flex}.tabs{gap:28px;display:flex}.tab{font:500 24px/1.2 var(--serif);color:var(--faint);transition:color .2s var(--ease-out);padding-bottom:8px;position:relative}.tab[aria-selected=true]{color:var(--ink)}.tab[aria-selected=true]:after{content:"";background:var(--accent);border-radius:2px;height:2px;position:absolute;bottom:0;left:0;right:0}.tab:hover{color:var(--ink)}.ghost{border:1px solid var(--line);height:34px;color:var(--muted);transition:color .2s var(--ease-out), background .2s var(--ease-out);border-radius:999px;align-items:center;gap:6px;padding:0 16px;font-size:13px;display:inline-flex}.ghost:hover{color:var(--ink);background:var(--chip)}.ghost svg{width:16px;height:16px}.ghost.small{height:30px;font-size:12px}.grid{grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:28px 24px;padding-top:8px;display:grid}.card{min-width:0;animation:.5s cubic-bezier(.2,.8,.2,1) both rise;animation-delay:calc(var(--i,0) * 28ms)}.cover{aspect-ratio:16/9;background:var(--chip);border-radius:12px;display:block;position:relative;overflow:hidden}.cover img{object-fit:cover;width:100%;height:100%;transition:transform .5s var(--ease-out);display:block}.card:hover .cover img{transform:scale(1.04)}.dur{font:11px/1.5 var(--mono);color:#fff;background:#0000009e;border-radius:6px;padding:2px 8px;position:absolute;bottom:8px;right:8px}.body{padding:10px 2px 0}.title{-webkit-line-clamp:2;min-height:3em;transition:color .2s var(--ease-out);-webkit-box-orient:vertical;font-size:14px;font-weight:500;line-height:1.5;display:-webkit-box;overflow:hidden}.title:hover{color:var(--accent)}.meta{font:12px/1.4 var(--sans);font-variant-numeric:tabular-nums;letter-spacing:.01em;color:var(--muted);white-space:nowrap;align-items:center;gap:6px;margin-top:6px;display:flex;overflow:hidden}.author{text-overflow:ellipsis;max-width:50%;overflow:hidden}.author:hover{color:var(--ink)}.dot{color:var(--faint)}.reason{color:#f38b2b;background:#f38b2b1f;border-radius:6px;margin-top:6px;padding:1px 8px;font-size:11px;display:inline-block}.card.sk .cover{animation:1.4s ease-in-out infinite pulse}.card.sk .line{background:var(--chip);border-radius:6px;height:12px;margin-top:12px;animation:1.4s ease-in-out infinite pulse}.card.sk .line.short{width:55%;margin-top:8px}.status{min-height:48px;color:var(--muted);justify-content:center;align-items:center;gap:12px;font-size:13px;display:flex}.sentinel{height:1px}.foot{border-top:1px solid var(--line);font:11px/1 var(--mono);letter-spacing:.12em;color:var(--faint);justify-content:space-between;align-items:center;margin-top:24px;padding-top:20px;display:flex}.bg{z-index:0;pointer-events:none;opacity:var(--bg-o,.6);transition:opacity .6s var(--ease-out);position:fixed;inset:0}.bg canvas,.bg-img{width:100%;height:100%;position:absolute;inset:0}.bg-img{background:50%/cover no-repeat;display:none}.bg[data-mode=image] .bg-img{display:block}.bg[data-mode=image] canvas,.bg[data-mode=off]{display:none}.bg[data-composite]{opacity:1;transition:none}.bg[data-composite] .bg-scrim{display:none}.bg-scrim{background:linear-gradient(180deg, transparent, color-mix(in srgb, var(--canvas) 55%, transparent) 55%, color-mix(in srgb, var(--canvas) 88%, transparent));position:absolute;inset:0}.app:not([data-bg=off]) .card .body{text-shadow:0 0 18px var(--canvas)}.card.still{animation:none}.card-block{color:#fff;opacity:0;height:26px;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out), background .2s var(--ease-out);z-index:3;background:#0000008c;border-radius:999px;align-items:center;gap:4px;padding:0 8px;font-size:11px;display:flex;position:absolute;top:8px;right:8px;transform:translateY(-4px)}.card-block svg{width:13px;height:13px}.card:hover .card-block,.card-block:focus-visible{opacity:1;backdrop-filter:blur(10px);transform:none}.card-block:hover{background:#dc323cd9}.pv{object-fit:cover;opacity:0;width:100%;height:100%;transition:opacity .3s var(--ease-out);z-index:1;background:#000;position:absolute;inset:0}.cover.playing .pv,.dy-vcover.playing .pv{opacity:1}.pv-bar{background:var(--accent);transform-origin:0;z-index:2;height:2px;position:absolute;bottom:0;left:0;right:0;transform:scaleX(0)}.cover.playing .dur{opacity:0}.sheet-layer{z-index:20;pointer-events:none;position:fixed;inset:0}.sheet-layer[data-open=true]{pointer-events:auto}.scrim{opacity:0;transition:opacity .3s var(--ease-out);background:#0006;position:absolute;inset:0}.sheet-layer[data-open=true] .scrim{opacity:1}.sheet{width:min(var(--w), calc(100vw - 20px));background:color-mix(in srgb, var(--surface) 90%, transparent);backdrop-filter:blur(28px)saturate(1.6);box-shadow:var(--ring), var(--sh-lg), inset 0 1px 0 #ffffff1f;transition:transform .4s var(--ease-out);border:0;border-radius:22px;flex-direction:column;display:flex;position:absolute;top:10px;bottom:10px;right:10px;overflow:hidden;transform:translate(calc(100% + 24px))}.sheet-layer[data-open=true] .sheet{transform:none}.sheet-head{border-bottom:1px solid var(--line);justify-content:space-between;align-items:flex-start;padding:24px 24px 16px;display:flex}.sheet-head .eyebrow{margin:0 0 8px}.sheet-head h2{font:600 24px/1.1 var(--serif);letter-spacing:.03em;margin:0}.sheet-x{width:34px;height:34px;color:var(--muted);transition:background .2s var(--ease-out), color .2s var(--ease-out);border-radius:50%;place-items:center;display:grid}.sheet-x:hover{background:var(--chip);color:var(--ink)}.sheet-x svg{width:18px;height:18px}.sheet:focus{outline:none}.sheet-body{scrollbar-width:thin;scrollbar-color:var(--line) transparent;overscroll-behavior:contain;flex:1;padding:8px 24px 28px;overflow-y:auto}.group{border-bottom:1px solid var(--line);padding:20px 0 6px}.group:last-child{border-bottom:0}.group h3{font:500 12px/1 var(--sans);letter-spacing:.04em;color:var(--faint);margin:0 0 6px}.row{justify-content:space-between;align-items:center;gap:16px;padding:12px 0;display:flex}.block{gap:10px;padding:12px 0;display:grid}.row-label{gap:2px;display:grid}.row-label span{font-size:14px}.row-label small{color:var(--muted);font-size:12px}.seg{background:var(--chip);border-radius:12px;width:fit-content;max-width:100%;padding:4px;display:inline-flex;position:relative}.seg-thumb{background:var(--surface);box-shadow:var(--ring), var(--sh-xs);transition:transform .35s var(--ease-spring), width .35s var(--ease-spring);border-radius:9px;position:absolute;top:3px;bottom:3px;left:3px}.seg-opt{z-index:1;color:var(--muted);transition:color .2s var(--ease-out);white-space:nowrap;border-radius:9px;padding:6px 16px;font-size:13px;position:relative}.seg-opt[aria-checked=true]{color:var(--ink)}.switch{background:var(--chip);border:1px solid var(--line);width:42px;height:26px;transition:background .3s var(--ease-out);border-radius:99px;flex:none;position:relative}.switch:after{content:"";width:20px;height:20px;box-shadow:0 0 0 var(--hair) #00000014, var(--sh-xs);transition:transform .3s var(--ease-spring);background:#fff;border-radius:50%;position:absolute;top:2px;left:2px}.switch[aria-checked=true]{background:var(--accent);border-color:#0000}.switch[aria-checked=true]:after{transform:translate(16px)}.chips{background:var(--chip);cursor:text;min-height:42px;transition:border-color .2s var(--ease-out), background .2s var(--ease-out);border:1px solid #0000;border-radius:12px;flex-wrap:wrap;gap:6px;padding:6px;display:flex}.chips:focus-within{border-color:var(--line);background:var(--surface)}.chips input{min-width:140px;color:var(--ink);font:inherit;background:0 0;border:0;outline:0;flex:1;padding:4px 6px;font-size:13px}.chips input::placeholder{color:var(--faint)}.chip{background:var(--surface);border:1px solid var(--line);border-radius:8px;align-items:center;gap:4px;height:28px;padding:0 4px 0 10px;font-size:12px;display:inline-flex}.chip.pop{animation:.35s cubic-bezier(.3,1.5,.5,1) pop}.chip button{width:20px;height:20px;color:var(--faint);border-radius:6px;place-items:center;display:grid}.chip button:hover{background:var(--chip);color:var(--ink)}.chip svg{width:12px;height:12px}.slider{align-items:center;gap:16px;display:flex}.slider output{text-align:right;min-width:64px;font:12px/1 var(--mono);color:var(--muted)}.slider input{appearance:none;cursor:pointer;background:0 0;flex:1;height:22px}.slider input::-webkit-slider-runnable-track{background:linear-gradient(90deg, var(--accent) var(--p), var(--line) var(--p));border-radius:2px;height:2px}.slider input::-webkit-slider-thumb{-webkit-appearance:none;background:var(--surface);border:1.5px solid var(--accent);width:16px;height:16px;box-shadow:0 0 0 var(--hair) #00000014, var(--sh-xs);transition:transform .2s var(--ease-out);border-radius:50%;margin-top:-8px}.slider input:active::-webkit-slider-thumb{transform:scale(1.2)}.swatches{grid-template-columns:repeat(5,1fr);gap:10px 8px;display:grid}.sw-chip[style*=background-image]{filter:none!important;background-position:50%!important;background-size:cover!important}.sw-item{color:var(--muted);justify-items:center;gap:6px;font-size:12px;display:grid;transition:opacity .2s var(--ease-out)}.sw-item[data-off]{opacity:.35}.sw-item[data-off]:hover{opacity:.7}.sw-chip{aspect-ratio:4/3;width:100%;box-shadow:inset 0 0 0 1px var(--line);transition:box-shadow .2s var(--ease-out), transform .2s var(--ease-out);border-radius:12px}.sw-item:hover .sw-chip{transform:translateY(-2px)}.sw-item[aria-checked=true]{color:var(--ink)}.sw-item[aria-checked=true] .sw-chip{box-shadow:0 0 0 2px var(--canvas), 0 0 0 4px var(--accent)}.fav-body{padding-top:20px}.shelf{grid-template-columns:repeat(auto-fill,236px);justify-content:space-between;align-items:end;gap:40px 16px;margin:0 -4px;padding:32px 10px 28px;display:grid}.crumb{align-items:baseline;gap:10px;padding:6px 0 16px;display:flex}.crumb span{font:600 18px/1.2 var(--serif)}.crumb small{font:11px/1 var(--mono);color:var(--faint)}.fav-grid{grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:24px 16px}.card.compact .title{font-size:14px}.empty{color:var(--muted);justify-items:start;gap:12px;padding:20px 0;display:grid}.empty p{margin:0}.toast{z-index:30;background:color-mix(in srgb, var(--ink) 88%, transparent);color:var(--canvas);backdrop-filter:blur(12px);box-shadow:var(--sh-md);border-radius:999px;align-items:center;gap:16px;padding:10px 12px 10px 20px;font-size:13px;animation:.35s cubic-bezier(.3,1.3,.5,1) toast-in;display:flex;position:fixed;bottom:28px;left:50%;transform:translate(-50%)}.toast button{background:color-mix(in srgb, var(--canvas) 18%, transparent);color:var(--canvas);border-radius:999px;padding:4px 12px;font-size:12px}.toast.out{opacity:0;transition:opacity .3s var(--ease-out), transform .3s var(--ease-out);transform:translate(-50%,8px)}@keyframes toast-in{0%{opacity:0;transform:translate(-50%,12px)scale(.96)}}@keyframes pop{0%{opacity:0;transform:scale(.6)}}@property --a{syntax:"<angle>";inherits:false;initial-value:0deg}@keyframes glow-spin{to{--a:360deg}}.gf-root{--gf-px:0;--gf-py:0;--gf-ease:cubic-bezier(.2, .8, .2, 1);--gf-spring:cubic-bezier(.34, 1.36, .5, 1);--gf-hinge:1;--gf-lift:42px;--gf-spread:0px;--gf-fan:0deg;--gf-stack:15px;--gf-ink:#141416;--gf-ink-soft:#1414168c;vertical-align:top;font-family:var(--sans);-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent;isolation:isolate;flex:none;display:inline-block;position:relative}.app[data-theme=dark] .gf-root{--gf-ink:#f5f5f7;--gf-ink-soft:#f5f5f794}.gf-root:hover,.gf-root:focus-within{--gf-hinge:.95;--gf-lift:-34px;--gf-spread:8px;--gf-fan:1.4deg;--gf-stack:10px}.gf-root[data-open]{--gf-hinge:.86;--gf-lift:-96px;--gf-spread:16px;--gf-fan:3.2deg;--gf-stack:30px}.gf-stage{transform-origin:0 0;width:340px;height:272px;position:absolute;top:0;left:0}.gf-tilt{transition:transform .9s var(--gf-ease);position:absolute;inset:0}.gf-shadow{filter:blur(22px);height:40px;transition:transform .9s var(--gf-ease), opacity .9s var(--gf-ease);background:#1012184d;border-radius:40px;position:absolute;bottom:-16px;left:44px;right:44px}.app[data-theme=dark] .gf-root .gf-shadow{background:#0000009e}.gf-back{background:linear-gradient(#f3f3f4 0%,#e3e3e6 100%);position:absolute;inset:0;overflow:hidden}.app[data-theme=dark] .gf-root .gf-back{background:linear-gradient(#2a2a2e 0%,#121214 100%)}.gf-art{object-fit:cover;max-width:none;transition:transform 1.1s var(--gf-ease), opacity 1.2s var(--gf-ease), filter 1.2s var(--gf-ease);position:absolute;top:-12px;left:-12px;transform:scale(1.02)}canvas.gf-art{opacity:0;filter:blur(14px)saturate(.6)}canvas.gf-art[data-ready]{opacity:1;filter:none}.gf-back-sheen{pointer-events:none;background:linear-gradient(#ffffff38 0%,#fff0 22%),radial-gradient(120% 80% at 80% 0,#ffffff29,#fff0 60%);position:absolute;inset:0}.gf-rim{pointer-events:none;fill:none;max-width:none;position:absolute;top:0;left:0;overflow:visible}.gf-back-rim{width:340px;height:272px}.gf-back-rim path{stroke:#ffffff73;stroke-width:1px}.app[data-theme=dark] .gf-root .gf-back-rim path{stroke:#ffffff29}.gf-files{z-index:5;pointer-events:none;clip-path:polygon(-8px -100px,348px -100px,348px 106px,340px 106px,340px 262px,0 262px,0 74px,-8px 74px);position:absolute;inset:0}.gf-sheet-slot{display:contents}.gf-sheet{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:auto;transform-origin:50% 100%;width:272px;height:184px;transform:translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1)) rotate(calc(var(--gf-jr) + var(--gf-slot) * var(--gf-fan)));transition:transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms), box-shadow .4s var(--gf-ease), translate .9s var(--gf-ease), opacity .9s var(--gf-ease);background:linear-gradient(#fff 0%,#f2f2f0 100%);border-radius:16px;position:absolute;top:96px;left:34px;overflow:hidden;box-shadow:inset 0 1px #ffffffe6,0 0 0 .5px #0000001a,0 10px 26px -8px #0a0c1447}.app[data-theme=dark] .gf-root .gf-sheet{background:linear-gradient(#2c2c30 0%,#1c1c1f 100%);box-shadow:inset 0 1px #ffffff24,0 0 0 .5px #ffffff14,0 12px 28px -8px #000000b3}.gf-sheet--art{background:#1a1a1d}.gf-root[data-open] .gf-sheet:hover,.gf-root[data-open] .gf-sheet:focus-visible{transform:translate(calc(var(--gf-jx) + var(--gf-slot) * var(--gf-spread)), calc(var(--gf-lift) + var(--gf-depth) * var(--gf-stack) * -1 - 18px)) rotate(calc(var(--gf-slot) * var(--gf-fan) * .6));transition-delay:0s;box-shadow:inset 0 1px #ffffffe6,0 0 0 .5px #0000001a,0 22px 40px -12px #0a0c146b}.gf-sheet:focus-visible{outline-offset:2px;outline:2px solid #4c8dff}.gf-sheet-art{object-fit:cover;width:272px;max-width:none;height:184px;transition:opacity .9s var(--gf-ease), filter .9s var(--gf-ease);position:absolute;top:0;left:0}canvas.gf-sheet-art{opacity:0;filter:blur(10px)}canvas.gf-sheet-art[data-ready]{opacity:1;filter:none}.gf-sheet--art:after{content:"";border-radius:inherit;pointer-events:none;background:linear-gradient(#0000006b 0%,#0000 34%);position:absolute;inset:0;box-shadow:inset 0 0 0 1px #fff3}.gf-sheet-head{z-index:1;white-space:nowrap;justify-content:space-between;align-items:baseline;gap:10px;display:flex;position:absolute;top:11px;left:14px;right:14px}.gf-sheet-name{text-overflow:ellipsis;letter-spacing:-.005em;color:#18181b;font-size:12px;font-weight:600;overflow:hidden}.gf-sheet-meta{font-family:var(--mono);letter-spacing:.02em;color:#18181b80;flex:none;font-size:10px}.app[data-theme=dark] .gf-root .gf-sheet-name,.gf-sheet--art .gf-sheet-name{color:#fafafa}.app[data-theme=dark] .gf-root .gf-sheet-meta,.gf-sheet--art .gf-sheet-meta{color:#fafafaa8}.gf-lines{flex-direction:column;gap:8px;display:flex;position:absolute;top:40px;left:14px;right:14px}.gf-lines i{background:#18181b14;border-radius:3px;height:5px;display:block}.gf-lines i:first-child{background:#18181b24;height:9px;margin-bottom:4px}.app[data-theme=dark] .gf-root .gf-lines i{background:#ffffff14}.app[data-theme=dark] .gf-root .gf-lines i:first-child{background:#ffffff29}.gf-sheet--drop{animation:gf-drop .85s var(--gf-ease) both}@keyframes gf-drop{0%{opacity:0;translate:0 -190px;rotate:-9deg}35%{opacity:1}72%{translate:0 10px;rotate:1deg}to{opacity:1;translate:0;rotate:0deg}}.gf-front{z-index:10;transform-origin:50% 100%;width:340px;height:198px;transform:scaleY(var(--gf-hinge));transition:transform .8s var(--gf-spring), translate 1s var(--gf-ease), opacity 1s var(--gf-ease);position:absolute;top:74px;left:0;overflow:hidden}.gf-front--bump{animation:gf-bump .7s var(--gf-ease) .38s both}@keyframes gf-bump{0%{scale:1}35%{scale:1.018 .975}70%{scale:.996 1.006}to{scale:1}}.gf-frost{pointer-events:none;filter:blur(22px)saturate(1.5);transform-origin:50% 272px;width:340px;height:272px;transform:scaleY(calc(1 / var(--gf-hinge)));transition:transform .8s var(--ease-out) var(--gf-spring);position:absolute;top:-74px;left:0}.gf-frost>*{pointer-events:none}.gf-front{background:linear-gradient(#e9e9ec,#dcdce0)}.app[data-theme=dark] .gf-root .gf-front{background:linear-gradient(#232327,#121214)}.gf-frost .gf-sheet{transition:transform .75s var(--gf-spring) calc(var(--gf-depth) * 40ms)}.gf-tint{background:linear-gradient(#ffffff29 0%,#ffffff80 42%,#fcfcfced 100%);position:absolute;inset:0}.app[data-theme=dark] .gf-root .gf-tint{background:linear-gradient(#1212142e 0%,#0e0e109e 46%,#08080af0 100%)}.gf-spec{mix-blend-mode:soft-light;opacity:.9;transition:transform .6s var(--gf-ease);pointer-events:none;background:radial-gradient(260px 200px at 50% 30%,#ffffff80,#fff0 70%);position:absolute;inset:0}.app[data-theme=dark] .gf-root .gf-spec{mix-blend-mode:screen;opacity:.16}.gf-front-rim{width:340px;height:198px}.gf-front-rim path{stroke-width:2.4px;transition:stroke-width .3s var(--gf-ease)}.app[data-theme=dark] .gf-root .gf-front-rim{opacity:.55}.gf-hit{all:unset;z-index:1;cursor:pointer;position:absolute;inset:0}.gf-hit:focus-visible~.gf-label .gf-title{text-underline-offset:4px;text-decoration:underline 1.5px}.gf-front:has(.gf-hit:focus-visible) .gf-front-rim path{stroke-width:5px}.gf-label{z-index:2;pointer-events:none;max-width:200px;color:var(--gf-ink);flex-direction:column;gap:4px;display:flex;position:absolute}.gf-root[data-place=bottom-left] .gf-label{bottom:32px;left:28px}.gf-root[data-place=top-left] .gf-label{top:34px;left:28px}.gf-root[data-place=top-right] .gf-label{align-items:flex-start;top:52px;right:32px}.gf-title{letter-spacing:-.012em;text-overflow:ellipsis;white-space:nowrap;font-size:18px;font-weight:500;line-height:1.15;overflow:hidden}.gf-meta{font-family:var(--mono);letter-spacing:.03em;color:var(--gf-ink-soft);white-space:nowrap;animation:gf-roll .5s var(--gf-ease) both;font-size:12px}@keyframes gf-roll{0%{opacity:0;filter:blur(3px);translate:0 7px}to{opacity:1;filter:blur();translate:0}}.gf-key{all:unset;box-sizing:border-box;z-index:12;cursor:pointer;width:58px;height:58px;transition:transform .35s var(--ease-out) var(--gf-spring), box-shadow .35s var(--gf-ease), background .35s var(--gf-ease);border-radius:18px;place-items:center;display:grid;position:absolute;bottom:22px;right:22px}.gf-key:hover{transform:translateY(-2px)}.gf-key:active{transition-duration:.12s;transform:translateY(0)scale(.93)}.gf-key:focus-visible{outline-offset:3px;outline:2px solid #4c8dff}.gf-key--add{color:#fff;background:radial-gradient(120% 90% at 50% 0,#3a3a3f 0%,#121214 55%,#050506 100%);box-shadow:inset 0 1px #ffffff38,inset 0 -3px 8px #000000b3,0 0 0 1px #000000bf,0 14px 22px -8px #0000008c,0 3px 6px -2px #00000059}.app[data-theme=dark] .gf-root .gf-key--add{color:#111113;background:radial-gradient(120% 90% at 50% 0,#fff 0%,#ececee 55%,#d2d2d6 100%);box-shadow:inset 0 1px #fff,inset 0 -3px 8px #00000024,0 0 0 1px #0006,0 14px 22px -8px #000000b3}.gf-key--more{color:#111113;backdrop-filter:blur(10px);background:linear-gradient(#ffffffeb 0%,#e2e2e6d1 100%);box-shadow:inset 0 1px #fff,inset 0 -2px 4px #0000000f,0 0 0 1px #00000029,0 10px 18px -8px #0000004d}.app[data-theme=dark] .gf-root .gf-key--more{color:#f5f5f7;background:linear-gradient(#ffffff29 0%,#ffffff0f 100%);box-shadow:inset 0 1px #ffffff38,0 0 0 1px #ffffff1a,0 10px 18px -8px #0009}.gf-key--more[aria-expanded=true]{transform:scale(.96)}.gf-glyph{fill:none;stroke:currentColor;stroke-linecap:round;max-width:none;display:block}.gf-glyph--plus{stroke-width:1.6px;width:26px;height:26px;animation:gf-turn .6s var(--gf-spring)}.gf-glyph--more{stroke-width:1.7px;width:30px;height:12px}@keyframes gf-turn{0%{rotate:-90deg}to{rotate:0deg}}.gf-menu{z-index:20;backdrop-filter:blur(24px)saturate(1.6);transform-origin:100% 100%;opacity:0;visibility:hidden;min-width:176px;transition:opacity .2s var(--gf-ease), transform .3s var(--ease-out) var(--gf-spring), visibility 0s var(--ease-out) .3s;background:#fcfcfdb8;border-radius:16px;flex-direction:column;padding:6px;display:flex;position:absolute;bottom:90px;right:22px;transform:translateY(6px)scale(.94);box-shadow:inset 0 1px #ffffffe6,0 0 0 .5px #00000024,0 24px 48px -16px #0a0c1466}.gf-menu[data-open]{opacity:1;visibility:visible;transition-delay:0s;transform:none}.app[data-theme=dark] .gf-root .gf-menu{background:#1e1e22b8;box-shadow:inset 0 1px #ffffff1a,0 0 0 .5px #ffffff1a,0 24px 48px -16px #000c}.gf-menu-item{all:unset;box-sizing:border-box;color:#18181b;cursor:pointer;border-radius:10px;padding:8px 12px;font-size:14px;font-weight:500}.app[data-theme=dark] .gf-root .gf-menu-item{color:#f4f4f5}.gf-menu-item:hover,.gf-menu-item:focus-visible{background:#18181b12}.app[data-theme=dark] .gf-root .gf-menu-item:hover,.app[data-theme=dark] .gf-root .gf-menu-item:focus-visible{background:#ffffff17}.gf-menu-item--danger{color:#d92d20}.app[data-theme=dark] .gf-root .gf-menu-item--danger{color:#ff6b5e}.gf-root:not([data-entered]) .gf-back,.gf-root:not([data-entered]) .gf-back-rim{opacity:0;translate:0 22px}.gf-root:not([data-entered]) .gf-sheet{opacity:0;translate:0 -120px}.gf-root:not([data-entered]) .gf-front{opacity:0;translate:0 46px}.gf-root:not([data-entered]) .gf-key{opacity:0;scale:.6}.gf-root:not([data-entered]) .gf-shadow{opacity:0}.gf-back,.gf-back-rim{transition:translate 1s var(--gf-ease), opacity .9s var(--gf-ease)}.gf-root[data-entered] .gf-sheet{transition-delay:calc(var(--gf-depth) * 40ms), 0s, calc(.18s + var(--gf-depth) * 90ms), calc(.18s + var(--gf-depth) * 90ms)}.gf-root[data-entered] .gf-front{transition-delay:0s,.42s,.42s}.gf-key{transition:transform .35s var(--ease-out) var(--gf-spring), box-shadow .35s var(--gf-ease), opacity .6s var(--gf-ease) .7s, scale .7s var(--ease-out) var(--gf-spring) .7s}@media (prefers-reduced-motion:reduce){.gf-root *,.gf-root :before,.gf-root :after{transition-duration:0s!important;transition-delay:0s!important;animation:none!important}.gf-tilt{transform:none}}.shelf .gf-root{scroll-snap-align:start}.gf-sk{background:var(--chip);border-radius:16px;flex:none;width:236px;height:189px;margin-top:62px;animation:1.4s ease-in-out infinite pulse}.gf-title:before{content:"";background:var(--accent);vertical-align:middle;width:0;height:7px;transition:width .3s var(--gf-ease), margin .3s var(--gf-ease);border-radius:50%;margin-right:0;display:inline-block}.gf-root[data-current] .gf-title:before{width:7px;margin-right:8px}.gf-sheet-name{font-family:var(--sans,inherit)}.gf-title{font-family:inherit}@keyframes rise{0%{opacity:0;transform:translateY(10px)}}@keyframes pulse{50%{opacity:.5}}@media (width<=900px){.app{--g:18px}.top{grid-template-columns:auto minmax(0,1fr) auto;gap:16px}.brand small{display:none}}@media (prefers-reduced-transparency:reduce){.sheet,.top{backdrop-filter:none;background:var(--surface)}}@media (prefers-reduced-motion:reduce){.sheet,.seg-thumb,.switch:after{transition:none}.card,.card.sk .cover,.card.sk .line{animation:none}.cover img{transition:none}}@keyframes fp-in{0%{opacity:0;transform:translateY(-10px)}}.theme-fading{transition:background-color var(--fade) cubic-bezier(.65, 0, .35, 1)!important}.theme-fading :is(.top,.bar,.hero-search,.fp-card,.sheet,.sheet-head,.search,.tabs,.tab,.act,.card,.meta,.eyebrow,.status){transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke!important;transition-duration:var(--fade)!important;transition-delay:0s!important;transition-timing-function:cubic-bezier(.65,0,.35,1)!important}.ts{--toggle-size:16px;--container-width:5.625em;--container-height:2.5em;--container-radius:6.25em;--container-light-bg:#d8d5ce;--container-night-bg:#161618;--circle-container-diameter:3.375em;--sun-moon-diameter:2.125em;--sun-bg:linear-gradient(135deg, #fb7299, #ff9f5a);--sun-edge:#d9506f;--moon-bg:#ececee;--moon-edge:#a9aab0;--spot-color:#c4c5cb;--circle-container-offset:calc((var(--circle-container-diameter) - var(--container-height)) / 2 * -1);--stars-color:#f5f4f1;--clouds-color:#fff;--back-clouds-color:#ebe9e4;--ts-rim:#fffffff0;--transition:.3s cubic-bezier(.2, 0, 0, 1);--circle-transition:.2s cubic-bezier(.2, 0, 0, 1);border-radius:var(--container-radius);cursor:pointer;font-size:var(--toggle-size);background:0 0;border:0;flex:none;padding:0;display:block}.app[data-theme=dark] .ts{--ts-rim:#ffffff1a}.ts,.ts *,.ts :before,.ts :after{box-sizing:border-box;font-size:var(--toggle-size);margin:0;padding:0}.ts>.ts-c{width:var(--container-width);height:var(--container-height);border-radius:var(--container-radius);background-color:var(--container-light-bg);box-shadow:0 -.062em .062em #00000040, 0 .062em .125em var(--ts-rim);transition:background-color var(--transition), box-shadow var(--transition);display:block;position:relative;overflow:hidden}.ts-c:before{content:"";z-index:1;border-radius:var(--container-radius);position:absolute;inset:0;box-shadow:inset 0 .05em .187em #00000040,inset 0 .05em .187em #00000040}.ts-circle{width:var(--circle-container-diameter);height:var(--circle-container-diameter);left:var(--circle-container-offset);top:var(--circle-container-offset);border-radius:var(--container-radius);transition:transform var(--circle-transition);pointer-events:none;background-color:#ffffff1a;display:flex;position:absolute;transform:translate(0);box-shadow:inset 0 0 0 3.375em #ffffff1a,inset 0 0 0 3.375em #ffffff1a,0 0 0 .625em #ffffff1a,0 0 0 1.25em #ffffff1a}.ts-sm{z-index:2;width:var(--sun-moon-diameter);height:var(--sun-moon-diameter);border-radius:var(--container-radius);pointer-events:auto;background:var(--sun-bg);box-shadow:.062em .062em .062em 0 #feffef9c inset, 0 -.062em .062em 0 var(--sun-edge) inset;filter:drop-shadow(.062em .125em .125em #00000040)drop-shadow(0 .062em .125em #00000040);transition:transform var(--transition);margin:auto;display:block;position:relative;overflow:hidden}.ts-moon{border-radius:inherit;background-color:var(--moon-bg);width:100%;height:100%;box-shadow:.062em .062em .062em 0 #feffef9c inset, 0 -.062em .062em 0 var(--moon-edge) inset;transition:transform var(--transition);display:block;position:relative;transform:translate(100%)}.ts-spot{border-radius:var(--container-radius);background-color:var(--spot-color);width:.75em;height:.75em;position:absolute;top:.75em;left:.312em;box-shadow:inset 0 .0312em .062em #00000040}.ts-spot:nth-of-type(2){width:.375em;height:.375em;top:.937em;left:1.375em}.ts-spot:nth-last-of-type(3){width:.25em;height:.25em;top:.312em;left:.812em}.ts-clouds{border-radius:var(--container-radius);background-color:var(--clouds-color);width:1.25em;height:1.25em;box-shadow:.937em .312em var(--clouds-color), -.312em -.312em var(--back-clouds-color), 1.437em .375em var(--clouds-color), .5em -.125em var(--back-clouds-color), 2.187em 0 var(--clouds-color), 1.25em -.062em var(--back-clouds-color), 2.937em .312em var(--clouds-color), 2em -.312em var(--back-clouds-color), 3.625em -.062em var(--clouds-color), 2.625em 0 var(--back-clouds-color), 4.5em -.312em var(--clouds-color), 3.375em -.437em var(--back-clouds-color), 4.625em -1.75em 0 .437em var(--clouds-color), 4em -.625em var(--back-clouds-color), 4.125em -2.125em 0 .437em var(--back-clouds-color);transition:transform var(--transition);position:absolute;bottom:-.625em;left:.312em;transform:translateY(0)}.ts-stars{width:2.75em;height:auto;color:var(--stars-color);transition:transform var(--transition);position:absolute;top:-100%;left:.312em;transform:translateY(0)}.ts-stars svg{width:100%;height:auto;display:block}.ts[data-state=dark] .ts-c{background-color:var(--container-night-bg)}.ts[data-state=dark] .ts-circle{transform:translateX(calc(var(--container-width) - var(--circle-container-diameter) - 2 * var(--circle-container-offset)))}.ts[data-state=dark] .ts-circle:hover{transform:translateX(calc(var(--container-width) - var(--circle-container-diameter) - 2 * var(--circle-container-offset) - .187em))}.ts-circle:hover{transform:translate(.187em)}.ts[data-state=dark] .ts-moon{transform:translate(0)}.ts[data-state=dark] .ts-clouds{transform:translateY(3.437em)}.ts[data-state=dark] .ts-stars{transform:translateY(calc(var(--container-height) * 1.5 - 50%))}.ts:focus-visible{outline:2px solid var(--accent);outline-offset:3px}.ts.ts-still,.ts.ts-still *{transition:none!important}@media (prefers-reduced-motion:reduce){.et-btn,.et-btn>span,.ts,.ts *{transition:none!important}}.app.wt{scrollbar-gutter:auto;background:0 0;height:72px;position:fixed;inset:0 0 auto;overflow:visible}.app.wt .top{background:color-mix(in srgb, var(--canvas) 80%, transparent);position:relative}.app{--c-glass:#bbbbbc;--c-light:#fff;--c-dark:#000;--reflex-light:1;--reflex-dark:1;--glass-sat:150%}.app[data-theme=dark]{--reflex-light:.1;--reflex-dark:1.3;--c-glass:#8e8e92}.lg,.et,.search{background-color:color-mix(in srgb, var(--c-glass) 12%, color-mix(in srgb, var(--canvas) 34%, transparent));backdrop-filter:blur(8px) url(#lg-bar) saturate(var(--glass-sat));box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 10%), transparent), inset 1.8px 3px 0 -2px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 90%), transparent), inset -2px -2px 0 -2px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 80%), transparent), inset -3px -8px 1px -6px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 60%), transparent), inset -.3px -1px 4px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 12%), transparent), inset -1.5px 2.5px 0 -2px color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 20%), transparent), inset 0 3px 4px -2px color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 20%), transparent), inset 2px -6.5px 1px -4px color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 10%), transparent), 0 1px 5px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 10%), transparent), 0 6px 16px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 8%), transparent);border:0;transition:background-color .4s cubic-bezier(1,0,.4,1),box-shadow .4s cubic-bezier(1,0,.4,1)}.top,.app:not([data-bg=off]) .top,.app.wt .top{background:linear-gradient(color-mix(in srgb, var(--canvas) 86%, transparent), color-mix(in srgb, var(--canvas) 62%, transparent) 55%, transparent);backdrop-filter:none;background-repeat:no-repeat;border-bottom:0}.top:before{content:"";z-index:-1;pointer-events:none;backdrop-filter:blur(6px);position:absolute;inset:0 0 -12px;-webkit-mask:linear-gradient(#000 45%,#0000);mask:linear-gradient(#000 45%,#0000)}.et{isolation:isolate;border-radius:99em;gap:6px;padding:4px 6px;position:relative}.et-sep{background:color-mix(in srgb, var(--ink) 14%, transparent)}.et-btn{color:color-mix(in srgb, var(--ink) 72%, transparent);border-radius:99em}.et-btn:hover{color:var(--ink);background:0 0}.et-btn[data-selected]{color:var(--accent-text);background:0 0}.et-thumb{z-index:-1;pointer-events:none;opacity:0;width:0;transition:opacity .3s var(--ease-out), scale .35s var(--ease-spring);background:linear-gradient(#ffffff29,#ffffff0a 60%,#ffffff14);border-radius:99em;position:absolute;top:5px;bottom:5px;left:0;scale:.85;box-shadow:inset 0 0 0 .5px #ffffff8c,inset 0 1px #ffffffb3,inset 0 -1px 1px #0000000f,0 2px 6px -2px #0000001f}.app[data-theme=dark] .et-thumb{background:linear-gradient(#ffffff1f,#ffffff08 60%,#ffffff0f);box-shadow:inset 0 0 0 .5px #ffffff38,inset 0 1px #ffffff47,0 2px 8px -2px #0006}.et-thumb[data-on]{opacity:1;scale:1}.et-btn:focus-visible{outline:1.5px solid color-mix(in srgb, var(--accent) 70%, transparent);outline-offset:-1.5px;border-radius:99em}.search{color:color-mix(in srgb, var(--ink) 62%, transparent)}.search:focus-within{background-color:color-mix(in srgb, var(--c-glass) 22%, transparent);border-color:#0000}.search input::placeholder{color:color-mix(in srgb, var(--ink) 45%, transparent)}.search kbd{border-color:color-mix(in srgb, var(--ink) 16%, transparent)}@media (prefers-reduced-transparency:reduce){.lg,.et,.search{backdrop-filter:none;background-color:var(--surface)}.et-thumb{background:var(--chip)}}.fm{--fm-ease:cubic-bezier(.22, 1, .36, 1);z-index:30;animation:fm-in .4s var(--fm-ease) both;position:fixed;bottom:16px;left:16px}.fm[data-open=false] .fm-box{opacity:.55}.fm[data-open=false] .fm-box:hover,.fm[data-open=false] .fm-box:focus-within{opacity:1}@keyframes fm-in{0%{opacity:0;transform:translateY(20px)}}.fm-box{cursor:pointer;width:46px;height:46px;font-family:var(--sans);box-shadow:var(--sh-sm);transition:width .8s var(--fm-ease), height .15s var(--fm-ease), border-radius .8s var(--fm-ease), transform .3s var(--fm-ease), opacity .2s var(--ease-out);border-radius:72px;flex-direction:column;justify-content:flex-end;display:flex;position:relative;overflow:hidden}.fm[data-open=false] .fm-box:hover{transform:scale(1.05)}.fm[data-open=true] .fm-box{cursor:default;width:248px;transition:width .8s var(--fm-ease), height .8s var(--fm-ease), border-radius .8s var(--fm-ease);border-radius:30px}.fm-fill{border-radius:inherit;background:var(--surface);border:var(--hair) solid var(--line);position:absolute;inset:0}.fm-ink{background:var(--ink);width:200%;height:200%;transition:bottom .8s var(--fm-ease);border-radius:50%;position:absolute;bottom:-200%;left:50%;transform:translate(-50%)}.fm[data-open=true] .fm-ink{transition-delay:.1s;bottom:-20%}.fm-list{z-index:1;opacity:0;pointer-events:none;flex-direction:column;align-items:center;gap:20px;padding:28px 0 20px;display:flex;position:relative}.fm[data-open=true] .fm-list{opacity:1;pointer-events:auto}.fm-item{all:unset;cursor:pointer;color:var(--canvas);font:500 18px/1.2 "BiliGlade Sans SC", var(--sans);letter-spacing:.06em;opacity:0;transition:opacity .4s var(--fm-ease) 0s;flex-direction:column;align-items:center;gap:6px;display:flex}.fm[data-open=true] .fm-item{opacity:1;transition-delay:calc(.4s + 80ms * var(--i))}.fm-item:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:4px}.fm-chars{justify-content:center;display:flex}.fm-en{font:400 11px/1 "BiliGlade Grotesk", "Geist", var(--sans);letter-spacing:.12em;text-transform:uppercase;opacity:.5;transition:opacity .3s var(--fm-ease)}.fm-item.hover .fm-en{opacity:.8}.fm-ch{height:1.3em;display:inline-block;overflow:hidden}.fm-col{transition:transform 0s var(--ease-out);flex-direction:column;display:flex;transform:translateY(0)}.fm-col>span{height:1.3em;line-height:1.3em;display:block}.fm-item.hover .fm-col{transition:transform .8s var(--fm-ease) var(--d);transform:translateY(-50%)}.fm-bar{all:unset;z-index:1;box-sizing:border-box;cursor:pointer;width:100%;height:46px;transition:padding .8s var(--fm-ease);flex-shrink:0;justify-content:center;align-items:center;padding:0;display:flex;position:relative}.fm[data-open=false] .fm-label{clip-path:inset(50%);width:1px;height:1px;position:absolute;overflow:hidden}.fm[data-open=true] .fm-bar{justify-content:space-between;padding:0 24px}.fm-label{white-space:nowrap;font:500 14px/1 "BiliGlade Sans SC", var(--sans);letter-spacing:.08em;color:var(--ink);transition:color .3s var(--fm-ease)}.fm[data-open=true] .fm-label{color:var(--canvas)}.fm-burger{width:24px;height:24px;position:relative}.fm-burger i{background:var(--ink);width:18px;height:2px;transition:transform .4s var(--fm-ease), background .4s var(--fm-ease);border-radius:2px;position:absolute;top:11px;left:3px}.fm-burger i:first-child{transform:translateY(-3px)}.fm-burger i:last-child{transform:translateY(3px)}.fm[data-open=true] .fm-burger i{background:var(--canvas)}.fm[data-open=true] .fm-burger i:first-child{transform:rotate(45deg)}.fm[data-open=true] .fm-burger i:last-child{transform:rotate(-45deg)}.fm-bar:focus-visible .fm-label{text-decoration:underline}@media (prefers-reduced-motion:reduce){.fm,.fm *,.fm-box{transition-duration:.01ms!important;transition-delay:0s!important;animation:none!important}}.bar-mark{height:1px;margin-bottom:-1px}.bar{--bar-ease:cubic-bezier(.22, 1, .36, 1);transition:padding .4s var(--bar-ease), background .3s var(--ease-out)}.bar .tabs,.bar .refresh{backdrop-filter:none}.bar.stuck,.app:not([data-bg=off]) .bar.stuck{backdrop-filter:none;pointer-events:none;background:0 0;border-bottom-color:#0000;padding-top:12px;padding-bottom:0}.bar.stuck .bar-row>*{pointer-events:auto}.bar .tabs{transition:padding .4s var(--bar-ease), gap .4s var(--bar-ease);border-radius:99em}.bar .tab{transition:color .2s var(--ease-out), font-size .4s var(--bar-ease), padding .4s var(--bar-ease), background-color .3s var(--ease-out);border-radius:99em}.bar.stuck .tabs,.bar.stuck .refresh{background-color:color-mix(in srgb, var(--c-glass) 12%, color-mix(in srgb, var(--canvas) 50%, transparent));box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 10%), transparent), inset 1.8px 3px 0 -2px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 90%), transparent), inset -2px -2px 0 -2px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 80%), transparent), inset -3px -8px 1px -6px color-mix(in srgb, var(--c-light) calc(var(--reflex-light) * 60%), transparent), inset -.3px -1px 4px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 12%), transparent), inset -1.5px 2.5px 0 -2px color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 20%), transparent), inset 0 3px 4px -2px color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 20%), transparent), 0 1px 5px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 10%), transparent), 0 6px 16px 0 color-mix(in srgb, var(--c-dark) calc(var(--reflex-dark) * 8%), transparent);border-color:#0000}.bar:not(.stuck) .tabs,.bar:not(.stuck) .refresh{backdrop-filter:none!important}.bar.stuck .tabs{gap:2px;padding:4px}.bar.stuck .tab{color:color-mix(in srgb, var(--ink) 62%, transparent);padding:8px 20px;font-size:16px}.bar.stuck .tab[aria-selected=true]{color:var(--ink);background-color:color-mix(in srgb, var(--ink) 9%, transparent)}.bar.stuck .tab[aria-selected=true]:after{opacity:0}.bar.stuck .refresh{height:40px;color:color-mix(in srgb, var(--ink) 72%, transparent)}@media (prefers-reduced-transparency:reduce){.bar.stuck .tabs,.bar.stuck .refresh{background-color:var(--surface);backdrop-filter:none!important}}.cp{z-index:60;justify-content:center;align-items:flex-start;padding-top:13vh;display:flex;position:fixed;inset:0}.cp[hidden]{display:none}.cp-scrim{background:color-mix(in srgb, var(--canvas) 35%, #00000047);opacity:0;transition:opacity .2s var(--ease-out);position:absolute;inset:0}.cp[data-open=true] .cp-scrim{opacity:1}.cp-panel{width:min(860px,100vw - 48px);height:min(560px,72vh);color:var(--ink);background:color-mix(in srgb, var(--surface) 86%, transparent);backdrop-filter:blur(24px)saturate(1.6);box-shadow:var(--ring), var(--sh-lg), inset 0 1px 0 #fff6;opacity:0;transition:opacity .2s var(--ease-out), transform .3s var(--ease-spring);border-radius:16px;flex-direction:column;display:flex;position:relative;overflow:hidden;transform:translateY(-20px)scale(.9)}.cp[data-open=true] .cp-panel{opacity:1;transform:none}.cp[data-open=false] .cp-panel{transition-duration:.16s;transition-timing-function:ease-in}.cp-input{border-bottom:1px solid var(--line);align-items:center;gap:10px;height:56px;padding:0 20px;display:flex}.cp-input svg{opacity:.5;flex:none;width:18px;height:18px}.cp-input input{min-width:0;height:100%;color:var(--ink);font:400 16px/1 var(--sans);background:0 0;border:0;outline:0;flex:1}.cp-input input::placeholder{color:var(--faint)}.cp kbd{font:11px/1 var(--mono);text-align:center;border:1px solid var(--line);background:var(--chip);min-width:20px;color:var(--muted);border-radius:6px;padding:4px 6px}.cp-chips{border-bottom:1px solid var(--line);gap:8px;padding:10px 20px;display:flex}.cp-chip{color:var(--muted);background:var(--chip);transition:background .2s var(--ease-out), color .2s var(--ease-out);border-radius:99em;padding:4px 12px;font-size:12px;font-weight:500}.cp-chip:hover{color:var(--ink)}.cp-chip[aria-selected=true]{background:var(--ink);color:var(--canvas)}.cp-body{flex:1;grid-template-columns:minmax(0,1fr) 280px;min-height:0;display:grid}.cp-list,.cp-side{overscroll-behavior:contain;scrollbar-width:none;padding:6px 0 8px;overflow:auto}.cp-side{border-left:1px solid var(--line);background:color-mix(in srgb, var(--ink) 2.5%, transparent)}.cp-side .cp-item{min-height:36px}.cp-side .cp-t{font-size:13px}.cp-list[data-active=false] .cp-item[aria-selected=true],.cp-side[data-active=false] .cp-item[aria-selected=true]{background:0 0}.cp-n{text-align:center;width:26px;font:600 13px/1 var(--mono);color:var(--faint);flex:none}.cp-n[data-top=true]{color:var(--accent-text)}.cp-group{padding:4px 8px}.cp-gt{font:11px/1 var(--mono);letter-spacing:.12em;color:var(--faint);align-items:baseline;gap:8px;padding:8px 10px 6px;display:flex}.cp-gt span{color:var(--muted)}.cp-item{cursor:pointer;min-height:40px;transition:background .15s var(--ease-out);border-radius:10px;align-items:center;gap:10px;padding:0 10px;display:flex}.cp-item[aria-selected=true]{background:color-mix(in srgb, var(--ink) 8%, transparent)}.cp-ic{border:1px solid var(--line);background:var(--chip);width:26px;height:26px;color:var(--muted);border-radius:8px;flex:none;place-items:center;display:grid}.cp-item[aria-selected=true] .cp-ic{color:var(--ink);border-color:color-mix(in srgb, var(--ink) 22%, transparent)}.cp-ic svg{width:15px;height:15px}.cp-t{white-space:nowrap;text-overflow:ellipsis;min-width:0;font-size:14px;overflow:hidden}.cp-t mark{color:var(--accent-text);background:0 0;font-weight:600}.cp-d{color:var(--faint);white-space:nowrap;font-size:12px}.cp-r{flex:none;align-items:center;gap:8px;margin-left:auto;display:flex}.cp-cat{color:var(--faint);font-size:12px}.cp-x{width:24px;height:24px;color:var(--faint);opacity:0;transition:opacity .15s var(--ease-out), background .15s var(--ease-out);border-radius:6px;place-items:center;display:grid}.cp-item:hover .cp-x,.cp-item[aria-selected=true] .cp-x{opacity:1}.cp-x:hover{background:var(--chip);color:var(--ink)}.cp-x svg{width:13px;height:13px}.cp-empty{color:var(--faint);flex-direction:column;align-items:center;gap:8px;padding:40px 0;font-size:13px;display:flex}.cp-empty svg{opacity:.5;width:20px;height:20px}.cp-empty p{margin:0}.cp-reset{background:var(--chip);color:var(--ink);border-radius:8px;padding:4px 12px;font-size:12px}.cp-foot{border-top:1px solid var(--line);color:var(--muted);justify-content:space-between;align-items:center;padding:8px 16px;font-size:12px;display:flex}.cp-hint{align-items:center;gap:6px;display:flex}.cp-hint i,.cp-hint b{color:var(--faint);font-style:normal;font-weight:400}.cp-hint b{margin:0 4px}@media (prefers-reduced-motion:reduce){.cp-panel,.cp-scrim{transition:none}}.cm{z-index:70;overscroll-behavior:contain;background:var(--surface);min-width:216px;max-width:300px;box-shadow:var(--ring), var(--sh-md);opacity:0;border:0;border-radius:14px;outline:0;padding:4px;position:fixed;overflow-y:auto;transform:scale(.96)}.cm[hidden]{display:none}.cm[data-state=open]{opacity:1;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out);transform:none}.cm[data-state=closing]{opacity:0;transition:opacity .15s cubic-bezier(.4,0,1,1),transform .15s cubic-bezier(.4,0,1,1);transform:scale(.98)}.app[data-theme=dark] .cm{box-shadow:var(--ring), var(--sh-md);background:#1d1d1f;border-color:#ffffff24}.cm-sep{background:var(--line);height:1px;margin:4px}.cm-item{width:100%;height:32px;color:color-mix(in srgb, var(--ink) 86%, transparent);text-align:left;cursor:default;border-radius:9px;outline:0;align-items:center;gap:8px;padding:0 10px;font-size:13px;display:flex}.cm-item[data-active]{background:color-mix(in srgb, var(--ink) 7%, transparent);color:var(--ink)}.cm-item[aria-disabled]{color:var(--faint)}.cm-item.danger{color:#e5484d}.cm-item.danger[data-active]{background:#e5484d1a}.cm-ic{width:16px;height:16px;color:var(--muted);flex:none;place-items:center;display:grid}.cm-item.danger .cm-ic{color:inherit}.cm-ic svg{width:16px;height:16px}.cm-l{white-space:nowrap;text-overflow:ellipsis;flex:1;min-width:0;overflow:hidden}.cm-k{font:11px/1 var(--mono);color:var(--faint)}@media (prefers-reduced-motion:reduce){.cm[data-state]{transition:none;transform:none}}.app.wt .toast{bottom:96px}.dw{z-index:55;position:fixed;inset:0;overflow:hidden}.dw[hidden]{display:none}.dw-scrim{opacity:0;background:#1c191740;position:absolute;inset:0}.app[data-theme=dark] .dw-scrim{background:#0000008c}.dw-panel{background:var(--surface);border-left:1px solid var(--line);max-width:calc(100vw - 48px);box-shadow:var(--sh-lg);will-change:transform;outline:0;flex-direction:column;display:flex;position:absolute;top:0;bottom:0;right:0;transform:translate(424px)}.app[data-theme=dark] .dw-panel{background:#1b1b1d;border-color:#ffffff1f}.dw-head{border-bottom:1px solid var(--line);cursor:grab;user-select:none;touch-action:none;align-items:flex-start;gap:12px;padding:24px 20px 16px 24px;display:flex;position:relative}.dw-panel.dragging .dw-head{cursor:grabbing}.dw-grip{background:var(--line);border-radius:4px;width:4px;height:36px;margin-top:-20px;position:absolute;top:50%;left:9px}.dw-ht{flex:1;min-width:0}.dw-ht h2{font:600 24px/1.1 var(--serif);letter-spacing:.03em;align-items:baseline;gap:10px;margin:0;display:flex}.dw-count{font:12px/1 var(--mono);color:var(--faint);letter-spacing:0}.dw-sub{color:var(--muted);margin:6px 0 0;font-size:12px}.dw-close{width:30px;height:30px;color:var(--faint);transition:background .15s var(--ease-out), color .15s var(--ease-out);border-radius:8px;place-items:center;display:grid}.dw-close:hover{background:var(--chip);color:var(--ink)}.dw-close svg{width:16px;height:16px}.dw-body{overscroll-behavior:contain;scrollbar-width:thin;flex:1;min-height:0;padding:10px 12px;overflow-y:auto}.dw-item{color:inherit;transition:background .15s var(--ease-out), opacity .2s var(--ease-out), transform .2s var(--ease-out);animation:.45s cubic-bezier(.22,1,.36,1) both dw-in;animation-delay:calc(var(--i,0) * 30ms);border-radius:12px;gap:12px;padding:8px;text-decoration:none;display:flex;position:relative}@keyframes dw-in{0%{opacity:0;transform:translate(16px)}}.dw-item:hover{background:var(--chip)}.dw-item.out{opacity:0;transform:translate(24px)}.dw-cover{background:var(--chip);border-radius:8px;flex:none;width:128px;height:72px;position:relative;overflow:hidden}.dw-cover img{object-fit:cover;width:100%;height:100%;display:block}.dw-cover .dur{font:11px/1 var(--mono);color:#fff;background:#0009;border-radius:4px;padding:2px 4px;position:absolute;bottom:6px;right:5px}.dw-prog{background:#ffffff59;height:3px;position:absolute;bottom:0;left:0;right:0}.dw-prog:after{content:"";width:var(--p);background:var(--accent);position:absolute;inset:0 auto 0 0}.dw-meta{flex-direction:column;justify-content:space-between;min-width:0;padding:2px 24px 2px 0;display:flex}.dw-t{-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:14px;line-height:1.45;display:-webkit-box;overflow:hidden}.dw-a{color:var(--faint);white-space:nowrap;text-overflow:ellipsis;font-size:12px;overflow:hidden}.dw-x{z-index:2;position:absolute;top:6px;right:6px;width:24px;height:24px;color:#fff;background:#000000a6;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:0;border-radius:8px;place-items:center;display:grid;padding:0;cursor:pointer;opacity:.62;transition:opacity .15s var(--ease-out), background .15s var(--ease-out), transform .15s var(--ease-out)}.dw-item:hover .dw-x,.dw-x:focus-visible{opacity:1}.dw-x:hover{background:#e5484d;color:#fff}.dw-x:active{transform:scale(.92)}.dw-x svg{width:14px;height:14px}.dw-item.sk{animation:none}.dw-item.sk .dw-cover{animation:1.4s ease-in-out infinite pulse}.dw-item.sk .dw-meta{flex:1;justify-content:flex-start;gap:8px;padding-top:6px}.dw-item.sk .line{background:var(--chip);border-radius:6px;height:12px;animation:1.4s ease-in-out infinite pulse}.dw-item.sk .line.short{width:50%}.dw-empty{color:var(--faint);flex-direction:column;align-items:center;gap:10px;padding:72px 0;font-size:13px;display:flex}.dw-empty svg{opacity:.6;width:26px;height:26px}.dw-empty p{margin:0}.dw-foot{border-top:1px solid var(--line);justify-content:flex-end;padding:12px 20px;display:flex}@media (prefers-reduced-motion:reduce){.dw-item{transition:none;animation:none}}.card.sk .cover,.card.sk .line,.dw-item.sk .dw-cover,.dw-item.sk .line{background:var(--chip);animation:none;position:relative;overflow:hidden}.card.sk .cover:after,.card.sk .line:after,.dw-item.sk .dw-cover:after,.dw-item.sk .line:after{content:"";background:linear-gradient(90deg, transparent, var(--sk-hi,#ffffff8c), transparent);animation:1.5s ease-in-out infinite sk-shimmer;position:absolute;inset:0;transform:translate(-100%)}.app[data-theme=dark]{--sk-hi:#ffffff12}@keyframes sk-shimmer{to{transform:translate(100%)}}@media (prefers-reduced-motion:reduce){.card.sk .cover:after,.card.sk .line:after,.dw-item.sk .dw-cover:after,.dw-item.sk .line:after{animation:none}}.sr{z-index:25;opacity:0;transition:opacity .3s var(--ease-out);padding:16px 8px 16px 6px;position:fixed;top:50%;right:4px;transform:translateY(-50%)}.sr[data-on=true]{opacity:1}.sr-track{cursor:pointer;flex-direction:column;align-items:flex-end;gap:4px;display:flex;position:relative}.sr-track i{background:color-mix(in srgb, var(--ink) 30%, transparent);width:0;height:1px;transition:width .5s cubic-bezier(.34, 1.56, .64, 1), background .2s var(--ease-out);transition-delay:var(--d);display:block}.sr[data-on=true] .sr-track i{width:9px}.sr[data-on=true] .sr-track i.major{background:color-mix(in srgb, var(--ink) 55%, transparent);width:15px}.sr[data-on=true] .sr-track i.lit{background:var(--ink);width:18px}.sr-ind{background:var(--accent);width:26px;height:3px;box-shadow:0 0 0 2px var(--canvas);border-radius:3px;position:absolute;top:-1px;right:0}.sr-pct{background:var(--surface);box-shadow:var(--ring);font:11px/1 var(--mono);color:var(--ink);white-space:nowrap;opacity:0;transition:opacity .2s var(--ease-out);pointer-events:none;border-radius:6px;padding:4px 6px;position:absolute;top:-9px;right:32px}.sr:hover .sr-pct{opacity:1}.sr:not([data-on=true]) .sr-track i{transition-delay:0s}.top.no-search .search{visibility:hidden;pointer-events:none}.hs-slot{z-index:10;width:min(680px,100%);height:56px;margin:32px auto 0;position:relative}.app.hs-open .main{z-index:6}.hs-scrim{z-index:9;pointer-events:none;opacity:0;transition:opacity .3s var(--ease-out);background:#14141647;position:fixed;inset:0}.app[data-theme=dark] .hs-scrim,:host([data-theme=dark]) .hs-scrim{background:#00000080}.app.hs-open .hs-scrim{opacity:1;pointer-events:auto}.hero-search{border:1px solid var(--line);background:color-mix(in srgb, var(--surface) 82%, transparent);backdrop-filter:blur(18px)saturate(1.4);box-shadow:var(--sh-sm);transition:border-radius .3s var(--ease-out), box-shadow .3s var(--ease-out), border-color .2s var(--ease-out), background-color .3s var(--ease-out);border-radius:28px;flex-direction:column;display:flex;position:absolute;top:0;left:0;right:0;overflow:hidden}.hero-search:focus-within{border-color:color-mix(in srgb, var(--ink) 24%, transparent);box-shadow:0 0 0 4px color-mix(in srgb, var(--ink) 6%, transparent), var(--sh-sm)}.hero-search[data-open=true].has-list{background:color-mix(in srgb, var(--surface) 94%, transparent);box-shadow:var(--ring), var(--sh-lg);border-radius:24px}.hs-row{flex:none;align-items:center;gap:12px;height:54px;padding:0 7px 0 20px;display:flex}.hs-field{flex:1;min-width:0;height:100%;position:relative}.hs-input{z-index:1;width:100%;height:100%;color:var(--ink);font:500 18px/1 var(--serif);letter-spacing:.02em;background:0 0;border:0;outline:0;padding:0;position:relative}.hs-input::-webkit-search-cancel-button{display:none}.hero-search.vanishing .hs-input{color:#0000}.hs-vanish{z-index:2;pointer-events:none;width:100%;height:100%;position:absolute;inset:0}.hs-ph{pointer-events:none;color:var(--faint);font:500 18px/1 var(--serif);letter-spacing:.02em;white-space:nowrap;transition:opacity .15s var(--ease-out);align-items:center;justify-content:flex-start;display:flex;position:absolute;inset:0;overflow:hidden}.hero-search.has-value .hs-ph,.hero-search.vanishing .hs-ph{opacity:0}.hs-clear{background:var(--chip,color-mix(in srgb, var(--ink) 8%, transparent));width:28px;height:28px;color:var(--muted);cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .15s var(--ease-out), transform .2s var(--ease-spring,var(--ease-out)), color .15s, visibility 0s .15s;border:0;border-radius:999px;flex:none;place-items:center;padding:0;display:grid;transform:scale(.6)}.hs-clear svg{width:14px;height:14px}.hs-clear:hover{color:var(--ink)}.hero-search.has-value .hs-clear{opacity:1;visibility:visible;pointer-events:auto;transition-delay:0s;transform:none}.hs-kbd{border:1px solid var(--line);color:var(--faint);font:500 11px/1.2 var(--mono);cursor:pointer;border-radius:6px;flex:none;padding:4px 8px}.hs-kbd:hover{color:var(--ink)}.hs-btn{background:transparent;color:var(--muted);width:40px;height:40px;display:grid;place-items:center;flex:none;border:0;padding:0;cursor:pointer;transition:color .18s,transform .15s}.hs-btn svg{width:22px;height:22px}.hs-btn:hover,.hs-btn:focus-visible,.hero-search.has-value .hs-btn{color:var(--ink)}.hs-btn:active{transform:scale(.94)}.hs-drop{transition:grid-template-rows .3s var(--ease-out);grid-template-rows:0fr;display:grid}.hero-search[data-open=true] .hs-drop{grid-template-rows:1fr}.hs-drop-in{min-height:0;overflow:hidden}.hs-list{overscroll-behavior:contain;max-height:min(60vh,440px);transition:border-color .3s var(--ease-out);border-top:1px solid #0000;margin:0 8px;padding:4px 0 12px;overflow-y:auto}.hero-search[data-open=true].has-list .hs-list{border-top-color:var(--line)}.hs-sec+.hs-sec{margin-top:8px}.hs-head{color:var(--faint);letter-spacing:.08em;align-items:baseline;gap:8px;padding:12px 16px 8px;font-size:12px;display:flex}.hs-head .en{font-family:var(--display,var(--serif));letter-spacing:0;opacity:.8;font-size:14px;font-style:italic}.hs-wipe{color:var(--faint);font:inherit;cursor:pointer;background:0 0;border:0;margin-left:auto;padding:0;font-size:12px}.hs-wipe:hover{color:var(--ink)}.hs-opt{cursor:pointer}.hero-search[data-open=true] .hs-opt{animation:hs-opt-in .3s var(--ease-out) both;animation-delay:calc(min(var(--i,0), 12) * 18ms + 60ms)}@keyframes hs-opt-in{0%{opacity:0;transform:translateY(6px)}}.hs-chips{flex-wrap:wrap;gap:8px;padding:0 16px 4px;display:flex}.hs-chip{border:1px solid var(--line);height:32px;color:var(--ink);transition:background-color .15s var(--ease-out), border-color .15s var(--ease-out);border-radius:999px;align-items:center;gap:4px;padding:0 6px 0 14px;font-size:13px;display:inline-flex}.hs-chip[aria-selected=true]{background:var(--chip,color-mix(in srgb, var(--ink) 6%, transparent));border-color:color-mix(in srgb, var(--ink) 18%, transparent)}.hs-chip-x{width:20px;height:20px;color:var(--faint);cursor:pointer;background:0 0;border:0;border-radius:999px;place-items:center;padding:0;display:grid}.hs-chip-x svg{width:12px;height:12px}.hs-chip-x:hover{color:var(--ink);background:color-mix(in srgb, var(--ink) 8%, transparent)}.hs-hot{grid-template-columns:1fr 1fr;gap:2px 8px;padding:0 8px;display:grid}.hs-hot-i{height:40px;color:var(--ink);min-width:0;transition:background-color .15s var(--ease-out);border-radius:12px;align-items:center;gap:12px;padding:0 8px;font-size:14px;display:flex}.hs-hot-i[aria-selected=true],.hs-row-i[aria-selected=true]{background:var(--chip,color-mix(in srgb, var(--ink) 6%, transparent))}.hs-no{width:24px;font:400 16px/1 var(--mono);color:var(--faint);-webkit-font-smoothing:none;font-smooth:never;flex:none}.hs-no.lead{color:var(--accent-text)}.hs-t{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.hs-t mark{color:var(--accent-text);background:0 0}.hs-rows{padding:8px 0 0}.hs-row-i{height:44px;color:var(--ink);transition:background-color .15s var(--ease-out);border-radius:12px;align-items:center;gap:12px;padding:0 16px;font-size:14px;display:flex}.hs-row-i>svg{width:16px;height:16px;color:var(--faint);flex:none}.hs-row-i>svg:last-child{opacity:0;transition:opacity .15s}.hs-row-i[aria-selected=true]>svg:last-child{opacity:1}.hs-go .hs-t{font-weight:600}.hs-row-i kbd{border:1px solid var(--line);color:var(--faint);font:500 11px/1.2 var(--mono);border-radius:6px;flex:none;padding:2px 6px}@media (prefers-reduced-motion:reduce){.hs-drop,.hero-search,.hs-scrim{transition:none}.hero-search[data-open=true] .hs-opt{animation:none}}.title{font-family:var(--sans);letter-spacing:.005em}.eyebrow .no{color:var(--accent-text)}.sheet-head h2{font-family:var(--serif);letter-spacing:.01em;font-weight:400}.tt{z-index:2147483600;pointer-events:none;font:500 12px/1.3 var(--sans);white-space:nowrap;background:var(--ink);color:var(--canvas);border:1px solid color-mix(in srgb, var(--canvas) 10%, transparent);box-shadow:var(--sh-md);opacity:0;transform-origin:var(--ox,50%) 0;transition:opacity .15s var(--ease-out), scale .15s var(--ease-out);border-radius:9px;align-items:center;gap:8px;padding:6px 10px;display:flex;position:fixed;scale:.96}.tt[data-open]{opacity:1;transition-duration:.15s;scale:1}.tt-kbd{gap:4px;display:inline-flex}.tt kbd{text-align:center;min-width:18px;font:500 11px/1.5 var(--mono);background:color-mix(in srgb, var(--canvas) 16%, transparent);color:color-mix(in srgb, var(--canvas) 80%, transparent);border-radius:6px;padding:1px 4px}@media (prefers-reduced-motion:reduce){.tt{transition:opacity .15s var(--ease-out);scale:1}}.et-btn{position:relative}.et-badge{color:#fff;min-width:16px;height:16px;font:600 10px/16px var(--sans);text-align:center;letter-spacing:0;box-shadow:0 0 0 2px var(--canvas);pointer-events:none;background:#fb7299;border-radius:99px;padding:0 4px;font-style:normal;position:absolute;top:3px;left:20px}.et-badge[data-dot]{width:8px;min-width:8px;height:8px;padding:0;top:6px;left:24px}.et-btn[data-selected] .et-badge{left:24px}.upload{background:var(--ink);height:36px;color:var(--canvas);letter-spacing:.06em;box-shadow:var(--sh-xs);transition:opacity .15s var(--ease-out);border-radius:999px;align-items:center;gap:6px;padding:0 16px 0 12px;font-size:13px;font-weight:600;display:inline-flex}.upload:hover{opacity:.86}.upload svg{width:17px;height:17px}.um-wrap{display:flex;position:relative}.um-wrap .user{margin-left:0}.fav-new{border-radius:16px;width:236px;height:222px;margin-top:36px}.fav-new-btn{border:1.5px dashed color-mix(in srgb, var(--ink) 18%, transparent);border-radius:inherit;width:100%;height:100%;color:var(--muted);font:inherit;cursor:pointer;transition:border-color .2s var(--ease-out), color .2s var(--ease-out), background .2s var(--ease-out);background:0 0;place-content:center;justify-items:center;gap:6px;display:grid}.fav-new-btn:hover,.fav-new-btn:focus-visible{border-color:var(--accent);color:var(--ink);background:color-mix(in srgb, var(--accent) 5%, transparent);outline:0}.fav-new-plus{background:var(--chip);width:44px;height:44px;color:var(--accent);border-radius:14px;place-items:center;display:grid}.fav-new-btn b{font-size:14px;font-weight:600}.fav-new-btn small{color:var(--faint);font-size:11px}.fav-new[data-form]{background:var(--surface);box-shadow:var(--ring), var(--sh-sm)}.fav-new-form{flex-direction:column;gap:10px;height:100%;padding:16px;display:flex}.fav-new-head{justify-content:space-between;align-items:baseline;display:flex}.fav-new-head b{font-size:14px;font-weight:600}.fav-new-count{font:11px var(--mono);color:var(--faint)}.fav-new-input{background:var(--chip);height:38px;color:var(--ink);font:14px var(--sans);transition:box-shadow .15s var(--ease-out);border:0;border-radius:10px;outline:0;padding:0 12px;box-shadow:inset 0 0 0 1px #0000}.fav-new-input:focus{box-shadow:inset 0 0 0 1.5px var(--accent)}.fav-new-priv{color:var(--ink);cursor:pointer;grid-template-columns:auto 1fr;align-items:center;column-gap:8px;font-size:13px;display:grid}.fav-new-priv input{accent-color:var(--accent);margin:0}.fav-new-priv small{color:var(--faint);grid-column:2;font-size:11px}.fav-new-err{color:#e5484d;min-height:16px;margin:0;font-size:12px}.fav-new-acts{gap:8px;margin-top:auto;display:flex}.fav-new-acts button{height:34px;font:600 13px var(--sans);cursor:pointer;border:0;border-radius:10px;flex:1}.fav-new-cancel{background:var(--chip);color:var(--ink)}.fav-new-ok{background:var(--ink);color:var(--canvas)}.fav-new-ok:disabled{opacity:.35;cursor:default}.app.scrolling .hero-search{backdrop-filter:none}.grid>.card:not(.sk){content-visibility:auto;contain-intrinsic-size:auto 300px}.app.home{--g:max(56px, calc((100vw - 2024px) / 2));--cols:6}@media (width>=1700px){.app.home{--g:max(88px, calc((100vw - 2024px) / 2));--cols:7}}@media (width>=2200px){.app.home{--cols:8}}@media (width<=1279px){.app.home{--g:40px;--cols:5}}@media (width<=1099px){.app.home{--cols:4}}@media (width<=900px){.app.home{--g:18px;--cols:3}}.app.home .grid:not(.fav-grid){grid-template-columns:repeat(var(--cols), minmax(0, 1fr));gap:28px 16px}
.um-wrap{--menu-width:min(230px,calc(100vw - 32px));--account-ease:cubic-bezier(.22,.8,.25,1)}
.um-wrap:has(.account-menu:not([hidden]))::after{content:"";position:absolute;top:100%;right:0;width:var(--menu-width);height:29px;clip-path:polygon(55% 0,100% 0,100% 100%,0 100%)}
.account-portrait{position:relative;z-index:61;display:block;width:36px;height:36px;border-radius:50%;background:var(--surface);transition:transform .24s var(--account-ease),box-shadow .2s}
.user .account-frame{position:absolute;inset:-37.5%;width:175%;height:175%;max-width:none;border-radius:0;box-shadow:none;pointer-events:none;opacity:0;transition:opacity .12s}
.user[aria-expanded=true] .account-portrait{transform:translate(calc(18px - var(--menu-width) / 2),62px) scale(1.72);box-shadow:0 0 0 1.5px var(--surface)}
.user[aria-expanded=true] .account-frame{pointer-events:auto;opacity:1;transition:opacity .16s .08s}
.account-menu{position:absolute;top:64px;right:0;z-index:60;width:var(--menu-width);box-sizing:border-box;max-height:calc(100dvh - 96px);overflow:auto;padding:54px 6px 6px;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 8px 30px #00000014;font:500 14px/1.4 var(--sans);text-align:left}
.account-menu{transform-origin:top center;transition:opacity .16s,transform .22s var(--account-ease),display .22s allow-discrete}
.account-menu[hidden]{display:none;opacity:0;transform:translateY(-8px) scale(.97);pointer-events:none}
@starting-style{.account-menu:not([hidden]){opacity:0;transform:translateY(-8px) scale(.97)}}
@media(prefers-reduced-motion:reduce){.um-wrap .account-portrait,.um-wrap .account-frame,.um-wrap .account-menu{transition:none}}
.account-menu>a,.account-menu>button{box-sizing:border-box;display:flex;align-items:center;gap:11px;width:100%;padding:0 12px;min-height:36px;border-radius:9px;color:inherit;font:inherit}
.account-menu>a:hover,.account-menu>button:hover{background:var(--chip)}
.account-menu svg{width:17px;height:17px;flex:none;color:var(--muted)}
.account-menu small{margin-left:auto;font-size:12px;color:var(--muted);white-space:nowrap}
.account-menu .account-name{justify-content:center;gap:7px;font-size:16px}
.account-menu .account-name small{margin:0;flex:none}
.account-name strong{white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
.account-stats{display:flex;justify-content:space-between;gap:6px;margin:0 10px 5px;padding:1px 2px 13px;border-bottom:1px solid var(--line)}
.account-stats a{display:flex;flex:1;align-items:center;flex-direction:column;gap:2px;color:var(--muted);font-size:12px}
.account-stats b{font-size:14px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--ink)}
.account-stats a:hover b{color:var(--accent-text)}
.account-menu>button{color:var(--muted);margin-top:8px;position:relative}
.account-menu>button:before{content:"";position:absolute;inset:-4px 10px auto;border-top:1px solid var(--line)}
.account-menu>button:hover{color:#dc485d}
@media(max-height:500px){
  .account-menu>a,.account-menu>button{min-height:29px}
  .account-stats{padding-bottom:8px}
}
:is(.account-menu a,.account-menu button,.fm-bar,.fm-item,.gf-menu-item):focus-visible{outline:2px solid var(--accent);outline-offset:2px}:host([data-kbd]) .cp-input:focus-within{outline:2px solid var(--accent);outline-offset:-2px}.slider input[type=range]:focus-visible{outline:2px solid var(--accent);outline-offset:4px;border-radius:999px}:host([data-kbd]) .chips:focus-within{outline:2px solid var(--accent);outline-offset:2px}.data-acts{flex:none;gap:8px;display:flex}
.dp.watch-panel{width:min(348px,100vw - 24px)}
.watch-filters{display:flex;gap:4px;padding:4px;margin:4px 16px 8px;background:var(--chip);border-radius:24px}
.watch-filters button{flex:1;border-radius:18px;color:var(--muted);font-size:13px;line-height:28px}
.watch-filters button:hover{color:var(--ink)}
.watch-filters button[aria-pressed=true]{background:var(--surface);color:var(--ink);box-shadow:var(--sh-xs);font-weight:600}
.dp.watch-panel .dp-cover{width:56px;height:74px}
.dp.watch-panel .dp-line{font-size:14px;font-weight:600}
.watch-progress,.watch-latest{font-size:12px;line-height:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--muted)}
.watch-latest{color:var(--faint)}
.watch-dot{display:inline-block;background:var(--accent);width:6px;height:6px;border-radius:50%;margin:0 6px 2px 0}
.watch-more{width:100%;padding:12px;color:var(--accent-text);font-size:13px}
.dp{z-index:60;background:var(--surface);width:360px;max-height:min(560px,100vh - 96px);box-shadow:var(--ring), var(--sh-lg);color:var(--ink);font-family:var(--sans);opacity:0;transform-origin:top;transition:opacity .2s var(--ease-out), translate .3s var(--ease-out), scale .3s var(--ease-out);border-radius:20px;flex-direction:column;display:flex;position:absolute;translate:0 -6px;scale:.98}.dp[data-open]{opacity:1;translate:0;scale:1}.dp[hidden]{display:none}.dp.fav{width:660px;max-width:calc(100vw - 24px);max-height:min(620px,100vh - 96px)}.dp-fav{flex:1;min-height:0;display:grid;grid-template-columns:132px minmax(0,1fr)}.dp-fav-side{background:var(--chip);border-radius:0 0 0 20px;padding:8px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;display:flex;flex-direction:column;gap:2px}.dp-fav-tab{appearance:none;width:100%;text-align:left;border:0;background:0 0;color:var(--ink);font:500 13px/1.35 var(--sans);border-radius:8px;padding:8px 10px;display:flex;align-items:center;gap:8px;cursor:pointer}.dp-fav-tab:hover{background:color-mix(in srgb,var(--ink) 8%,transparent)}.dp-fav-tab:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}.dp-fav-tab[data-on]{background:var(--accent);color:#fff}.dp-fav-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dp-fav-main{min-width:0;min-height:0;display:flex;flex-direction:column}.dp-fav-now{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dp-fav-bar{display:flex;align-items:center;gap:16px;margin-left:auto;font-size:13px}.dp-fav-bar a{color:var(--accent-text);font-weight:500}.dp-fav-bar a:hover{text-decoration:underline}.dp.fav .dp-list{flex:1;min-height:0;padding:0 8px 8px}.dp.fav .dp-row{padding:8px;gap:12px}.dp.fav .dp-cover{width:112px;height:63px}.dp.fav .dp-line{font-size:14px;line-height:21px}.dp-dur{position:absolute;right:4px;bottom:4px;color:#fff;background:rgb(0 0 0 / 66%);border-radius:4px;padding:1px 4px;font:500 11px/14px var(--mono);font-variant-numeric:tabular-nums;pointer-events:none}.dp-head{justify-content:space-between;align-items:center;padding:16px 16px 8px 20px;font-size:14px;font-weight:600;display:flex}.dp-head a{color:var(--accent-text);font-size:12px;font-weight:500}.dp-head a:hover{text-decoration:underline}.dp-list{overscroll-behavior:contain;scrollbar-width:thin;padding:0 8px 8px;overflow-y:auto}.dp-row{color:inherit;transition:background .15s var(--ease-out);border-radius:12px;align-items:center;gap:12px;padding:8px 12px;display:flex}.dp-row:hover{background:var(--chip)}.dp-x{z-index:2;position:absolute;top:4px;right:4px;width:20px;height:20px;color:#fff;background:#000000a6;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:0;border-radius:6px;place-items:center;display:grid;padding:0;cursor:pointer;opacity:.6;transition:opacity .15s var(--ease-out), background .15s var(--ease-out)}.dp-row:hover .dp-x{opacity:1}.dp-x:hover{background:#e5484d;color:#fff}.dp-x svg{width:12px;height:12px}
.dp-row:has(.dp-meta>.dp-x){position:relative;padding-right:44px}
.dp-meta>.dp-x{position:absolute;top:0;right:0;width:40px;height:40px;border-radius:10px;color:var(--faint);background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;opacity:1;transition:opacity .15s var(--ease-out),color .15s var(--ease-out),background .15s var(--ease-out)}
.dp-meta>.dp-x svg{width:16px;height:16px}
@media(hover:hover){.dp-row:not(:hover) .dp-meta>.dp-x:not(:focus-visible){opacity:0}}
.dp-row:hover .dp-meta>.dp-x{color:#e5484d;background:#e5484d14}
.dp-row .dp-meta>.dp-x:is(:hover,:focus-visible){color:#fff;background:#d93640}
.dp-row .dp-meta>.dp-x:active{background:#b92530}
.dp-row.out{opacity:0;transform:translateX(10px);transition:opacity .18s var(--ease-out), transform .18s var(--ease-out)}.dp-row[data-err]{background:#e5484d1f}.dp-face{background:var(--chip);border-radius:50%;flex:none;width:32px;height:32px;position:relative}.dp-face img{border-radius:inherit;object-fit:cover;width:100%;height:100%;display:block}.dp-face.live:after{content:"";border-radius:50%;position:absolute;inset:-3px;box-shadow:0 0 0 2px #fb7299}.dp-face.live:before{content:"";z-index:1;width:10px;height:10px;box-shadow:0 0 0 2px var(--surface);background:#fb7299;border-radius:50%;position:absolute;bottom:-1px;right:-1px}.dp-body{flex:1;gap:4px;min-width:0;display:grid}.dp-meta{align-items:baseline;gap:8px;min-width:0;font-size:12px;display:flex}.dp-meta b{white-space:nowrap;text-overflow:ellipsis;max-width:9em;font-weight:600;overflow:hidden}.dp-meta span{color:var(--muted);white-space:nowrap}.dp-line{color:var(--ink);-webkit-line-clamp:2;-webkit-box-orient:vertical;margin:0;font-size:13px;line-height:20px;display:-webkit-box;overflow:hidden}.dp-row:hover .dp-line{color:var(--accent-text)}.dp-cover{background:var(--chip);border-radius:8px;flex:none;order:-1;width:80px;height:45px;position:relative;overflow:hidden}.dp-row:has(.dp-face) .dp-cover{order:0;width:64px;height:36px}.dp-cover img{object-fit:cover;width:100%;height:100%;display:block}.dp-prog{background:#00000059;height:3px;position:absolute;bottom:0;left:0;right:0}.dp-prog:after{content:"";width:calc(var(--p) * 100%);background:var(--accent);position:absolute;inset:0}.dp-count{color:#fff;min-width:24px;height:20px;font:600 11px/20px var(--mono);text-align:center;background:#fb7299;border-radius:99px;margin-left:auto;padding:0 8px;font-style:normal}.dp-count.zero{color:var(--faint);background:0 0}.dp.compact{width:240px}.dp.compact .dp-row{padding:10px 12px}.dp.compact .dp-skel{height:40px}.dp-skel{background:var(--chip);border-radius:12px;height:52px;margin:4px 12px;animation:1.2s ease-in-out infinite alternate dp-pulse}@keyframes dp-pulse{to{opacity:.45}}.dp-empty{text-align:center;color:var(--muted);margin:0;padding:24px 16px 28px;font-size:13px}@media (prefers-reduced-motion:reduce){.dp{transition:opacity .15s linear;translate:none;scale:none}.dp-skel{animation:none}}.app{text-autospace:normal;font-variant-numeric:tabular-nums}.title,.hi-title,.vr-title,.ms-title,.dp-title,.dy-title{text-wrap:pretty}.sp-who h1,.ms-h1,.hi-h1,.fd-h1,.sheet-head h2{text-wrap:balance}.font-box{gap:8px;display:grid;position:relative}.font-row{gap:8px;display:flex}.font-field{background:var(--chip);height:36px;color:var(--ink);font:inherit;box-shadow:var(--ring);transition:box-shadow .15s var(--ease-out);border:0;border-radius:10px;outline:none;flex:1;padding:0 12px;font-size:14px}.font-field:focus-visible{box-shadow:0 0 0 2px var(--accent)}.fm-bar:focus-visible{outline:none!important}.fm-box:has(.fm-bar:focus-visible){box-shadow:0 0 0 2px var(--accent), var(--sh-sm)}.card-later{z-index:3;color:#fff;cursor:pointer;opacity:0;width:28px;height:28px;transition:opacity .15s var(--ease-out), transform .15s var(--ease-out), background .15s var(--ease-out);background:#0000008c;border:0;border-radius:8px;place-items:center;padding:0;display:grid;position:absolute;top:8px;right:8px;transform:translateY(-4px)}.card-later svg{width:16px;height:16px}:is(.card,.dy-video):hover .card-later,.card-later:focus-visible,.card-later[data-state=ok]{opacity:1;-webkit-backdrop-filter:blur(10px);transform:none}.card-later:hover{background:#000000bf}.card-later:active{transform:scale(.92)}.card-later[data-state=ok]{background:var(--accent)}.card-later.err{background:#dc323cd9}.card-block{left:8px;right:auto!important}.meta{container-type:inline-size}.meta>*{flex:none}.meta>.author{text-overflow:ellipsis;flex:0 auto;min-width:3em;overflow:hidden}@container (width<=250px){.meta>.m-ago{display:none}}.app.home[data-cols="4"]{--cols:4}.app.home[data-cols="5"]{--cols:5}@media (width<=1099px){.app.home[data-cols="5"]{--cols:4}}@media (width<=900px){.app.home:is([data-cols="4"],[data-cols="5"]){--cols:3}}.sheet-layer:not([data-open=true]) .sheet{visibility:hidden;transition:transform .4s var(--ease-out), visibility 0s linear .4s}.sheet-layer[data-open=true] .sheet{visibility:visible;transition:transform .4s var(--ease-out), visibility 0s}.sheet-layer.center{display:grid;place-items:center;padding:clamp(12px,3vh,28px) clamp(12px,3vw,28px)}.sheet-layer.center .sheet{position:relative;top:auto;right:auto;bottom:auto;width:min(var(--w),100%);height:min(86vh,860px);max-height:100%;opacity:0;transform:translateY(12px) scale(.97);transition:opacity .24s var(--ease-out),transform .28s var(--ease-out),visibility 0s linear .28s}.sheet-layer.center[data-open=true] .sheet{opacity:1;transform:none;transition:opacity .24s var(--ease-out),transform .28s var(--ease-out),visibility 0s}.sheet-layer.center .sheet-head{padding:26px 32px 18px}.sheet-layer.center .sheet-head h2{font-size:26px}.sheet-layer.center .sheet-body{padding:10px 32px 32px}.sheet-layer.center .group{padding:22px 0 10px}.sheet-layer.center .group h3{font-size:13px;margin:0 0 8px}.sheet-layer.center .row{gap:24px;padding:14px 0}.sheet-layer.center .row-label{gap:4px}.sheet-layer.center .row-label span{font-size:15px;line-height:1.45}.sheet-layer.center .row-label small{font-size:13px;line-height:1.55;max-width:56ch}.sheet-layer.center .sd-head{min-height:48px;padding:0 16px;font-size:15px}.sheet-layer.center .sd-sum,.sheet-layer.center .sd-note{font-size:13px;line-height:1.55}@media (width<=640px){.sheet-layer.center{padding:10px}.sheet-layer.center .sheet{height:100%;border-radius:18px}.sheet-layer.center .sheet-head{padding:20px 20px 14px}.sheet-layer.center .sheet-body{padding:8px 20px 24px}}@media (prefers-reduced-motion:reduce){.sheet-layer.center .sheet,.sheet-layer.center:not([data-open=true]) .sheet,.sheet-layer.center[data-open=true] .sheet{transition:none}}.app.home[data-hide~=search] :is(.hs-slot,.hero-search,.hs-scrim),.app.home[data-hide~=refresh] .bar .refresh{display:none}.pills{flex-wrap:wrap;gap:8px;display:flex}.pill{height:32px;color:var(--muted);background:var(--chip);transition:color .15s var(--ease-out), background-color .2s var(--ease-out), box-shadow .2s var(--ease-out), scale .15s var(--ease-out);border-radius:10px;padding:0 12px;font-size:13px;box-shadow:inset 0 0 0 1px #0000}.pill:hover{color:var(--ink)}.pill:active{scale:.96}.pill[aria-pressed=true]{color:var(--accent-text,var(--accent));background:color-mix(in srgb, var(--accent) 12%, transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--accent) 40%, transparent)}.pill:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.dp.grid{width:336px}.dp.grid .dp-list{grid-template-columns:repeat(4,1fr);gap:4px;padding:0 12px 12px;display:grid}.dp.grid .dp-row{border-radius:10px;justify-content:center;padding:8px 4px}.dp.grid .dp-line{text-align:center;font-size:13px;line-height:20px}.dp.grid .dp-skel{border-radius:10px;height:36px;margin:0}.app.wt .sheet,.sheet[aria-label=收藏夹]{backdrop-filter:none;background:var(--surface)}.card-acts{z-index:3;pointer-events:none;gap:6px;display:flex;position:absolute;top:8px;left:8px}.card-acts>button{pointer-events:auto}.card-acts .card-block{position:static}.card-nope{color:#fff;opacity:0;height:26px;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out), background-color .2s var(--ease-out);background:#0000009e;border-radius:999px;align-items:center;gap:4px;padding:0 8px;font-size:11px;display:flex;transform:translateY(-4px)}.card-nope svg{width:12px;height:12px}.card-nope{justify-content:center;width:26px;padding:0}.card-nope span{display:none}.card:hover .card-nope,.card-nope:focus-visible{opacity:1;transform:none}.card-nope:hover{background:#000000d1}.card:hover .card-acts .card-block{backdrop-filter:none;background:#0000009e}.card:hover .card-acts .card-block:hover{background:#dc323cd9}.card.gone{opacity:0;transition:opacity .2s var(--ease-out), scale .2s var(--ease-out);pointer-events:none;scale:.96}.sr-track{touch-action:none;user-select:none}.sr[data-drag] .sr-track{cursor:grabbing}.sr[data-drag] .sr-pct{opacity:1}.top.no-search .search{opacity:0;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out), visibility 0s .2s;transform:translateY(-4px)}.top.no-search.hs-away .search{visibility:visible;pointer-events:auto;opacity:1;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out), visibility 0s;transform:none}@media (prefers-reduced-motion:reduce){.top.no-search .search,.top.no-search.hs-away .search{transition:none}}.et-btn[hidden],.et-sep[hidden]{display:none}.hl{background:var(--chip);border-radius:12px;flex-direction:column;gap:2px;margin-top:8px;padding:4px;display:flex}.hl-row{border-radius:8px;grid-template-columns:20px minmax(0,1fr) auto auto auto;align-items:center;gap:8px;min-height:40px;padding:0 8px;display:grid}.hl-row svg{width:18px;height:18px;color:var(--muted)}.hl-row[data-off]>span,.hl-row[data-off]>svg{opacity:.45}.hl-mv{width:28px;height:28px;color:var(--muted);border-radius:8px;place-items:center;font-size:14px;display:grid}.hl-mv:hover:not(:disabled){background:var(--surface);color:var(--ink)}.hl-mv:disabled{opacity:.3;cursor:default}.hl-sep{background:var(--line);height:1px;margin:4px 8px}.main{zoom:var(--biliglade-zoom,1)}.bar{top:calc(72px / var(--biliglade-zoom,1))}.cdn-row{text-align:left;width:100%;color:var(--ink);grid-template-columns:16px auto minmax(0,1fr) auto 0;font-size:13px}.cdn-row:hover{background:var(--surface)}.cdn-dot{width:12px;height:12px;box-shadow:inset 0 0 0 1.5px var(--faint);border-radius:50%}.cdn-row[aria-checked=true] .cdn-dot{box-shadow:inset 0 0 0 4px var(--accent)}.cdn-host{font:400 11px/1.2 var(--mono);color:var(--muted);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.cdn-ms{font:500 11px/1 var(--mono);color:var(--muted);text-align:right;min-width:48px}.cdn-ms[data-q=good]{color:#2f9e5b}.cdn-ms[data-q=ok]{color:#b7791f}.cdn-ms[data-q=bad]{color:#d64545}.hl-foot{justify-content:flex-end;margin-top:8px;display:flex}.dp-end{text-align:center;color:var(--muted);margin:0;padding:12px 0 4px;font-size:12px}.dp-tail{height:1px;display:block}.sd{background:color-mix(in srgb, var(--ink) 3%, transparent);box-shadow:var(--ring);border-radius:12px;margin:4px 0}.sd-head{all:unset;box-sizing:border-box;cursor:pointer;width:100%;min-height:44px;font:500 14px/1.3 var(--sans);color:var(--ink);transition:background .15s var(--ease-out);border-radius:12px;align-items:center;gap:8px;padding:0 12px 0 14px;display:flex}.sd-head:hover{background:color-mix(in srgb, var(--ink) 5%, transparent)}.sd-head:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sd-t{flex:none}.sd-sum{text-align:right;min-width:0;font:400 12px/1.3 var(--sans);color:var(--muted);white-space:nowrap;text-overflow:ellipsis;flex:1;overflow:hidden}.sd-chev{width:16px;height:16px;color:var(--muted);transition:transform .2s var(--ease-out);flex:none;display:grid}.sd[data-open] .sd-chev{transform:rotate(180deg)}.sd-panel{transition:grid-template-rows .3s var(--ease-out);grid-template-rows:0fr;display:grid}.sd[data-open] .sd-panel{grid-template-rows:1fr}.sd-in{opacity:0;min-height:0;transition:opacity .2s var(--ease-out), padding .3s var(--ease-out);padding:0 14px;overflow:hidden}.sd[data-open] .sd-in{opacity:1;padding:4px 14px 12px}.sd-note{font:400 12px/1.5 var(--sans);color:var(--muted);margin:4px 0 10px}@media (prefers-reduced-motion:reduce){.sd-panel,.sd-in,.sd-chev{transition:none}}.home-order{flex-direction:column;gap:6px;display:flex}.home-order-row{background:var(--chip);border-radius:10px;align-items:center;gap:8px;min-height:34px;padding:0 6px 0 12px;display:flex}.home-order-name{color:var(--ink);flex:1;font-size:13px}.home-order-btns{gap:4px;display:inline-flex}.home-order-btn{border:1px solid var(--line);background:var(--surface);width:28px;height:28px;color:var(--muted);font:14px/1 var(--mono);cursor:pointer;border-radius:8px;place-items:center;padding:0;display:grid}.home-order-btn:hover:not([disabled]){color:var(--ink);border-color:color-mix(in srgb, var(--ink) 18%, transparent)}.home-order-btn[disabled]{opacity:.35;cursor:default}[data-biliglade-filtered]{display:none!important}.app.biliglade-reduce *,.app.biliglade-reduce :before,.app.biliglade-reduce :after{scroll-behavior:auto!important;transition-duration:.001ms!important;transition-delay:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;animation-delay:0s!important}@media (prefers-reduced-motion:reduce){.app *,.app :before,.app :after{scroll-behavior:auto!important;transition-duration:.001ms!important;transition-delay:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;animation-delay:0s!important}}.af-row{justify-content:space-between;align-items:center;gap:12px;min-height:36px;display:flex}.af-stat{font:400 12px/1.5 var(--sans);color:var(--muted)}.af-qr{width:168px;box-shadow:var(--ring), var(--sh-sm);background:#fff;border-radius:12px;margin:12px auto 4px;padding:8px}.af-qr svg{width:100%;height:auto;display:block}.af-note{text-align:center;font:400 12px/1.5 var(--sans);color:var(--muted);margin-top:6px;display:block}.af-note:empty,.af-row [hidden]{display:none}.pool-chips{flex-wrap:wrap;gap:8px;margin-top:8px;display:flex}.pool-chip{border:1px solid var(--line);height:28px;color:var(--faint);font:400 12px/1 var(--sans);cursor:pointer;transition:background-color .15s var(--ease-out), color .15s var(--ease-out), border-color .15s var(--ease-out);background:0 0;border-radius:999px;padding:0 12px}.pool-chip[aria-pressed=true]{background:var(--chip);color:var(--ink);border-color:color-mix(in srgb, var(--ink) 14%, transparent)}.pool-chip:hover{color:var(--ink)}.bar-acts{align-items:center;gap:8px;display:flex}.bar .refresh.back[hidden]{display:none}.hs-hd-slot{position:relative;width:100%;height:48px;z-index:10}.hs-hd{border-radius:23px}.hs-hd .hs-row{height:46px;padding:0 6px 0 18px;gap:10px}.hs-hd .hs-input,.hs-hd .hs-ph{font-size:15px}.hs-hd .hs-btn{width:34px;height:34px}.hs-hd .hs-btn svg{width:20px;height:20px}.hs-hd .hs-clear{width:24px;height:24px}.hero-search:not(.has-value) .hs-clear{display:none}.hs-hd .hs-list{max-height:min(52vh,420px);padding-bottom:8px}.hs-hd[data-open=true].has-list{border-radius:20px}.top.no-search .hs-hd-slot{visibility:hidden;pointer-events:none;opacity:0;transform:translateY(-4px);transition:opacity .2s var(--ease-out), transform .2s var(--ease-out), visibility 0s .2s}.top.no-search.hs-away .hs-hd-slot{visibility:visible;pointer-events:auto;opacity:1;transform:none;transition:opacity .2s var(--ease-out), transform .2s var(--ease-out)}@media (prefers-reduced-motion:reduce){.top.no-search .hs-hd-slot,.top.no-search.hs-away .hs-hd-slot{transition:none}}
.app{--ui-radius:12px;--ui-gap:8px;--ui-text:14px;--ui-caption:13px;--ui-time:160ms;--ui-control:36px}
.app :is(.sd,.sd-head,.seg,.dp-row,.font-field){border-radius:var(--ui-radius)}
.app :is(.ghost,.dp-row,.sd-head,.seg-opt,.switch,.switch:after){transition-duration:var(--ui-time)}
.app :is(.ghost,.dp-row,.sd-head,.data-acts){gap:var(--ui-gap)}
.app .ghost:not(.small),.preferences .ghost.small{min-height:var(--ui-control);font-size:var(--ui-caption)}
.app :is(.ghost,.seg-opt,.switch,.sd-head,.dp-row,.pool-chip,.sw-item):focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.preferences :is(.block,.sd)[hidden]{display:none!important}
.sheet-layer.center .preferences .group{padding:16px 0}
.sheet-layer.center .preferences .group h3{color:var(--muted);font-size:var(--ui-caption);margin-bottom:8px}
.sheet-layer.center .preferences :is(.row,.block){padding:10px 0;gap:12px}
.sheet-layer.center .preferences :is(.row-label span,.sd-head){font-size:var(--ui-text)}
.sheet-layer.center .preferences .sd-head{min-height:44px}
.preferences .sd+.sd{margin-top:var(--ui-gap)}
.preferences .font-field{min-width:0}
@media(max-width:600px){
.sheet-layer.center .preferences{padding:8px 16px 24px}
.preferences .seg{flex-wrap:wrap}
.preferences .seg-opt{padding:6px 10px}
.preferences .swatches{grid-template-columns:repeat(3,minmax(0,1fr))}
.preferences .row-label{min-width:0;overflow-wrap:anywhere}
}
@media(prefers-reduced-motion:reduce){.app{--ui-time:0ms}}

.sheet-layer.center .mg-settings .sheet-head{align-items:center;gap:20px;padding:20px 24px}
.mg-settings .sheet-head .eyebrow{display:none}
.sheet-layer.center .mg-settings .sheet-head h2{font:600 21px/1.35 var(--sans);white-space:nowrap}
.mg-settings .mg-search{position:relative;display:flex;width:min(360px,60%);margin-left:auto;align-items:center}
.mg-search:before,.mg-search:after{content:"";position:absolute;pointer-events:none;color:var(--muted)}
.mg-search:before{left:14px;top:12px;width:11px;height:11px;border:1.6px solid;border-radius:50%;box-sizing:border-box}
.mg-search:after{left:23px;top:23px;width:6px;height:1.6px;background:currentColor;transform:rotate(45deg);border-radius:2px}
.mg-settings input.mg-query{box-sizing:border-box;width:100%;min-width:0;height:38px;border:0;background:var(--chip);color:var(--ink);box-shadow:var(--ring);border-radius:12px;padding:0 14px 0 38px;font:400 14px/1.4 var(--sans);appearance:auto}
.mg-settings .mg-query::placeholder{color:var(--muted)}
.mg-layout{display:flex;flex:1;min-height:0;overflow:hidden}
.mg-nav{display:flex;flex-direction:column;gap:4px;flex:0 0 164px;padding:18px 12px;border-right:1px solid var(--line);overflow:auto;overscroll-behavior:contain;scrollbar-width:thin}
.mg-nav .mg-category{flex:none;display:flex;align-items:center;text-align:left;padding:0 16px;height:41px;white-space:nowrap;color:var(--muted);font:500 14px/1.4 var(--sans);border-radius:11px;transition:background-color var(--ui-time),color var(--ui-time)}
.mg-category:hover{background:var(--chip);color:var(--ink)}
.mg-nav .mg-category[aria-current=true]{background:var(--ink);color:var(--canvas)}
.mg-settings :is(.mg-query,.mg-category):focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.sheet-layer.center .mg-settings .preferences{min-width:0;padding:4px 28px 24px;scrollbar-gutter:stable}
.sheet-layer.center .mg-settings .preferences .group{border-bottom:none;padding-top:20px}
.sheet-layer.center .mg-settings .preferences .group h3{font:600 18px/1.45 var(--sans);color:var(--ink);letter-spacing:0;margin:0 0 10px}
.mg-settings .preferences .row-label{min-width:0;overflow-wrap:anywhere}
.mg-settings .preferences .row>.ghost{flex-shrink:0}
.mg-settings .preferences :is(.mg-filtered,[hidden]){display:none!important}
.mg-empty{padding:70px 12px;text-align:center;font-size:14px;color:var(--muted)}
@media(max-width:820px){
.mg-layout{flex-direction:column}
.mg-nav{flex:0 0 auto;flex-direction:row;gap:6px;padding:10px 16px;border-right:0;border-bottom:1px solid var(--line);scrollbar-width:none}
.mg-nav .mg-category{height:34px;padding:0 12px}
.sheet-layer.center .mg-settings .preferences{padding:0 16px 24px}
.sheet-layer.center .mg-settings .sheet-head{gap:12px;padding:14px 16px}
.mg-settings .mg-search{width:auto;min-width:0;flex:1}
}
`;
export {
  hn as A,
  F as At,
  Vt as B,
  En as C,
  B as Ct,
  _n as D,
  j as Dt,
  pn as E,
  N as Et,
  an as F,
  u as Ft,
  jt as G,
  Y as H,
  Qt as I,
  m as It,
  q as J,
  kt as K,
  Yt as L,
  on as M,
  D as Mt,
  nn as N,
  o as Nt,
  dn as O,
  ee as Ot,
  en as P,
  f as Pt,
  Dt as Q,
  Jt as R,
  Cn as S,
  te as St,
  xn as T,
  P as Tt,
  Tt as U,
  X as V,
  Mt as W,
  J as X,
  Et as Y,
  wt as Z,
  Kr as _,
  ge as _t,
  Li as a,
  ze as at,
  Dn as b,
  ae as bt,
  Se as ct,
  pi as d,
  _e as dt,
  hi as f,
  ce as ft,
  Gr as g,
  be as gt,
  fi as h,
  oe as ht,
  Xi as i,
  Me as it,
  vn as j,
  O as jt,
  gn as k,
  M as kt,
  fe as lt,
  di as m,
  ve as mt,
  Qi as n,
  Ii as o,
  Re as ot,
  gi as p,
  ye as pt,
  At as q,
  Ji as r,
  Le as rt,
  xe as st,
  $i as t,
  se as ut,
  Cr as v,
  ue as vt,
  wn as w,
  R as wt,
  Mn as x,
  z as xt,
  openFavorites as y,
  de as yt,
  Ut as z,
};
