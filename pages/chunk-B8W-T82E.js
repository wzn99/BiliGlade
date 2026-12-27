import { wt as spaceFeed, G as e, H as t, J as n, K as r, T as i, X as a } from "./chunk-CddtFuE1.js";
import { t as o } from "./chunk-rj4pzO0R.js";
import { like as dynLike } from "./dyn-like.js";
import { comments as dynComments } from "./dyn-comments.js";
var s = (e, t, r) =>
    n(`img`, {
      src: e ? `${e}@${t}w${r ? `_${r}h_1c` : ``}.webp` : ``,
      alt: ``,
      loading: `lazy`,
      decoding: `async`,
      referrerpolicy: `no-referrer`,
    }),
  c = { target: `_blank`, rel: `noopener` },
  l = /* @__PURE__ */ new WeakMap();
function dyEmoteName(t) {
  let m = /^\[UPOWER_\d+_(.+)\]$/.exec(String(t));
  return m ? m[1] : String(t).replace(/^\[/, ``).replace(/\]$/, ``).replace(/_/g, `·`);
}
let dyeCard = null,
  dyeOff = null;
function dyCloseCard() {
  dyeCard && (dyeCard.remove(), (dyeCard = null), dyeOff && (dyeOff(), (dyeOff = null)));
}
function dyDecEl(p) {
  let d = p.dec;
  if (!d) return null;
  let im = d.imgs.length
      ? n(`img`, {
          class: `dy-dec-img`,
          src: d.imgs[0],
          alt: ``,
          loading: `lazy`,
          referrerpolicy: `no-referrer`,
          onerror: function () {
            let i = (+this.dataset.i || 0) + 1;
            d.imgs[i] ? ((this.dataset.i = String(i)), (this.src = d.imgs[i])) : this.remove();
          },
        })
      : null,
    cs = d.grad.length ? d.grad : d.color ? [d.color] : [],
    st =
      cs.length > 1
        ? `background-image:linear-gradient(135deg, ${cs.map((c, i) => `${c} ${Math.round((i / (cs.length - 1)) * 100)}%`).join(`, `)});-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;`
        : cs.length
          ? `color:${cs[0]};`
          : ``;
  d.dn && (st += `--dn:${d.dn};`);
  let num = d.num ? n(`span`, { class: `dy-decor-n`, style: st || void 0 }, d.num) : null;
  return n(
    `a`,
    {
      class: d.fan ? `dy-decor fan` : `dy-decor card`,
      href: d.url || `https://space.bilibili.com/${p.mid}`,
      title: d.name || `装扮`,
      ...c,
    },
    ...(d.fan ? [num, im] : [im, num]),
  );
}
function dyOpenCard(img, t, em) {
  let root = img.getRootNode();
  if (!root || !root.appendChild) return;
  let same = dyeCard?.dataset.for === t;
  dyCloseCard();
  if (same) return;
  let r = img.getBoundingClientRect(),
    box = document.createElement(`div`);
  ((box.className = `dy-ecard`), (box.dataset.for = t));
  let pic = document.createElement(`img`);
  ((pic.src = img.currentSrc || img.src), (pic.alt = ``), (pic.referrerPolicy = `no-referrer`));
  let cap = document.createElement(`span`);
  ((cap.textContent = dyEmoteName(t)),
    box.append(pic, cap),
    em &&
      em.j &&
      box.append(
        n(`a`, { class: `dy-ecard-get`, href: em.j, target: `_blank`, rel: `noopener` }, em.jt || `获取同款`),
      ),
    (root.querySelector(`.app`) || root).appendChild(box));
  let w = 196,
    left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)),
    top = r.bottom + 12;
  (top + box.offsetHeight > innerHeight - 8 && (top = Math.max(8, r.top - box.offsetHeight - 12)),
    (box.style.left = `${left}px`),
    (box.style.top = `${top}px`),
    (dyeCard = box));
  let off = (e) => {
      e.composedPath().includes(box) || dyCloseCard();
    },
    key = (e) => {
      e.key === `Escape` && dyCloseCard();
    },
    scr = () => dyCloseCard();
  (document.addEventListener(`pointerdown`, off, !0),
    addEventListener(`keydown`, key),
    addEventListener(`scroll`, scr, { passive: !0 }),
    (dyeOff = () => {
      (document.removeEventListener(`pointerdown`, off, !0),
        removeEventListener(`keydown`, key),
        removeEventListener(`scroll`, scr));
    }));
}
function dyActivity(link) {
  const cover = n("span", { class: "dy-activity-cover" });
  if (link.cover) {
    const image = n("img", { alt: "", loading: "lazy", decoding: "async", referrerpolicy: "no-referrer" });
    image.addEventListener("error", () => image.remove(), { once: true });
    image.src = link.cover;
    cover.append(image);
  }
  cover.append(n("span", { class: "dy-activity-badge" }, link.kind));
  return n("a", { class: "dy-activity", href: link.url, ...c }, cover,
    n("span", { class: "dy-activity-copy" }, n("b", {}, link.title), n("span", {}, link.desc)));
}

