/* ============================================================================
   BiliGlade · 动态评论内联展开
   ----------------------------------------------------------------------------
   动态卡片底部的「评论 N」原本是一条跳去详情页的链接。这里改成按钮：
   点一下在卡片里直接展开前几条评论，再点收起，不用离开动态流。

   评论接口（按 basic.comment_type / basic.comment_id_str 取）：
     新版 GET /x/v2/reply/wbi/main?type=&oid=&mode=3&pagination_str=...
   ========================================================================== */

import { It as post, J as el, Pt as wbiGet, H as ICONS, X as svg } from "./chunk-CddtFuE1.js";

const API = "https://api.bilibili.com";
const MAX_ROWS = 6;

function plain(path, params) {
  const query = new URLSearchParams(Object.entries(params).map(([k, v]) => [k, String(v)]));
  return fetch(`${API}${path}?${query}`, { credentials: "include" })
    .then((res) => res.json())
    .then((data) => {
      if (data?.code !== 0) throw Error(data?.message || `code ${data?.code}`);
      return data.data;
    });
}

/** 两种返回结构的字段基本一致，统一成一种 */
function normalize(data, nested = false) {
  const replies = Array.isArray(data?.replies) ? data.replies : [];
  return replies
    .filter((row) => row && !row.invisible)
    .map((row) => ({
      pics: picturesOf(row.content),
      preview: nested ? [] : normalize(row, true),
      id: String(row.rpid_str || row.rpid || ""),
      parent: String(row.parent_str || row.parent || "0"),
      name: row.member?.uname ?? "匿名用户",
      face: row.member?.avatar ?? "",
      text: row.content?.message ?? "",
      emotes: row.content?.emote || null,
      pendant: row.member?.pendant?.image_enhance || row.member?.pendant?.image || "",
      time: Number(row.ctime) || 0,
      like: Number(row.like) || 0,
      liked: Number(row.action) === 1,
      rcount: Number(row.rcount) || 0,
    }));
}

