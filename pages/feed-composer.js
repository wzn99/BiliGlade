import { J as el, X as icon, H as icons, signedApiUrl } from "./chunk-CddtFuE1.js";
import { n as csrfToken } from "./chunk-B_kxoJ70.js";

const limit = 9;
const imageTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
const styles = `
.fd-compose{width:min(540px,calc(100vw - 32px));max-height:85dvh;margin:auto;padding:22px;border:none;border-radius:22px;background:var(--surface);color:var(--ink);box-shadow:var(--ring),var(--sh-lg);font:14px/1.5 var(--sans);overscroll-behavior:contain}
.fd-compose::backdrop{background:#11131852;backdrop-filter:blur(4px)}
.fd-compose header,.fd-compose footer,.fd-compose .fc-add{display:flex;align-items:center;gap:10px}
.fd-compose h2{font:600 19px/1.4 var(--serif);margin:0 auto 0 0}
.fd-compose textarea{display:block;width:100%;min-height:136px;max-height:40dvh;resize:vertical;background:transparent;border:0;outline:none;color:inherit;margin:18px 0 12px;padding:0;font:16px/1.7 var(--sans)}
.fd-compose textarea::placeholder,.fd-compose output{color:var(--faint)}
.fd-compose button{display:inline-flex;align-items:center;justify-content:center;border-radius:99px}
.fd-compose button:disabled{opacity:.42;cursor:default}
.fd-compose .fc-close{width:30px;height:30px;background:var(--chip)}
.fd-compose .fc-close svg{width:16px;height:16px}
.fd-compose footer{border-top:1px solid var(--line);padding-top:16px}
.fd-compose .fc-add{gap:6px;height:36px;color:var(--muted)}
.fd-compose .fc-add:hover{color:var(--ink)}
.fd-compose output{margin-left:auto;font:12px var(--mono)}
.fd-compose .fc-send{background:var(--ink);color:var(--canvas);font-weight:600;padding:0 22px;height:36px}
.fd-compose .fc-pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:8px;margin-bottom:16px}
.fd-compose .fc-pics:empty,.fd-compose .fc-note:empty{display:none}
.fd-compose .fc-pics div{position:relative}
.fd-compose .fc-pics img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px}
.fd-compose .fc-pics button{width:23px;height:23px;position:absolute;right:4px;top:4px;background:#111a;color:white}
.fd-compose .fc-pics svg{width:14px;height:14px}
.fd-compose .fc-note{margin:0 0 12px;color:var(--muted);overflow-wrap:anywhere}
.fd-compose .fc-note[data-error],.fd-compose output[data-error]{color:#e45050}
.fc-success{position:fixed;inset:auto auto 48px 50%;transform:translateX(-50%);background:var(--ink);color:var(--canvas);z-index:1000;border-radius:99px;padding:10px 20px;box-shadow:var(--sh-md)}
`;

async function post(url, body, headers) {
  const response = await fetch(url, {
    method: "POST",
    credentials: "include",
    headers,
    body,
    signal: AbortSignal.timeout(60000),
  });
  if (!response.ok) throw Error(`请求失败（${response.status}）`);
  const result = await response.json();
  if (result.code === -101) throw Error("请先登录 B 站再发布");
  if (result.code !== 0) throw Error(result.message || `发布失败（${result.code}）`);
  return result.data;
}

async function upload(file, csrf) {
  const body = new FormData();
  body.append("file_up", file);
  body.append("biz", "new_dyn");
  body.append("category", "daily");
  body.append("csrf", csrf);
  body.append("csrf_token", csrf);
  const image = await post("https://api.bilibili.com/x/dynamic/feed/draw/upload_bfs", body);
  if (!image?.image_url || !image.image_width || !image.image_height)
    throw Error("图片上传失败，请重新选择图片");
  return { img_src: image.image_url, img_width: image.image_width, img_height: image.image_height };
}