// Some common cards contain only plain text without emoji metadata.
let standardEmotes;
function dyPlainBody(post) {
  const missing = post.text.match(/\[[^\[\]\n]{1,16}\]/g)?.filter(key => !post.em?.[key]);
  if (post.link?.kind !== "活动" || !missing?.length) return dyRich(post.text, post.em);
  const body = n("span", {}, dyRich(post.text, post.em));
  standardEmotes ??= fetch("https://api.bilibili.com/x/emote/package?business=reply&ids=1", { credentials: "omit" })
    .then(response => response.json())
    .then(json => new Map(json.data.packages[0].emote.map(item => [item.text, item.url])))
    .catch(() => null);
  standardEmotes.then(icons => {
    if (!icons) return;
    const em = { ...post.em };
    let found = false;
    for (const key of missing) {
      if (!icons.get(key)) continue;
      em[key] = { u: icons.get(key), s: 1, t: 1 };
      found = true;
    }
    if (found) body.replaceChildren(dyRich(post.text, em));
  });
  return body;
}
function dyBody(post) {
  if (!post.pictureRefs?.length) return dyPlainBody(post);
  const body = document.createDocumentFragment();
  let cursor = 0;
  for (const ref of post.pictureRefs) {
    body.append(dyRich(post.text.slice(cursor, ref.start), post.em));
    cursor = ref.start + ref.label.length;
    const btn = n("button", { type: "button" }, ref.label);
    btn.style.cssText =
      "color:var(--accent,#00aeec);cursor:pointer;font:inherit;padding:0;background:none;border:none";
    btn.addEventListener("click", async (ev) => {
      ev.stopPropagation();
      if (!ref.pics.length) {
        btn.disabled = true;
        btn.textContent = "加载中…";
        try {
          // Nested reposts can lose their VIEW_PICTURE metadata.
          const { list } = await spaceFeed(ref.mid, "");
          const matches = list.filter(
            (item) =>
              item.orig?.id === post.orig?.id &&
              item.id !== post.id &&
              item.ts <= post.ts &&
              item.text.split("//")[0].trim() === ref.source,
          );
          const source = matches.sort((a, b) => b.ts - a.ts)[0];
          const group = source?.pictureRefs.find((r) => r.label === ref.label && r.pics.length);
          if (group) ref.pics = group.pics;
        } catch {
        } finally {
          btn.disabled = false;
          btn.textContent = ref.pics.length ? ref.label : "图片暂不可用，点击重试";
        }
      }
      if (ref.pics.length && btn.isConnected) o(ref.pics, 0, btn.getRootNode());
    });
    body.append(btn);
  }
  body.append(dyRich(post.text.slice(cursor), post.em));
  return body;
}
function dyRich(t, e) {
  let r = document.createDocumentFragment();
  if (!t) return r;
  let ks = e && Object.keys(e).length ? Object.keys(e).sort((a, b) => b.length - a.length) : [],
    rest = t;
  for (; rest; ) {
    let hit = -1,
      tok = ``;
    for (let k of ks) {
      let i = rest.indexOf(k);
      i >= 0 && (hit < 0 || i < hit) && ((hit = i), (tok = k));
    }
    if (hit < 0) {
      r.append(document.createTextNode(rest));
      break;
    }
    hit > 0 && r.append(document.createTextNode(rest.slice(0, hit)));
    let em = e[tok],
      big = tok.startsWith(`[UPOWER_`) || (em.t | 0) > 1 || em.s === 2,
      im = n(`img`, {
        class: big ? `dy-emo big` : `dy-emo`,
        src: em.u,
        alt: tok,
        title: dyEmoteName(tok),
        loading: `lazy`,
        decoding: `async`,
        referrerpolicy: `no-referrer`,
      });
    (im.addEventListener("error", () => im.replaceWith(tok), { once: true }), im.addEventListener(`click`, (ev) => {
      (ev.preventDefault(), ev.stopPropagation(), dyOpenCard(im, tok, em));
    }),
      r.append(document.createTextNode(`\u200B`), im),
      (rest = rest.slice(hit + tok.length)));
  }
  return r;
}
function dynamicKind(p) {
  if (!p.locked) return n("span", { class: "dy-kind" }, f(p));
  return n("span", { class: "dy-restricted" }, p.locked.charge ? "充电专属" : "暂不可见");
}
function lockedCard(p) {
  const { action, title, hint } = p.locked;
  const lock = a(
    '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
  );
  return n(
    "a",
    { class: "dy-locked", href: p.url, ...c },
    n("span", { class: "dy-lock-icon" }, lock),
    n("span", { class: "dy-lock-copy" }, n("strong", {}, title), n("span", {}, hint)),
    n("span", { class: "dy-lock-link" }, action, a(t.arrow)),
  );
}
function dynamicPictures(pics, ratios = []) {
  const count = Math.min(pics.length, 9);
  const columns = count === 1 ? 1 : count === 2 || count === 4 ? 2 : 3;
  const grid = n("div", { class: "dy-pics n" + columns });
  pics.slice(0, count).forEach((url, index) => {
    const link = n(
      "a",
      { href: url, "aria-label": "查看第 " + (index + 1) + " 张图", ...c },
      s(url, count === 1 ? 720 : 360),
      index === 8 && pics.length > 9 ? n("span", { class: "dy-pics-more" }, "+" + (pics.length - 9)) : null,
    );
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      expand(index, link);
    });
    grid.append(link);
  });
  // Keep the original thumbnails mounted through both transitions.
  const gallery = n("div", { class: "dy-gallery" }, grid);
  return gallery;

  function expand(index, link) {
    let turns = 0,
      ratio = 1,
      current;
    const tool = (label, path, onclick, iconOnly = false) =>
      n(
        "button",
        { type: "button", "aria-label": label, onclick },
        a('<path d="' + path + '"/>'),
        iconOnly ? null : n("span", {}, label),
      );
    const close = tool("收起", "M6 9l6 6 6-6", collapse);
    const full = tool("查看大图", "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5", () =>
      o(pics, index, viewer.getRootNode()),
    );
    const position = n("span", { class: "dy-view-count", "aria-live": "polite" });
    const bar = n(
      "div",
      { class: "dy-view-bar" },
      close,
      full,
      tool("向左旋转", "M3 5v6h6M3 11a9 9 0 1 1 2 7", () => rotate(-1), true),
      tool("向右旋转", "M21 5v6h-6m6 0a9 9 0 1 0-2 7", () => rotate(1), true),
    );
    if (pics.length > 1)
      bar.append(
        tool("上一张", "M15 6l-6 6 6 6", () => show(index - 1), true),
        position,
        tool("下一张", "M9 6l6 6-6 6", () => show(index + 1), true),
      );
    const stage = n("button", {
      type: "button",
      class: "dy-view-stage",
      "aria-label": "收起图片",
      onclick: collapse,
    });
    const frame = n("div", { class: "dy-view-frame" }, stage);
    if (pics.length > 1) {
      const controls = n("div", { class: "dy-view-controls" });
      frame.append(controls);
      for (const step of [-1, 1]) {
        const label = step < 0 ? "上一张" : "下一张";
        const arrow = tool(label, step < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6", () => show(index + step), true);
        arrow.className = "dy-view-arrow " + (step < 0 ? "prev" : "next");
        arrow.title = label + (step < 0 ? " (←)" : " (→)");
        controls.append(arrow);
      }
    }
    const viewer = n("div", { class: "dy-view" }, bar, frame);
    viewer.addEventListener("click", (event) => event.stopPropagation());
    viewer.addEventListener("keydown", (event) => {
      if (event.key === "Escape") collapse();
      else if (pics.length > 1 && event.key === "ArrowLeft") show(index - 1);
      else if (pics.length > 1 && event.key === "ArrowRight") show(index + 1);
      else return;
      event.preventDefault();
      event.stopPropagation();
    });
    let finishOpening;
    grid.inert = true;
    gallery.append(viewer);
    show(index);
    finishOpening = transition(link, true, () => {
      finishOpening = null;
    });
    close.focus({ preventScroll: true });
    reveal(viewer);

    function reveal(el) {
      if (el.getBoundingClientRect().top < 0)
        el.scrollIntoView({
          block: "start",
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    }
    function collapse() {
      if (!current) return;
      // Finish any in-flight HD swap before moving the image.
      for (const animation of current.getAnimations()) animation.finish();
      current = null;
      const target = grid.children[Math.min(index, count - 1)] ?? link;
      finishOpening?.();
      transition(target, false, () => {
        viewer.remove();
        grid.inert = false;
        target.focus({ preventScroll: true });
        reveal(grid);
      });
    }

    function transition(target, opening, done) {
      if (!stage.offsetWidth || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        done();
        return null;
      }
      // Measure the thumbnails without changing the feed height. The frame
      // is the only visible copy of the selected image in either direction.
      bar.inert = frame.inert = !opening;
      viewer.style.position = "relative";
      target.style.visibility = "hidden";
      const animations = [];
      function finish() {
        for (const animation of animations) {
          animation.onfinish = animation.oncancel = null;
          animation.cancel();
        }
        target.style.removeProperty("visibility");
        done();
      }
      const width = stage.offsetWidth, height = stage.offsetHeight;
      const scale = Math.max(target.offsetWidth / width, target.offsetHeight / height);
      if (!scale || !Number.isFinite(scale)) {
        finish();
        return null;
      }
      const dx = (width - target.offsetWidth / scale) / 2;
      const dy = (height - target.offsetHeight / scale) / 2;
      const x = target.offsetLeft - dx * scale;
      const y = target.offsetTop - frame.offsetTop - dy * scale;
      const pair = (small, large) => opening ? [small, large] : [large, small];
      const play = (element, frames, duration = 220, easing = "cubic-bezier(.25,.65,.3,1)") => {
        const animation = element.animate(frames, {
          duration, easing, fill: "both",
        });
        animations.push(animation);
        return animation;
      };
      const resize = play(viewer, { height: pair(grid.offsetHeight + "px", viewer.offsetHeight + "px") });
      if (opening) play(grid, { opacity: [1, 0] }, 220, "ease-in-out");
      else play(grid, { opacity: [0, 1] }, 180);
      play(bar, { opacity: pair(0, 1) });
      const controls = frame.querySelector(".dy-view-controls");
      if (controls) play(controls, { opacity: pair(0, 1) });
      frame.style.transformOrigin = "top left";
      play(frame, {
        transform: pair("translate(" + x + "px," + y + "px) scale(" + scale + ")", "none"),
        clipPath: pair("inset(" + dy + "px " + dx + "px round " + 12 / scale + "px)", "inset(0px 0px round 0px)"),
      });
      resize.onfinish = resize.oncancel = finish;
      return finish;
    }
    function show(next) {
      finishOpening?.();
      if (current && frame.getBoundingClientRect().top < 0) reveal(viewer);
      index = (next + pics.length) % pics.length;
      turns = 0;
      position.textContent = index + 1 + " / " + pics.length;
      const url = pics[index];
      const img = n("img", {
        alt: "动态配图 " + (index + 1),
        referrerpolicy: "no-referrer",
        decoding: "async",
      });
      current = img;
      const thumb = grid.children[index]?.querySelector("img");
      const known = ratios[index];
      ratio =
        Number.isFinite(known) && known > 0
          ? known
          : thumb?.naturalWidth
            ? thumb.naturalWidth / thumb.naturalHeight
            : 1;
      // Keep the decoded thumbnail visible while the larger image is fetched.
      const preview = thumb?.naturalWidth ? thumb.cloneNode() : null;
      if (preview) {
        img.style.opacity = "0";
        preview.loading = "eager";
        preview.decoding = "sync";
        preview.className = "dy-view-preview";
        stage.replaceChildren(preview);
      } else {
        stage.replaceChildren();
      }
      stage.append(img);
      rotate(0);
      img.onload = async () => {
        if (current !== img) return;
        try {
          await img.decode();
        } catch {
          /* A loaded image can still be painted. */
        }
        if (current !== img || !img.naturalWidth) return;
        const actual = img.naturalWidth / img.naturalHeight;
        if (Math.abs(actual / ratio - 1) > 0.003) ratio = actual;
        rotate(0);
        if (preview) {
          img.style.opacity = "";
          if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
            await img.animate({ opacity: [0, 1] }, 130).finished.catch(() => {});
          }
          preview.remove();
        }
      };
      img.onerror = () => {
        if (current !== img) return;
        img.onerror = () => {
          if (current !== img) return;
          img.remove();
          if (preview) return;
          stage.style.aspectRatio = "auto";
          stage.replaceChildren("图片加载失败，可点击查看大图");
        };
        img.src = url;
      };
      img.src = /\.gif(?:\?|$)/i.test(url) ? url : url + "@1440w.webp";
    }
    function rotate(step) {
      if (step) finishOpening?.();
      turns = (turns + step + 4) % 4;
      stage.style.aspectRatio = turns % 2 ? 1 / ratio : ratio;
      for (const img of stage.children) {
        img.style.height = (turns % 2 ? 100 / ratio : 100) + "%";
        img.style.width = (turns % 2 ? ratio * 100 : 100) + "%";
        img.style.transform = "translate(-50%, -50%) rotate(" + turns * 90 + "deg)";
      }
    }
  }
}
function u(p, m = !1, h = !1) {
  let g = [];
  if (
    (p.video &&
      g.push(
        n(
          `a`,
          { class: `dy-video`, href: `https://www.bilibili.com/video/${p.video.bvid}`, ...c },
          n(
            `span`,
            { class: `dy-vcover`, "data-bvid": p.video.bvid },
            s(p.video.cover, 480, 270),
            p.video.dur ? n(`span`, { class: `dur` }, p.video.dur) : null,
            i(p.video.bvid),
          ),
          n(
            `span`,
            { class: `dy-vbody` },
            n(`span`, { class: `dy-vtitle` }, p.video.title),
            p.video.desc ? n(`span`, { class: `dy-vdesc` }, p.video.desc) : null,
            n(`span`, { class: `dy-vmeta` }, p.video.play ? `${p.video.play} 播放` : `VIDEO`),
          ),
        ),
      ),
    p.pics.length)
  )
    g.push(dynamicPictures(p.pics, p.picRatios));
  (p.article &&
    g.push(
      n(
        `a`,
        { class: `dy-article`, href: p.article.url, ...c },
        p.article.cover ? s(p.article.cover, 320, 200) : null,
        n(`span`, {}, n(`b`, {}, p.article.title), n(`span`, {}, p.article.desc)),
      ),
    ),
    p.live &&
      g.push(
        n(
          `a`,
          { class: `dy-video dy-live`, href: p.live.url, ...c },
          n(
            `span`,
            { class: `dy-vcover` },
            s(p.live.cover, 480, 270),
            n(`span`, { class: `dy-livebadge${p.live.on ? ` on` : ``}` }, p.live.on ? `直播中` : `直播`),
          ),
          n(
            `span`,
            { class: `dy-vbody` },
            n(`span`, { class: `dy-vtitle` }, p.live.title || `开播了`),
            n(`span`, { class: `dy-vmeta` }, p.live.meta || `LIVE`),
          ),
        ),
      ),
    p.link && g.push(p.link.kind === "活动" ? dyActivity(p.link) :
        n(
          `a`,
          { class: `dy-article`, href: p.link.url, ...c },
          p.link.cover ? s(p.link.cover, 320, 200) : null,
          n(
            `span`,
            {},
            n(`b`, {}, p.link.title),
            n(`span`, {}, [p.link.kind, p.link.desc].filter(Boolean).join(` · `)),
          ),
        ),
      ),
    p.orig &&
      g.push(
        n(`div`, { class: `dy-orig` }, n(`div`, { class: `dy-orig-by` }, `@${p.orig.author}`), u(p.orig, !0)),
      ));
  let _ =
      !!p.text &&
      (p.text.length > 240 ||
        p.text.split(`
`).length > 8),
    v = p.text ? n(`p`, { class: _ ? `dy-text fold` : `dy-text` }, dyBody(p)) : null,
    y = _
      ? n(
          `button`,
          {
            type: `button`,
            class: `dy-more`,
            "aria-expanded": `false`,
            onclick: (e) => {
              e.stopPropagation();
              let t = v.classList.toggle(`fold`);
              ((y.textContent = t ? `展开全文` : `收起`), y.setAttribute(`aria-expanded`, String(!t)));
            },
          },
          `展开全文`,
        )
      : null,
    b = p.locked
      ? n("div", { class: "dy-body" }, lockedCard(p))
      : n(`div`, { class: `dy-body` }, p.title ? n(`h3`, { class: `dy-title` }, p.title) : null, v, y, ...g);
  if (m) return d(n(`div`, { class: `dy nested` }, b), p.url);
  let S = h
      ? n(
          `div`,
          { class: `dy-by` },
          n(
            `a`,
            {
              class: `dy-by-face`,
              href: `https://space.bilibili.com/${p.mid}`,
              "aria-label": `${p.author} 的个人空间`,
              ...c,
            },
            n(`img`, {
              src: p.face ? `${p.face}@80w_80h_1c.webp` : ``,
              alt: ``,
              loading: `lazy`,
              referrerpolicy: `no-referrer`,
            }),
            p.pend
              ? n(`img`, {
                  class: `dy-pend`,
                  src: p.pend,
                  alt: ``,
                  loading: `lazy`,
                  referrerpolicy: `no-referrer`,
                })
              : null,
          ),
          n(
            `div`,
            { class: `dy-by-b` },
            n(`a`, { class: `dy-by-name`, href: `https://space.bilibili.com/${p.mid}`, ...c }, p.author),
            n(`div`, { class: `dy-eyebrow` }, n(`span`, {}, p.ts ? e(p.ts) : p.time), dynamicKind(p)),
          ),
          n(`div`, { class: `dy-right` }, dyDecEl(p)),
        )
      : null,
    C = d(
      n(
        `article`,
        { class: h ? `dy with-by` : `dy` },
        p.pinned
          ? n(`div`, { class: `dy-pin` }, n(`span`, { class: `dy-pin-ic` }, a(t.arrow)), `置顶`)
          : null,
        S ??
          n(
            `div`,
            { class: `dy-eyebrow` },
            n(`span`, {}, p.ts ? e(p.ts) : p.time),
            dynamicKind(p),
            n(
              `div`,
              { class: `dy-right` },
              dyDecEl(p)
            ),
          ),
        b,
        n(
          `div`,
          { class: `dy-stat` },
          n(
            `button`,
            {
              type: `button`,
              class: `dy-act dy-repost`,
              title: `在详情页转发`,
              "aria-label": `转发${p.stat.forward ? ` ${r(p.stat.forward)}` : ``}`,
              onclick: () => window.open(p.url, `_blank`, `noopener`),
            },
            a(t.share),
            p.stat.forward ? n(`span`, {}, r(p.stat.forward)) : null,
          ),
          dynComments(p, r, e, dynamicPictures),
          dynLike(p, r),
        ),
      ),
      p.url,
    );
  return (l.set(C, p), C);
}
function d(e, t) {
  if (!t) return e;
  e.dataset.href = t;
  let n = (e) => {
    e.target.closest(`a, button, input, textarea, video`) ||
      String(getSelection() ?? ``).trim() ||
      (e.stopPropagation(), window.open(t, `_blank`, `noopener`));
  };
  return (
    e.addEventListener(`click`, n),
    e.addEventListener(`auxclick`, (e) => {
      e.button === 1 && n(e);
    }),
    e
  );
}
function f(e) {
  return e.orig
    ? `REPOST`
    : e.live
      ? `LIVE`
      : e.video
        ? `VIDEO`
        : e.article
          ? `ARTICLE`
          : e.pics.length
            ? `PHOTO`
            : `NOTE`;
}
export { l as n, u as t };
