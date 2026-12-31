import { expandPictures, pictureStyles } from "./inline-pictures.js";

let sheet;
const styles = `
  :host([data-biliglade-expanded]) {
    display:block; position:relative; overflow:clip; max-width:720px;
    --chip:var(--m-chip,#8881); --surface:var(--m-surface,#fff);
    --muted:var(--m-muted,#666); --accent-text:var(--m-accent,#00aeec);
    --mono:ui-monospace,monospace;
  }
  #content { position:absolute; inset:0 0 auto; opacity:0; pointer-events:none; }
  :where(.dy-view button) { font:inherit; color:inherit; border:none; margin:0; padding:0; background:none; cursor:pointer; }
  .dy-view button, .dy-view img { box-sizing:border-box; }
`;

function source(value) {
  if (!value) return;
  try {
    const url = new URL(value, location.href);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.endsWith(".hdslb.com")) return;
    return "https://" + url.hostname + url.pathname.split("@")[0];
  } catch {
    return;
  }
}

function openComment(event) {
  if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  const path = event.composedPath();
  const link = path[0];
  if (link?.localName !== "img") return;
  const grid = link.parentElement;
  const gallery = grid?.getRootNode();
  const host = gallery?.host;
  if (grid?.id !== "content" || host?.localName !== "bili-comment-pictures-renderer" ||
      host.hasAttribute("data-biliglade-expanded") || !path.some(el => el.localName === "bili-comments")) return;

  const thumbs = [...grid.querySelectorAll(":scope > img")];
  const index = thumbs.indexOf(link);
  host.dispatchEvent(new Event("biliglade:comment-pictures", { composed: true }));
  const raw = host.getAttribute("data-biliglade-pictures");
  host.removeAttribute("data-biliglade-pictures");
  let items;
  try {
    items = raw ? JSON.parse(raw) : thumbs.map(img => ({ src: img.currentSrc || img.src }));
  } catch {
    return;
  }
  if (!Array.isArray(items) || items.some(item => !item)) return;
  const pics = items.map(item => source(item.src));
  // Leave warnings and unsupported formats to the original viewer.
  if (index < 0 || !pics[index] || pics.some(url => !url) || items.some(item => item.warning)) return;
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(styles + pictureStyles);
  }
  host.setAttribute("data-biliglade-expanded", "");
  gallery.adoptedStyleSheets.push(sheet);
  const observer = new MutationObserver(() => {
    // A reused comment renderer must never retain the previous comment's picture.
    const images = grid.querySelectorAll(":scope > img");
    if (grid.getRootNode() !== gallery || images.length !== thumbs.length ||
        thumbs.some((img, k) => images[k] !== img || img.src !== initial[k])) {
      dispose();
      cleanup();
    }
  });
  const initial = thumbs.map(img => img.src);
  function cleanup() {
    observer.disconnect();
    gallery.adoptedStyleSheets = gallery.adoptedStyleSheets.filter(style => style !== sheet);
    host.removeAttribute("data-biliglade-expanded");
  }
  const dispose = expandPictures({
    gallery, grid, link, index, pics, ratios: items.map(item => item.ratio), label: "评论配图",
    onClose: cleanup,
    openFull(at) {
      if (raw) host.dispatchEvent(new CustomEvent("biliglade:comment-full", { composed: true, detail: at }));
      else thumbs[at].click();
    },
  });
  observer.observe(gallery, { childList: true });
  observer.observe(grid, { subtree: true, childList: true, attributes: true, attributeFilter: ["src"] });
  event.preventDefault();
  event.stopImmediatePropagation();
}

export function installCommentPictures() {
  document.addEventListener("click", openComment, true);
}