export function createComposer(app, onPublished) {
  const images = [];
  let busy = false;
  const close = el(
    "button",
    { class: "fc-close", type: "button", "aria-label": "关闭", onclick: () => dialog.close() },
    icon(icons.close),
  );
  const input = el("textarea", {
    placeholder: "分享这一刻的想法…",
    "aria-label": "动态内容",
    autofocus: true,
  });
  const picker = el("input", { type: "file", accept: imageTypes.join(","), multiple: true, hidden: true });
  const add = el(
    "button",
    { class: "fc-add", type: "button", onclick: () => picker.click() },
    icon(
      '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 6"/>',
    ),
    "图片",
  );
  const gallery = el("div", { class: "fc-pics" });
  const count = el("output", { "aria-label": "字数" });
  const note = el("div", { class: "fc-note", role: "status" });
  const send = el("button", { class: "fc-send", type: "button", onclick: publish }, "发布");
  const dialog = el(
    "dialog",
    { class: "fd-compose", "aria-labelledby": "fc-title" },
    el("header", {}, el("h2", { id: "fc-title" }, "发动态"), close),
    input,
    picker,
    gallery,
    note,
    el("footer", {}, add, count, send),
  );
  app.append(el("style", {}, styles), dialog);

  function message(text, error = false) {
    note.toggleAttribute("data-error", error);
    note.textContent = text;
  }
  function sync() {
    const length = Array.from(input.value).length;
    count.textContent = `${length} / 1000`;
    count.toggleAttribute("data-error", length > 1000);
    send.disabled = busy || length > 1000 || (!input.value.trim() && !images.length);
    send.textContent = busy ? "发布中…" : "发布";
    input.readOnly = close.disabled = picker.disabled = busy;
    add.disabled = busy || images.length >= limit;
    for (const button of gallery.querySelectorAll("button")) button.disabled = busy;
  }
  function remove(item) {
    images.splice(images.indexOf(item), 1);
    URL.revokeObjectURL(item.url);
    item.tile.remove();
  }
  function attach(files) {
    if (busy) return;
    message("");
    for (const file of files) {
      if (images.length >= limit) {
        message("最多添加 9 张图片", true);
        break;
      }
      if (!imageTypes.includes(file.type)) {
        message("请选择 JPG、PNG、GIF 或 WebP 图片", true);
        continue;
      }
      const item = { file, url: URL.createObjectURL(file) };
      item.tile = el(
        "div",
        {},
        el("img", { src: item.url, alt: file.name }),
        el(
          "button",
          {
            type: "button",
            "aria-label": "移除 " + file.name,
            onclick: () => {
              remove(item);
              message("");
              sync();
            },
          },
          icon(icons.close),
        ),
      );
      images.push(item);
      gallery.append(item.tile);
    }
    sync();
  }
  async function publish() {
    if (send.disabled || busy) return;
    const csrf = csrfToken();
    if (!csrf) return message("请先登录 B 站再发布", true);
    busy = true;
    sync();
    try {
      const pics = [];
      for (const { file } of images) {
        message(`正在上传图片 ${pics.length + 1} / ${images.length}`);
        pics.push(await upload(file, csrf));
      }
      message("");
      const text = input.value.trim();
      const dyn_req = {
        scene: pics.length ? 2 : 1,
        content: { contents: text ? [{ type: 1, raw_text: text, biz_id: "" }] : [] },
        meta: { app_meta: { from: "create.dynamic.web", mobi_app: "web" } },
        ...(pics.length ? { pics } : {}),
      };
      const url = await signedApiUrl("/x/dynamic/feed/create/dyn", { csrf });
      await post(url, JSON.stringify({ dyn_req }), { "Content-Type": "application/json" });
    } catch (error) {
      message(
        ["TypeError", "TimeoutError", "SyntaxError"].includes(error.name)
          ? "网络异常，请先检查动态是否已发布，再决定是否重试。"
          : error.message,
        true,
      );
      return;
    } finally {
      busy = false;
      sync();
    }
    input.value = "";
    images.slice().forEach(remove);
    dialog.close();
    const toast = el("div", { class: "fc-success", role: "status" }, "动态已发布");
    app.append(toast);
    setTimeout(() => toast.remove(), 2400);
    onPublished();
  }
  picker.onchange = () => {
    attach(picker.files);
    picker.value = "";
  };
  input.oninput = sync;
  input.onpaste = (event) => {
    if (!event.clipboardData?.files.length) return;
    event.preventDefault();
    attach(event.clipboardData.files);
  };
  dialog.oncancel = (event) => {
    if (busy) event.preventDefault();
  };
  dialog.onkeydown = (event) => event.stopPropagation();
  return {
    open() {
      sync();
      dialog.showModal();
      input.focus();
    },
  };
}
