// A reloaded extension cannot reconnect the isolated world of an old tab.
let expired = false;
function offerReload() {
  expired = true;
  if (!document.body || document.getElementById("biliglade-reload-notice")) return;
  const button = document.createElement("button");
  button.id = "biliglade-reload-notice";
  button.type = "button";
  button.textContent = "扩展已更新，点击刷新此页";
  button.style.cssText =
    "position:fixed;z-index:2147483647;right:20px;bottom:22px;padding:12px 18px;border:0;border-radius:24px;background:#17181a;color:white;font:14px system-ui;cursor:pointer;box-shadow:0 4px 20px #0003";
  button.onclick = () => location.reload();
  document.body.append(button);
}
export function connected() {
  try {
    if (!expired && chrome.runtime?.id) return true;
  } catch {
    /* an unloaded runtime can throw on access */
  }
  offerReload();
  return false;
}
export async function withExtension(operation, fallback) {
  if (!connected()) return fallback;
  try {
    return await operation();
  } catch (error) {
    if (!/extension context invalidated/i.test(error?.message) && connected()) throw error;
    offerReload();
    return fallback;
  }
}
window.addEventListener("pageshow", connected);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) connected();
});
