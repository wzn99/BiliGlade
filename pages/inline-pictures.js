import { J as n, X as a } from "./chunk-CddtFuE1.js";

export const pictureStyles = `
.dy-view,.dy-pics{scroll-margin-top:90px}
.dy-view{scroll-margin-bottom:16px}
.dy-gallery{position:relative;min-width:0;overflow:clip}
.dy-gallery>.dy-pics:not(:only-child){position:absolute;inset:0 0 auto;opacity:0;pointer-events:none}
.dy-view{border-radius:14px;overflow:clip;cursor:default;container-type:inline-size}
 .dy-view-preview{object-fit:cover}

.dy-view-bar,.dy-view-stage{background:var(--chip)}
.dy-view-bar{display:flex;align-items:center;gap:2px;padding:5px 8px;color:var(--muted);font-size:13px}
.dy-view-bar button{display:flex;align-items:center;justify-content:center;gap:6px;min-width:32px;height:32px;border-radius:9px;padding:0 8px}
.dy-view-bar button:hover{background:var(--surface);color:var(--accent-text)}
.dy-view-bar svg{width:16px;height:16px}
.dy-view-bar button:nth-child(5){margin-left:auto}
.dy-view-count{font:12px var(--mono);white-space:nowrap}
.dy-view-frame{display:grid;grid-template-columns:minmax(0,1fr);isolation:isolate}
.dy-view-frame>*{grid-area:1/1}
.dy-view-controls{position:sticky;top:0;align-self:start;height:100%;max-height:100vh;display:flex;align-items:center;justify-content:space-between;pointer-events:none;z-index:1}
.dy-view-arrow{pointer-events:auto;width:min(60px,22%);height:100%;display:grid;place-items:center;padding:0;border:0;background:transparent;color:white;cursor:pointer;transition:opacity .15s}
.dy-view-arrow svg{box-sizing:border-box;width:40px;height:40px;padding:8px;border:1px solid #ffffff40;border-radius:50%;background:#10182080;box-shadow:0 2px 8px #0002;transition:background .15s}
@media(hover:hover){.dy-view-frame:not(:hover) .dy-view-arrow:not(:focus-visible),.lb-stage:not(:hover) .lb-nav:not(:focus-visible){opacity:0}}
.dy-view-arrow:hover svg,.dy-view-arrow:focus-visible svg{background:#101820ce}
.dy-view-arrow:focus-visible svg{outline:2px solid white;outline-offset:2px}
.dy-view-stage{display:block;position:relative;overflow:hidden;cursor:zoom-out;width:100%;padding:0;border:0;min-height:48px;color:var(--muted);font-size:13px;container-type:size}
.dy-view-stage img{display:block;position:absolute;top:50%;left:50%;max-width:none;height:auto;width:100%;transform:translate(-50%,-50%);object-fit:contain}
@container (max-width:390px){.dy-view-bar button span{display:none}.dy-view-bar{flex-wrap:wrap;gap:0}}
`;

export function expandPictures({ pics, ratios, grid, gallery, index, link, openFull, onClose, label = "动态配图" }) {
  const count = grid.querySelectorAll(":scope > a, :scope > img").length;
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
    openFull(index, viewer.getRootNode()),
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
  let finishOpening, finishClosing;
  grid.inert = true;
  gallery.append(viewer);
  // Reserve the sticky header, the actual toolbar (which can wrap), and a bottom gap.
  function fit() {
    const zoom = viewer.currentCSSZoom || 1;
    viewer.style.scrollMarginTop = 90 / zoom + "px";
    viewer.style.scrollMarginBottom = 16 / zoom + "px";
    stage.style.maxHeight = "calc((100dvh - 110px) / " + zoom + " - " + bar.offsetHeight + "px)";
  }
  fit();
  const sizes = new ResizeObserver(() => {
    if (!current) return;
    fit();
    if (!finishOpening) reveal(viewer);
  });
  sizes.observe(bar);
  sizes.observe(stage);
  show(index);
  finishOpening = transition(link, true, () => {
    finishOpening = null;
    if (current) reveal(viewer);
  });
  close.focus({ preventScroll: true });
  // Native comment renderers can be reused while a transition is running.
  return () => {
    sizes.disconnect();
    current = null;
    finishOpening?.();
    finishClosing?.();
    viewer.remove();
    grid.inert = false;
  };

  function reveal(el) {
    const rect = el.getBoundingClientRect();
    if (el === viewer ? rect.top < 89 || rect.bottom > innerHeight - 15 : rect.top < 0)
      el.scrollIntoView({
        block: el === viewer ? "nearest" : "start",
        inline: "nearest",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
  }
  function collapse() {
    if (!current) return;
    sizes.disconnect();
    // Finish any in-flight HD swap before moving the image.
    for (const animation of current.getAnimations()) animation.finish();
    current = null;
    const target = grid.children[Math.min(index, count - 1)] ?? link;
    finishOpening?.();
    finishClosing = transition(target, false, () => {
      viewer.remove();
      onClose?.();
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
    // The image can be narrower than the stage when a portrait fits by height.
    const aspect = turns % 2 ? 1 / ratio : ratio;
    const scale = Math.max(target.offsetWidth / Math.min(width, height * aspect),
      target.offsetHeight / Math.min(height, width / aspect));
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
    index = (next + pics.length) % pics.length;
    turns = 0;
    position.textContent = index + 1 + " / " + pics.length;
    const url = pics[index];
    const img = n("img", {
      alt: label + " " + (index + 1),
      referrerpolicy: "no-referrer",
      decoding: "async",
    });
    current = img;
    const cell = grid.children[index];
    const thumb = cell?.matches("img") ? cell : cell?.querySelector("img");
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
    const sideways = turns % 2;
    stage.style.aspectRatio = sideways ? 1 / ratio : ratio;
    const [width, height] = sideways ? ["100cqh", "100cqw"] : ["100cqw", "100cqh"];
    for (const img of stage.children) {
      img.style.width = `min(${width}, ${height} * ${ratio})`;
      img.style.height = `min(${height}, ${width} / ${ratio})`;
      img.style.transform = "translate(-50%, -50%) rotate(" + turns * 90 + "deg)";
    }
  }
}
