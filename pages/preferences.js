import { withExtension } from "./extension-context.js";

// Preserve the original synced value independently of summary imports and saves.
export function commentInfoSwitch(makeSwitch, notify) {
  let current = true,
    revision = 0;
  const button = makeSwitch(current, "评论区信息增强", async (value) => {
    button.disabled = true;
    try {
      await withExtension(() => chrome.storage.sync.set({ commentInfoEnabled: value }));
    } catch {
      render(current);
      notify("评论区设置保存失败，请重试");
    } finally {
      button.disabled = false;
    }
  });
  function render(value) {
    current = value !== false;
    button.setAttribute("aria-checked", String(current));
  }
  button.disabled = true;
  withExtension(async () => {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "sync" || !changes.commentInfoEnabled) return;
      revision++;
      render(changes.commentInfoEnabled.newValue);
    });
    const values = await chrome.storage.sync.get("commentInfoEnabled");
    if (!revision) render(values.commentInfoEnabled);
    button.disabled = false;
  }).catch(() => notify("评论区设置读取失败，请刷新页面"));
  return button;
}

function mountSummary(host) {
  if (host.childElementCount) return;
  const frame = document.createElement("iframe");
  frame.title = "视频总结配置";
  frame.style.cssText = "display:block;width:100%;border:0;height:80px";
  const status = document.createElement("small");
  status.textContent = "正在加载配置…";
  const fail = () => {
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "配置加载失败，点击重试";
    retry.onclick = () => {
      host.replaceChildren();
      mountSummary(host);
    };
    host.replaceChildren(retry);
  };
  const timeout = setTimeout(fail, 12000);
  frame.onload = () =>
    withExtension(async () => {
      const ticket = await chrome.runtime.sendMessage({ biliglade: "options-ticket" });
      if (!ticket || !frame.isConnected) return;
      // Keep the ticket out of the page DOM. Only dimensions travel back.
      const channel = new MessageChannel();
      channel.port1.onmessage = ({ data }) => {
        if (!Number.isFinite(data) || data <= 0) return;
        clearTimeout(timeout);
        status.remove();
        frame.style.height = Math.min(20000, Math.ceil(data) + 2) + "px";
      };
      frame.contentWindow.postMessage({ ticket }, chrome.runtime.getURL("").slice(0, -1), [channel.port2]);
    }).catch(() => {
      clearTimeout(timeout);
      fail();
    });
  withExtension(() => {
    frame.src = chrome.runtime.getURL("summary/options.html#embedded");
    host.append(status, frame);
  }).catch(() => {
    clearTimeout(timeout);
    fail();
  });
}

