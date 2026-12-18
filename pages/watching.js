const play = "https://www.bilibili.com/bangumi/play/";
const login = "https://passport.bilibili.com/login";
const pageSize = 20;
const id = (value) => (/^[1-9]\d*$/.test(String(value)) ? String(value) : "");

function episodeUrl(ep, seconds) {
  const time = Math.floor(Number(seconds));
  return play + "ep" + ep + (Number.isFinite(time) && time > 0 ? "?t=" + time : "");
}

// Never interpret the newest episode as the viewer's last episode.
function resume(item, recent, progress) {
  const ep = id(progress?.last_ep_id);
  const historyEp = id(recent?.history?.epid);
  if (ep && progress.last_time !== -1) return episodeUrl(ep, progress.last_time);
  if (!ep && historyEp && recent.progress !== -1) return episodeUrl(historyEp, recent.progress);
  return play + "ss" + item.season_id;
}

function textProgress(text, episodes) {
  // Match an actual episode title, never an array position (trailers and extras vary).
  if (typeof text !== "string" || !Array.isArray(episodes)) return;
  const match = text.match(/^看到\s*(.+?)(?:\s+(?:(\d+):)?(\d{1,2}):(\d{2}))?\s*$/);
  if (!match) return;
  const normalize = (s) =>
    String(s ?? "")
      .replace(/\s/g, "")
      .replace(/^第(\d+)[集话]$/, "$1");
  const name = normalize(match[1]);
  const hits = episodes.filter(
    (ep) =>
      id(ep.id) &&
      name &&
      [ep.title, ep.show_title, ep.long_title].some((label) => normalize(label) === name),
  );
  if (hits.length !== 1) return;
  const [, , hours = 0, minutes = 0, seconds = 0] = match;
  return { last_ep_id: hits[0].id, last_time: Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds) };
}

async function seasonProgress(item) {
  const response = await fetch("https://api.bilibili.com/pgc/view/web/season?season_id=" + item.season_id, {
    credentials: "include",
    signal: AbortSignal.timeout(4500),
  });
  const data = await response.json();
  const season = data.result ?? data.data;
  const progress = season?.user_status?.progress;
  return id(progress?.last_ep_id) ? progress : textProgress(item.progress, season?.episodes);
}

