// Keep the rule independent of page-owned <style> elements and html classes.
// A stylesheet also covers cards inserted after navigation or infinite scroll.
const sidebar = ":is(.right-container, .right-container-inner, #right-container, #right-container-inner, .video-right-container, .right-side, .right-area)";
const playlist = ":is(.video-pod, .video-sections-v1, .video-episode-card, .multi-page, #multi_page, .action-list, .watch-later-list)";
const rules = `
  :is(.recommend-list-v1, .recommend-list-v2, #reco_list, #recommend-list),
  ${sidebar} :is(.rec-list, .recommend-list, .recommend-video-list, .recommend-container, .related-video-list, .next-play, .rec-footer),
  ${sidebar} :is(.video-page-card-small, .rec-video-card, .video-card, .bili-video-card):not(${playlist} *) {
    display: none !important;
  }
`;

let sheet;
export function syncRecommendations(settings) {
  const hide = settings.enabled && settings.hideWatchRecommendations === true;
  if (!hide) {
    if (sheet) sheet.disabled = true;
    return;
  }
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(rules);
  }
  sheet.disabled = false;
  if (!document.adoptedStyleSheets.includes(sheet)) document.adoptedStyleSheets.push(sheet);
}
