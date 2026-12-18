// Isolated world. Load the assistant unless explicitly disabled.
(() => {
  const key = "biliglade:settings";
  const attr = "data-bsa-comment-info";
  let revision = 0,
    instance,
    commentRevision = 0,
    biligladeEnabled = false,
    showComments = false;
  function comments() {
    const root = document.documentElement;
    if (root && (root.getAttribute(attr) === "true") !== (biligladeEnabled && showComments)) {
      if (biligladeEnabled && showComments) root.setAttribute(attr, "true");
      else root.removeAttribute(attr);
    }
  }
  function sync(settings = {}) {
    ++revision;
    settings ??= {};
    biligladeEnabled = settings.enabled !== false;
    comments();
    const enabled = biligladeEnabled && settings.summaryEnabled !== false;
    if (!enabled) {
      if (instance) {
        instance.dispose();
        instance = null;
      }
      return;
    }
    if (instance) return instance.theme(settings.theme);
    try {
      if (document.getElementById("bsa-root")) {
        console.warn("BiliGlade 已检测到独立版视频总结助手，跳过重复加载");
        return;
      }
      instance = globalThis.startBiliGladeSummary(settings.theme);
    } catch (error) {
      console.warn("BiliGlade 视频总结加载失败", error);
    }
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes[key]) sync(changes[key].newValue);
    if (area === "sync" && changes.commentInfoEnabled) {
      commentRevision++;
      showComments = changes.commentInfoEnabled.newValue !== false;
      comments();
    }
  });
  Promise.all([
    chrome.storage.local.get(key).then((data) => {
      if (!revision) return sync(data[key]);
    }),
    chrome.storage.sync.get("commentInfoEnabled").then((data) => {
      if (!commentRevision) {
        showComments = data.commentInfoEnabled !== false;
        comments();
      }
    }),
  ]).catch((error) => {
    if (chrome.runtime?.id) console.warn("BiliGlade 播放页设置读取失败", error);
  });
})();