async function fetchComments(item) {
  const base = { type: item.cmtType, oid: item.cmtOid };
  const data = await wbiGet("/x/v2/reply/wbi/main", {
    ...base,
    mode: 3,
    plat: 1,
    web_location: 1315875,
    seek_rpid: "",
    pagination_str: JSON.stringify({ offset: "" }),
  });
  // 与详情页默认最热列表一致，置顶有时也会出现在 replies 中。
  const pinned = data.top_replies?.length
    ? data.top_replies
    : [data.top?.admin, data.top?.upper, data.top?.vote];
  const seen = new Set();
  return normalize({ replies: [...pinned, ...(data.replies || [])] }).filter(({ id }) => {
    if (seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}

/** 把 [doge] 这类表情转义换成图片，其余按纯文本插入 */
function contentNodes(text, emotes) {
  const frag = document.createDocumentFragment();
  if (!text) return frag;
  const tokens = emotes ? Object.keys(emotes).sort((a, b) => b.length - a.length) : [];
  let rest = text;
  while (rest) {
    let hit = -1;
    let token = "";
    for (const key of tokens) {
      const index = rest.indexOf(key);
      if (index >= 0 && (hit < 0 || index < hit)) {
        hit = index;
        token = key;
      }
    }
    if (hit < 0) {
      frag.append(document.createTextNode(rest));
      break;
    }
    if (hit > 0) frag.append(document.createTextNode(rest.slice(0, hit)));
    const image = document.createElement("img");
    const meta = emotes[token]?.meta;
    const big = meta?.size === 2 || token.startsWith("[UPOWER_");
    image.className = big ? "dy-cmt-emo big" : "dy-cmt-emo";
    image.src = emotes[token]?.url ?? "";
    image.alt = token;
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";
    frag.append(image);
    rest = rest.slice(hit + token.length);
  }
  return frag;
}

function picturesOf(content) {
  if (!Array.isArray(content?.pictures)) return [];
  return content.pictures.flatMap(pic => {
    try {
      if (typeof pic?.img_src !== "string") return [];
      const url = new URL(pic.img_src.replace(/^\/\//, "https://"));
      if (!/^https?:$/.test(url.protocol) || !/(^|\.)(hdslb|bilibili)\.com$/i.test(url.hostname)) return [];
      url.protocol = "https:";
      return [{ url: url.href, ratio: Number(pic.img_width) / Number(pic.img_height) }];
    } catch { return []; }
  });
}

function commentActions(row, item, meta, body, root, onReply) {
  const params = { type: item.cmtType, oid: item.cmtOid, plat: 1 };
  const notice = el("div", { class: "dy-cmt-notice", role: "status" });
  const count = el("span");
  const like = el("button", { type: "button", class: "dy-cmt-like" }, svg(ICONS.thumb), count);
  const reply = el("button", { type: "button", class: "dy-cmt-reply", "aria-expanded": "false" }, "回复");
  meta.append(like, reply);
  body.append(meta, notice);

  function renderLike() {
    like.title = row.liked ? "取消点赞" : "点赞";
    like.setAttribute("aria-label", like.title + " · " + row.like);
    like.setAttribute("aria-pressed", String(row.liked));
    count.textContent = row.like || "点赞";
  }
  function loggedIn() {
    notice.textContent = "";
    if (/(?:^|;\s*)bili_jct=[^;]+/.test(document.cookie)) return true;
    notice.textContent = "请先登录 B 站";
    return false;
  }
  renderLike();
  like.onclick = async () => {
    if (like.disabled || !loggedIn()) return;
    const next = !row.liked;
    like.disabled = true;
    try {
      await post("/x/v2/reply/action", { ...params, rpid: row.id, action: next ? 1 : 0 });
      row.liked = next;
      row.like = Math.max(0, row.like + (next ? 1 : -1));
      renderLike();
    } catch (err) {
      notice.textContent = err?.message || "点赞失败，请重试";
    } finally {
      like.disabled = false;
    }
  };

  const input = el("textarea", { rows: 2, placeholder: "回复 @" + row.name, "aria-label": "回复 " + row.name });
  const cancel = el("button", { type: "button" }, "取消");
  const send = el("button", { type: "button", class: "dy-cmt-send" }, "发送");
  const editor = el("div", { class: "dy-cmt-editor" }, input, cancel, send);
  function close() {
    editor.remove();
    reply.setAttribute("aria-expanded", "false");
    reply.focus({ preventScroll: true });
  }
  cancel.onclick = close;
  reply.onclick = () => {
    if (editor.parentNode) return close();
    if (!loggedIn()) return;
    notice.after(editor);
    input.focus();
    reply.setAttribute("aria-expanded", "true");
  };
  input.oninput = () => { send.disabled = !input.value.trim(); };
  input.oninput();
  send.onclick = async () => {
    const text = input.value.trim();
    if (send.disabled || !text || !loggedIn()) return;
    send.disabled = cancel.disabled = reply.disabled = input.readOnly = true;
    send.textContent = "发送中…";
    try {
      const data = await post("/x/v2/reply/add", {
        ...params, root: root.id, parent: row.id,
        message: root === row ? text : "回复 @" + row.name + " :" + text,
      });
      input.value = "";
      close();
      notice.textContent = data?.success_toast || "回复已提交";
      if (data?.reply) {
        const [posted] = normalize({ replies: [data.reply] }, true);
        if (posted?.id) {
          item.replyAdded();
          posted.parent = row.id;
          onReply(posted);
        }
      }
    } catch (err) {
      notice.textContent = err?.message || "回复失败，请重试";
    } finally {
      cancel.disabled = reply.disabled = input.readOnly = false;
      send.textContent = "发送";
      input.oninput();
    }
  };
}

// Keep API order in the DOM so the flat view can be restored without losing drafts.
function arrangeReplies(rows, nodes, rootId) {
  const ids = new Set(rows.map(row => row.id));
  const authors = new Map(), children = new Map();
  for (const row of rows) {
    let parent = row.parent;
    if (!parent || parent === "0" || parent === rootId) {
      const name = /^回复\s*@(.+?)\s*[:：]/.exec(row.text)?.[1].trim();
      parent = authors.get(name);
    }
    if (!ids.has(parent) || row.id === parent) parent = null;
    if (!children.has(parent)) children.set(parent, []);
    children.get(parent).push(row.id);
    authors.set(row.name, row.id);
  }
  const seen = new Set();
  function visit(id, depth = 0) {
    if (seen.has(id)) return;
    const node = nodes.get(id);
    node.style.setProperty("--reply-order", seen.size);
    seen.add(id);
    if (depth) {
      node.dataset.depth = String(depth);
      node.style.setProperty("--depth", depth);
    } else {
      delete node.dataset.depth;
      node.style.removeProperty("--depth");
    }
    for (const child of children.get(id) || []) visit(child, Math.min(3, depth + 1));
  }
  for (const id of children.get(null) || []) visit(id);
  for (const id of ids) visit(id); // Preserve replies even if parent links form a cycle.
}

function thread(row, item, ago) {
  const wrap = el("div", { class: "dy-thread" });
  const list = el("ul", { class: "dy-cmts-list" });
  const toggle = el("button", { type: "button", class: "dy-cmt-sub" });
  const more = el("button", { type: "button", class: "dy-cmt-sub" });
  const replies = new Map();
  const nodes = new Map();
  const submitted = new Map();
  let preview = row.preview[0];
  let page = 1, expanded = false, busy = false, done = false, failed = false;
  let total = Math.max(row.rcount, row.preview.length);
  function render() {
    const shown = expanded && replies.size
      ? [...new Map([...replies, ...submitted]).values()]
      : preview ? [preview] : [];
    list.replaceChildren(...shown.map(reply => {
      if (!nodes.has(reply.id)) nodes.set(reply.id, rowEl(reply, ago, item, row, add));
      return nodes.get(reply.id);
    }));
    arrangeReplies(shown, nodes, row.id);
    toggle.textContent = expanded ? "收起回复" : "共 " + total + " 条回复，点击查看";
    toggle.setAttribute("aria-expanded", String(expanded));
    more.textContent = busy ? "正在加载回复…" : failed ? "加载失败，点击重试" : "查看更多回复";
    more.disabled = busy;
    wrap.replaceChildren();
    if (!total) return;
    if (shown.length) wrap.append(list);
    if (total > 1 || !preview) {
      if (expanded && !done) wrap.append(more);
      wrap.append(toggle);
    }
  }
  function add(reply) {
    if (submitted.has(reply.id)) return;
    submitted.set(reply.id, reply);
    total++;
    if (!expanded) preview = reply;
    render();
  }
  async function load() {
    if (busy || done) return;
    busy = true;
    render();
    try {
      const params = { type: item.cmtType, oid: item.cmtOid, root: row.id, pn: page, ps: 10, plat: 1, web_location: 1315875 };
      const data = await plain("/x/v2/reply/reply", params);
      if (!Array.isArray(data?.replies) || !data.replies.length) throw Error("empty");
      const before = replies.size;
      for (const reply of normalize(data, true)) replies.set(reply.id, reply);
      if (!replies.size) throw Error("empty");
      const size = Number(data.page?.size) || params.ps;
      done = replies.size === before || page * size >= (Number(data.page?.count) || total);
      page++;
      failed = false;
    } catch {
      failed = true;
    } finally {
      busy = false;
      render();
    }
  }
  toggle.onclick = () => {
    expanded = !expanded;
    if (expanded && !replies.size && !busy) {
      if (row.preview.length >= total) {
        for (const reply of row.preview) replies.set(reply.id, reply);
        done = true;
      } else return load();
    }
    render();
  };
  more.onclick = load;
  render();
  return { wrap, add };
}

function rowEl(row, ago, item, root = null, onReply = null) {
  const li = document.createElement("li");
  li.className = "dy-cmt-row";

  if (row.face) {
    const wrap = document.createElement("span");
    wrap.className = "dy-cmt-face-w";
    const face = document.createElement("img");
    face.className = "dy-cmt-face";
    face.src = `${row.face}@64w_64h_1c.webp`;
    face.alt = "";
    face.loading = "lazy";
    face.referrerPolicy = "no-referrer";
    wrap.append(face);
    if (row.pendant) {
      const pend = document.createElement("img");
      pend.className = "dy-cmt-pend";
      pend.src = row.pendant;
      pend.alt = "";
      pend.loading = "lazy";
      pend.referrerPolicy = "no-referrer";
      wrap.append(pend);
    }
    li.append(wrap);
  }

  const body = document.createElement("div");
  body.className = "dy-cmt-b";

  const head = document.createElement("div");
  head.className = "dy-cmt-h";
  const name = document.createElement("b");
  name.textContent = row.name;
  head.append(name);
  const meta = el("div", { class: "dy-cmt-meta" });
  if (row.time) {
    const time = document.createElement("span");
    time.className = "dy-cmt-time";
    let label = "";
    try {
      label = ago ? ago(row.time) : "";
    } catch {
      label = "";
    }
    time.textContent = label || new Date(row.time * 1000).toLocaleDateString();
    meta.append(time);
  }
  body.append(head);

  const text = document.createElement("p");
  text.className = "dy-cmt-t";
  text.append(contentNodes(row.text, row.emotes));
  if (row.text) body.append(text);
  if (row.pics.length) {
    const gallery = item.renderPictures(
      row.pics.map(pic => pic.url),
      row.pics.map(pic => pic.ratio),
    );
    body.append(el("div", { class: "dy-cmt-pics" }, gallery));
  }
  const children = !root && row.id ? thread(row, item, ago) : null;
  if (row.id) commentActions(row, item, meta, body, root || row, onReply || children.add);
  else body.append(meta);
  if (children) body.append(children.wrap);

  li.append(body);
  return li;
}

function panelEl(item, ago, list) {
  const panel = document.createElement("div");
  panel.className = "dy-cmts";

  if (!list.length) {
    panel.dataset.state = "empty";
    const empty = document.createElement("p");
    empty.className = "dy-cmts-note";
    empty.textContent = "还没有评论";
    panel.append(empty);
  } else {
    const ul = document.createElement("ul");
    ul.className = "dy-cmts-list";
    list.slice(0, MAX_ROWS).forEach((row) => ul.append(rowEl(row, ago, item)));
    panel.append(ul);
  }

  if (item.url) {
    const foot = document.createElement("a");
    foot.className = "dy-cmts-link";
    foot.href = `${item.url}#comment`;
    foot.target = "_blank";
    foot.rel = "noopener";
    foot.textContent = "查看更多评论";
    panel.append(foot);
  }

  return guard(panel);
}

/** 卡片本身是「点哪都跳详情」，评论区里的点击不要带出去 */
function guard(node) {
  for (const type of ["click", "auxclick"]) {
    node.addEventListener(type, (event) => event.stopPropagation());
  }
  return node;
}

/**
 * 把一条动态的「评论 N」换成可展开评论的按钮。
 * @param {object} item 动态数据（需要 stat.comment / cmtType / cmtOid / url）
 * @param {(n: number) => string} fmt 数字格式化
 * @param {(ts: number) => string} ago 相对时间格式化
 * @param {Function} renderPictures 动态与评论共用的图片查看器
 */
export function comments(item, fmt, ago, renderPictures) {
  const stat = item?.stat ?? {};
  const count = Number(stat.comment) || 0;

  // 没有评论坐标就退回原来的链接
  if (!item?.cmtType || !item?.cmtOid || !item?.url) {
    const link = document.createElement("a");
    link.className = "dy-cmt";
    link.href = `${item?.url ?? "#"}#comment`;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = "查看评论";
    const num = document.createElement("span");
    num.className = "dy-n";
    num.textContent = count ? fmt(count) : "";
    num.hidden = !count;
    link.append(svg(ICONS.comment), num);
    link.setAttribute("aria-label", `评论${count ? ` ${fmt(count)}` : ""}`);
    return link;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "dy-act dy-cmt-btn";
  const number = document.createElement("span");
  number.className = "dy-n";
  number.textContent = count ? fmt(count) : "";
  number.hidden = !count;
  button.append(svg(ICONS.comment), number);
  button.setAttribute("aria-expanded", "false");
  button.title = "展开评论";
  button.setAttribute("aria-label", `展开评论${count ? ` ${fmt(count)}` : ""}`);

  function replyAdded() {
    stat.comment = (Number(stat.comment) || 0) + 1;
    number.textContent = fmt(stat.comment);
    number.hidden = false;
    button.setAttribute("aria-label", button.title + " " + number.textContent);
  }

  let panel = null;

  const collapse = () => {
    panel?.remove();
    panel = null;
    button.setAttribute("aria-expanded", "false");
    button.title = "展开评论";
    button.setAttribute("aria-label", (button.title + " " + number.textContent).trim());
  };

  button.addEventListener("click", async (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (panel) {
      collapse();
      return;
    }

    const card = button.closest(".dy");
    const statRow = button.closest(".dy-stat");
    if (!card || !statRow) return;

    panel = document.createElement("div");
    panel.className = "dy-cmts";
    panel.dataset.state = "loading";
    const loadingNote = document.createElement("p");
    loadingNote.className = "dy-cmts-note";
    loadingNote.textContent = "正在加载评论…";
    panel.append(loadingNote);
    guard(panel);
    statRow.insertAdjacentElement("afterend", panel);

    button.setAttribute("aria-expanded", "true");
    button.title = "收起评论";
    button.setAttribute("aria-label", (button.title + " " + number.textContent).trim());

    const pending = panel;
    try {
      const list = await fetchComments(item);
      if (panel !== pending) return; // 加载期间被收起了
      const fresh = panelEl({ ...item, renderPictures, replyAdded }, ago, list);
      panel.replaceWith(fresh);
      panel = fresh;
    } catch (err) {
      if (panel !== pending) return;
      const failed = document.createElement("div");
      failed.className = "dy-cmts";
      const note = document.createElement("p");
      note.className = "dy-cmts-note";
      note.textContent = `评论加载失败：${err?.message ?? "网络错误"}`;
      failed.append(note);
      if (item.url) {
        const link = document.createElement("a");
        link.className = "dy-cmts-link";
        link.href = `${item.url}#comment`;
        link.target = "_blank";
        link.rel = "noopener";
        link.textContent = "查看更多评论";
        failed.append(link);
      }
      guard(failed);
      panel.replaceWith(failed);
      panel = failed;
    }
  });

  return button;
}