// Keep each original control mounted so edits, focus and upload state survive navigation.
export function organizePreferences(body) {
  const sheet = body.closest(".sheet");
  sheet.classList.add("mg-settings");
  const make = (tag, name, text) => {
    const el = document.createElement(tag);
    el.className = name;
    if (text) el.textContent = text;
    return el;
  };
  const layout = make("div", "mg-layout");
  const nav = make("nav", "mg-nav");
  nav.setAttribute("aria-label", "设置分类");
  const search = make("label", "mg-search");
  const input = make("input", "mg-query");
  input.type = "search";
  input.placeholder = "搜索设置，如弹幕、壁纸、API";
  input.setAttribute("aria-label", "搜索设置");
  input.autocomplete = "off";
  search.append(input);
  sheet.querySelector(".sheet-x").before(search);
  body.before(layout);
  layout.append(nav, body);
  const empty = make("div", "mg-empty", "没有找到匹配的设置，试试更短的关键词");
  empty.setAttribute("role", "status");
  body.append(empty);
  const aliases = {
    明暗: "深色 浅色 黑夜 夜间 亮色 暗色 日间 深浅 主题",
    配置助手: "ai 大模型 api key 密钥 token deepseek 字幕 转写 问答 联网 字号 时间线 音频 右栏",
    顶栏入口: "导航栏 顶部 图标 头像 投稿 消息 历史记录 收藏 稍后再看",
    内容缩放: "字号 字体大小 比例 放大",
    备份与迁移: "导入 导出 恢复 JSON",
    "视频 CDN 节点": "加速 卡顿 换源 播放速度",
    随机范围: "壁纸 轮换",
    我的图片: "壁纸 图库 本地 自定义 上传",
    正文字体: "字号 字型",
    评论区信息增强: "评论 性别 IP属地 地区",
    "屏蔽推荐视频": "隐藏推荐 相关推荐 关闭推荐 右侧栏",
    屏蔽弹幕列表: "隐藏弹幕 关闭弹幕",
    视频卡片: "封面 简介 信息 作者 播放量 弹幕 时长 推荐理由",
    播放布局: "全屏 宽屏",
    模式: "壁纸 关闭背景",
  };
  const norm = (text) => text.normalize("NFKC").toLowerCase().replace(/\s+/g, "");
  const currentPage = /\/(video|list|bangumi\/play|cheese\/play|festival)\//.test(location.pathname)
    ? "播放页"
    : location.hostname === "t.bilibili.com"
      ? "首页与关注"
      : "外观";
  let active = currentPage;
  const layer = sheet.closest(".sheet-layer");
  const positionKey = "biliglade:preferences-position";
  let top = 0,
    revision = 0,
    restoring = false;
  function savePosition() {
    if (restoring || input.value.trim()) return;
    top = body.scrollTop;
    const position = { category: active, top };
    withExtension(() => chrome.storage.local.set({ [positionKey]: position })).catch(() => {});
  }
  function restoreScroll() {
    if (!restoring) return;
    body.scrollTop = top;
    if (body.scrollTop + 1 >= top) {
      restoring = false;
      resize.disconnect();
    }
  }
  // The image library and embedded summary can grow after the sheet opens.
  const resize = new ResizeObserver(restoreScroll);
  function cancelRestore() {
    revision++;
    restoring = false;
    resize.disconnect();
  }
  const sections = [...body.querySelectorAll(":scope > .group")].map((group) => {
    const title = group.querySelector("h3").textContent;
    const button = make("button", "mg-category", title);
    button.type = "button";
    button.onclick = () => {
      cancelRestore();
      if (active === title && !input.value) return;
      active = title;
      input.value = "";
      top = 0;
      render();
      savePosition();
    };
    nav.append(button);
    const entries = [...group.children].slice(1).map((node) => {
      const disclosure = node.querySelector(":scope > .sd-head");
      const label = node.querySelector(".sd-t,.row-label span")?.textContent || "";
      const labels = [...node.querySelectorAll(".row-label,.sd-note")].map((el) => el.textContent);
      const extra = [...node.querySelectorAll(".row-label span")].map((el) => aliases[el.textContent] || "");
      const index = norm([title, label, aliases[label], ...labels, ...extra].join(" "));
      return { node, disclosure, index, expanded: null };
    });
    return { title, group, button, entries };
  });
  if (!sections.some((s) => s.title === active)) active = sections[0].title;
  function render() {
    const terms = input.value.trim().split(/\s+/).map(norm).filter(Boolean);
    let any = false;
    for (const { title, group, button, entries } of sections) {
      const selected = !terms.length && title === active;
      button.setAttribute("aria-current", String(selected));
      let visible = false;
      for (const entry of entries) {
        const { node, disclosure, index } = entry;
        const match = selected || (terms.length && terms.every((term) => index.includes(term)));
        node.classList.toggle("mg-filtered", !match);
        if (match && !node.hidden) {
          visible = true;
          const host = node.querySelector(".mg-summary-host");
          if (host) mountSummary(host);
        }
        if (!disclosure) continue;
        if (terms.length && entry.expanded === null) entry.expanded = node.hasAttribute("data-open");
        if (terms.length && match && !node.hasAttribute("data-open")) disclosure.click();
        if (!terms.length && entry.expanded !== null) {
          if (entry.expanded !== node.hasAttribute("data-open")) disclosure.click();
          entry.expanded = null;
        }
      }
      if (group.hidden === visible) group.hidden = !visible;
      any ||= visible;
    }
    empty.hidden = any;
    body.scrollTop = terms.length ? 0 : top;
  }
  input.addEventListener("input", () => {
    cancelRestore();
    render();
  });
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    body.addEventListener(event, cancelRestore, { passive: true });
  }
  body.addEventListener("scrollend", () => {
    if (layer.dataset.open === "true") savePosition();
  });
  layer.addEventListener("biliglade:sheet", () => {
    if (layer.dataset.open === "false") {
      savePosition();
      cancelRestore();
    }
  });
  window.addEventListener("pagehide", () => {
    if (layer.dataset.open === "true") savePosition();
  });
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "Escape" && input.value) {
      event.preventDefault();
      event.stopPropagation();
      input.value = "";
      render();
    }
  });
  // Respect background mode visibility while a search is active.
  new MutationObserver((records) => {
    if (input.value && records.some((r) => r.target.matches(".block,.sd"))) render();
  }).observe(body.querySelector(".swatches").closest(".group"), {
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden"],
  });
  async function reset() {
    cancelRestore();
    const request = revision;
    input.value = "";
    restoring = true;
    const saved = await withExtension(() => chrome.storage.local.get(positionKey)).catch(() => null);
    if (request !== revision) return;
    const position = saved?.[positionKey];
    const selectedSection = sections.find((s) => s.title === position?.category);
    if (selectedSection) {
      active = selectedSection.title;
      top = Number.isFinite(position.top) ? Math.max(0, position.top) : 0;
    }
    render();
    restoring = top > 0;
    if (restoring) {
      resize.observe(sections.find((s) => s.title === active).group);
      restoreScroll();
    }
    const selected = nav.querySelector('[aria-current="true"]');
    if (selected) {
      nav.scrollTop = Math.max(0, selected.offsetTop - nav.offsetTop - 60);
      nav.scrollLeft = Math.max(0, selected.offsetLeft - nav.offsetLeft - 24);
    }
  }
  reset();
  return reset;
}