function bindResume(link, item, recent) {
  const progress = typeof item.progress === "object" ? item.progress : item.user_status?.progress;
  link.href = resume(item, recent, progress);
  if (id(progress?.last_ep_id) || id(recent?.history?.epid)) return;
  let pending,
    timer,
    ready = false;
  function resolve() {
    return (pending ??= seasonProgress(item)
      .then((value) => {
        link.href = resume(item, recent, value);
        ready = true;
      })
      .catch(() => {
        pending = null;
      }));
  }
  link.addEventListener("pointerenter", () => {
    timer = setTimeout(resolve, 180);
  });
  link.addEventListener("pointerleave", () => clearTimeout(timer));
  link.addEventListener("focus", resolve);
  link.addEventListener("click", (event) => {
    if (ready || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // Reserve the tab while the user gesture is active, even on a slow network.
    const tab = window.open("about:blank", "_blank");
    if (!tab) return;
    event.preventDefault();
    tab.opener = null;
    resolve().then(() => {
      if (!tab.closed) tab.location.replace(link.href);
    });
  });
}

export function watchingPanel(q, api) {
  let list,
    trigger,
    all,
    filters,
    mid,
    busy = false,
    loaded = 0,
    filter = 0;
  let recent = new Map(),
    groups = [];
  function row(item) {
    const record = recent.get(item.season_id);
    const text = typeof item.progress === "string" ? item.progress : "";
    const latest = item.new_ep?.index_show || item.index_show || item.new_ep?.long_title;
    const label = item.kind === 1 ? "追番" : "追剧";
    const fraction =
      record?.duration > 0 && record.progress > 0 ? Math.min(1, record.progress / record.duration) : 0;
    const link = q(
      "a",
      { class: "dp-row", target: "_blank", rel: "noopener" },
      q(
        "span",
        { class: "dp-cover" },
        item.cover &&
          q("img", {
            src: item.cover.replace(/^http:/, "https:"),
            alt: "",
            loading: "lazy",
            referrerpolicy: "no-referrer",
          }),
        fraction && q("i", { class: "dp-prog", style: "--p:" + fraction }),
      ),
      q(
        "div",
        { class: "dp-body" },
        q("p", { class: "dp-line" }, item.title),
        q("span", { class: "watch-progress" }, text || (record ? "继续观看" : "打开播放页")),
        q("span", { class: "watch-latest" }, latest ? label + " · " + latest : label),
      ),
    );
    if (item.is_new === 1 || item.new_ep?.is_new === 1) {
      link.querySelector(".dp-line").prepend(q("i", { class: "watch-dot", title: "有更新" }));
    }
    bindResume(link, item, record);
    return link;
  }
  function render() {
    const visible = groups.filter((g) => !filter || filter === g.kind);
    const items = visible
      .flatMap((g) => g.items)
      .sort((a, b) => (recent.get(b.season_id)?.view_at || 0) - (recent.get(a.season_id)?.view_at || 0));
    const seen = new Set();
    list.replaceChildren();
    for (const item of items) {
      if (!seen.has(item.season_id)) list.append(row(item));
      seen.add(item.season_id);
    }
    if (visible.some((g) => g.more)) {
      list.append(
        q(
          "button",
          {
            type: "button",
            class: "watch-more",
            onclick: async (event) => {
              if (busy) return;
              busy = true;
              event.currentTarget.disabled = true;
              const top = list.scrollTop;
              await Promise.all(visible.filter((g) => g.more).map(next));
              busy = false;
              render();
              list.scrollTop = top;
            },
          },
          visible.some((g) => g.failed) ? "部分列表加载失败，点击重试" : "加载更多",
        ),
      );
    } else if (!items.length) {
      list.append(q("p", { class: "dp-empty" }, "还没有标记为「在看」的作品"));
    }
    all.href = "https://space.bilibili.com/" + mid + "/bangumi?follow_status=2&type=" + (filter || 1);
  }
  async function next(group) {
    try {
      const data = await api("/x/space/bangumi/follow/list", {
        type: group.kind,
        follow_status: 2,
        vmid: mid,
        ps: pageSize,
        pn: group.page,
      });
      const entries = data.list ?? [];
      for (const item of entries) {
        const season = id(item.season_id);
        if (season && (item.follow_status == null || Number(item.follow_status) === 2)) {
          group.items.push({ ...item, season_id: season, kind: group.kind });
        }
      }
      group.more =
        entries.length > 0 &&
        (data.total != null ? group.page * pageSize < data.total : entries.length === pageSize);
      group.page++;
      group.failed = false;
    } catch {
      group.failed = group.more = true;
    }
  }
  async function refresh() {
    if (busy || Date.now() - loaded < 30000) return;
    busy = true;
    if (!loaded) list.replaceChildren(...Array.from({ length: 3 }, () => q("div", { class: "dp-skel" })));
    try {
      const user = await api("/x/web-interface/nav");
      mid = user?.isLogin && id(user.mid);
      if (!mid) throw Error("未登录");
      trigger.href = "https://space.bilibili.com/" + mid + "/bangumi?follow_status=2";
      const pages = [1, 2].map((kind) => ({ kind, page: 1, items: [] }));
      const history = new Map();
      await Promise.all([
        ...pages.map(next),
        api("/x/web-interface/history/cursor", { type: "pgc", ps: 30 })
          .then((data) => {
            for (const entry of data.list || []) {
              const h = entry.history;
              if (h?.business !== "pgc") continue;
              const season = id(h.season_id || h.oid);
              if (season && !history.has(season)) history.set(season, entry);
            }
          })
          .catch(() => {}),
      ]);
      groups = pages;
      recent = history;
      loaded = pages.some((g) => g.failed) ? 0 : Date.now();
      render();
    } catch (error) {
      loaded = 0;
      groups = [];
      trigger.href = all.href = login;
      const signedOut = /未登录|未登陆|-101/.test(error.message);
      list.replaceChildren(
        q("p", { class: "dp-empty" }, signedOut ? "登录后查看在看作品" : "暂时无法加载，请稍后重试"),
      );
    } finally {
      busy = false;
    }
  }
  return {
    title: "在看",
    all: { href: login, label: "追番追剧" },
    refresh,
    paint(view) {
      list = view.list;
      trigger = view.trigger;
      const panel = list.closest(".dp");
      panel.classList.add("watch-panel");
      all = panel.querySelector(".dp-head a");
      filters = q("div", { class: "watch-filters", role: "group", "aria-label": "作品类型" });
      ["全部", "追番", "追剧"].forEach((title, index) => {
        filters.append(
          q(
            "button",
            {
              type: "button",
              "aria-pressed": String(index === 0),
              onclick: () => {
                filter = index;
                [...filters.children].forEach((b, i) => b.setAttribute("aria-pressed", String(i === filter)));
                if (groups.length) render();
                list.scrollTop = 0;
              },
            },
            title,
          ),
        );
      });
      list.before(filters);
    },
  };
}
