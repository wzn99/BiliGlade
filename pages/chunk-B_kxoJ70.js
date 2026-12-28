import {
  H as e,
  J as t,
  L as n,
  V as r,
  a as i,
  h as a,
  i as o,
  m as s,
  n as c,
  o as l,
  ot as u,
  r as d,
  t as f,
  y as p,
  z as m,
} from "./chunk-CddtFuE1.js";
import { r as cp } from "./chunk-K97mf13m.js";
var h = `.tk-space{padding-top:8px}
.sp-ext{display:block;min-height:320px}
.sp-hsec{margin:0 0 40px}
.sp-hsec>h2{font-size:19px;font-weight:600;margin:0 0 18px;display:flex;align-items:center;gap:12px}
.sp-hsec>h2 .ghost{margin-left:auto}
.sp-article{display:flex;align-items:center;gap:clamp(12px,2vw,32px);padding:16px 0;color:inherit;text-decoration:none;overflow-wrap:anywhere}
.sp-article+.sp-article{border-top:1px solid var(--line)}
.sp-article:first-child{padding-top:0}
.sp-article>div:first-child{flex:1;min-width:0}
.sp-article h3{margin:0;font-size:17px;line-height:1.5;font-weight:600}
.sp-article:hover h3{color:var(--accent-text)}
.sp-article .sp-desc{margin:6px 0;-webkit-line-clamp:2}
.sp-article span{color:var(--muted);font-size:13px}
.sp-article .sp-cvr{flex:0 0 min(30%,176px);border-radius:12px}
.sp-notice{border:1px solid var(--line);border-radius:18px;padding:16px 20px;background:var(--surface);color:var(--muted);line-height:1.8}
.sp-notice b{color:var(--muted);font-size:12px;letter-spacing:.1em;display:block;margin-bottom:6px;text-transform:uppercase}
.sp-notice p{margin:0;white-space:pre-wrap;overflow-wrap:anywhere}
.sp-toparc{display:grid;grid-template-columns:minmax(0,340px) minmax(0,1fr);gap:24px;align-items:center;color:inherit;text-decoration:none}
.sp-toparc .sp-cvr{border-radius:16px;overflow:hidden;aspect-ratio:16/9;background:var(--chip)}
.sp-topinfo h3{font-size:20px;line-height:1.4;margin:0 0 10px;font-weight:600}
.sp-topinfo p{margin:0 0 8px;color:var(--muted);font-size:13px}
.sp-desc{color:var(--muted);font-size:14px;line-height:1.75;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.sp-fav-entry{position:relative;min-width:0}
.sp-fav-entry .sp-fav{width:100%;height:100%}
.sp-fav-entry:has(details[open]){z-index:5}
.sp-fav-actions{position:absolute;right:10px;top:10px}
.sp-fav-actions summary{display:grid;place-items:center;cursor:pointer;border-radius:50%;width:32px;height:32px;background:#17181bcc;color:white;font:bold 22px/1 sans-serif}
.sp-fav-actions summary:hover,.sp-fav-actions[open] summary{background:var(--accent)}
.sp-fav-actions>div{position:absolute;top:38px;right:0;padding:5px;width:126px;background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:0 6px 24px #0002}
.sp-fav-actions button,.sp-fav-dialog button{border-radius:9px;padding:10px 16px;font-size:14px;background:var(--chip)}
.sp-fav-actions button{width:100%;background:transparent}
.sp-fav-actions button:hover{background:var(--chip)}
.sp-fav-actions .danger{color:#ed5268}
.sp-fav-dialog{margin:auto;width:min(460px,92vw);max-height:90vh;border:1px solid var(--line);border-radius:22px;background:var(--surface);color:var(--ink);box-shadow:0 18px 80px #0003;padding:clamp(18px,4vw,28px);font-size:14px;line-height:1.55;overflow-wrap:anywhere}
.sp-fav-dialog::backdrop{background:#10152266;backdrop-filter:blur(5px)}
.sp-fav-dialog h2{outline:none;margin:0 0 22px;font-size:20px;font-weight:650;line-height:1.35}
.sp-fav-dialog .fav-lead{display:grid;grid-template-columns:34% minmax(0,1fr);gap:18px;align-items:start;margin-bottom:20px}
.sp-fav-dialog .fav-cover{display:grid;position:relative;width:100%;aspect-ratio:16/10;padding:0;overflow:hidden;border-radius:12px;background:var(--chip);place-items:center}
.fav-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fav-cover span{position:relative;font-size:13px}
.fav-cover img[hidden]+span{color:var(--muted)}
.fav-cover img[hidden]+span::before{content:"+";display:block;text-align:center;font:24px/1.1 sans-serif;margin-bottom:4px}
.sp-fav-dialog .fav-cover:hover span{color:var(--accent-text)}
.sp-fav-dialog .fav-cover:hover img:not([hidden])+span{color:white}
.fav-cover img:not([hidden])+span{align-self:end;width:100%;background:linear-gradient(transparent,#000b);padding:14px 0 6px;color:white}
.sp-fav-dialog .fav-cover:hover{box-shadow:0 0 0 2px var(--accent)}
.sp-fav-dialog .fav-reset{padding:5px 0 0;background:none;font-size:12px;color:var(--accent-text)}
.fav-field{display:block}
.fav-field>span,.fav-privacy{display:flex;align-items:center;justify-content:space-between;font-weight:550}
.sp-fav-dialog small{font-size:12px;color:var(--muted);font-weight:400;font-variant-numeric:tabular-nums}
.sp-fav-dialog .fav-field :is(input,textarea){display:block;box-sizing:border-box;width:100%;margin-top:8px;background:var(--chip);color:inherit;border:1px solid transparent;border-radius:11px;padding:10px 12px;font:inherit;resize:none;outline:none;transition:border-color .16s,box-shadow .16s}
.sp-fav-dialog .fav-field :is(input,textarea):focus{background:var(--surface);border-color:var(--accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 12%,transparent)}
.fav-privacy{margin:20px 0;cursor:pointer}
.sp-fav-dialog .fav-privacy input{appearance:none;cursor:pointer;margin:0;width:40px;height:24px;border:none;border-radius:20px;background:color-mix(in srgb,var(--muted) 32%,transparent);padding:3px}
.sp-fav-dialog .fav-privacy input:checked{background:var(--accent)}
.fav-privacy input::before{content:"";display:block;background:white;width:18px;height:18px;border-radius:50%;box-shadow:0 1px 3px #0003;transition:transform .18s}
.fav-privacy input:checked::before{transform:translateX(16px)}
.sp-fav-dialog footer{display:flex;justify-content:flex-end;align-items:center;flex-wrap:wrap;gap:10px;margin-top:20px;border-top:1px solid var(--line);padding-top:18px}
.sp-fav-dialog footer button{min-width:76px;border-radius:12px;font-weight:550}
.sp-fav-dialog footer small,.sp-fav-dialog .fav-remove{margin-right:auto}
.sp-fav-dialog .fav-remove{color:#dc455d;background:none;padding-inline:0}
.sp-fav-dialog .primary{background:var(--accent);color:white}
.sp-fav-dialog .danger{background:#d83e56;color:white}
.sp-fav-dialog footer button:hover{filter:brightness(.94)}
.sp-fav-dialog [role=alert]{color:#de4960;font-size:14px}
.sp-fav-dialog [role=alert]:empty{display:none}
.sp-fav-layout{display:grid;grid-template-columns:210px minmax(0,1fr);gap:32px;align-items:start}
.sp-fav-nav{display:grid;gap:5px}
.sp-fav-nav button,.sp-fav-nav summary{display:flex;align-items:center;justify-content:space-between;width:100%;padding:13px 14px;border-radius:12px;cursor:pointer;font-size:15px;font-weight:500}
.sp-fav-nav button:hover,.sp-fav-nav summary:hover{background:var(--surface)}
.sp-fav-nav button[aria-pressed=true]{background:var(--accent);color:white}
.sp-fav-nav details{border-top:1px solid var(--line);padding-top:5px}
.sp-fav-nav summary::after{content:"";width:7px;height:7px;border:solid currentColor;border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
.sp-fav-nav details[open] summary::after{transform:rotate(225deg)}
.sp-fav-nav details button{padding-left:24px;font-size:14px}
.sp-fav-nav span{opacity:.75;font-variant-numeric:tabular-nums}
.sp-fav-main .sp-pane-h{flex-wrap:wrap}
.sp-favs .sp-fav{text-align:left;color:inherit;min-width:0;overflow-wrap:anywhere}
@media(max-width:800px){.sp-fav-layout{grid-template-columns:minmax(0,1fr);gap:20px}.sp-fav-nav{grid-template-columns:repeat(2,minmax(0,1fr))}.sp-fav-nav details{grid-column:1/-1}.sp-fav-nav details button{display:inline-flex;width:33.33%;padding:10px 6px}.sp-fav-nav button{font-size:14px;padding:10px 8px}}
.sp-seasons,.sp-favs{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:22px 18px}
.sp-season,.sp-fav{background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;cursor:pointer;transition:border-color .18s,transform .18s,box-shadow .18s;display:flex;flex-direction:column}
.sp-season:hover,.sp-fav:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--accent) 42%,var(--line));box-shadow:var(--sh-sm)}
.sp-season h3,.sp-fav h3{font-size:15px;line-height:1.45;font-weight:500;margin:12px 14px 0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.sp-sub{margin:6px 14px 14px;color:var(--muted);font-size:12px;letter-spacing:.02em}
.sp-cvr{position:relative;aspect-ratio:16/9;background:var(--chip);overflow:hidden;display:block}
.sp-cvr img{width:100%;height:100%;object-fit:cover;display:block}
.sp-n{position:absolute;right:8px;bottom:8px;padding:2px 7px;border-radius:7px;background:#000000a8;color:#fff;font-size:12px;line-height:1.6;backdrop-filter:blur(6px);letter-spacing:.02em}
.sp-prog{position:absolute;left:8px;bottom:8px;padding:2px 7px;border-radius:7px;background:#000000a8;color:#fff;font-size:12px;line-height:1.6}
.sp-pane-h{display:flex;align-items:center;gap:14px;margin:0 0 22px}
.sp-pane-h.honly{justify-content:flex-end;margin:0 0 6px}
.sp-pane-h h2{font-size:20px;font-weight:600;margin:0;flex:none}
.sp-back{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:transparent;color:var(--muted);border-radius:999px;padding:5px 12px 5px 8px;font-size:13px;cursor:pointer;transition:color .15s,border-color .15s}
.sp-back:hover{color:var(--accent-text);border-color:color-mix(in srgb,var(--accent) 45%,var(--line))}
.sp-back svg{width:16px;height:16px}
.sp-orig{margin-left:auto;color:var(--muted);font-size:12px;text-decoration:none;border-bottom:1px solid transparent;padding-bottom:1px;flex:none}
.sp-orig:hover{color:var(--accent-text);border-color:currentColor}
.sp-bgms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,370px),1fr));gap:28px 24px}
.sp-bgm{display:grid;grid-template-columns:min(40%,154px) minmax(0,1fr);align-items:start;gap:12px;color:inherit;text-decoration:none}
.sp-bgm .sp-cvr{aspect-ratio:3/4;border-radius:8px}
.sp-bgm .sp-n{top:10px;right:0;bottom:auto;background:var(--accent);border-radius:6px 0 0 6px}
.sp-manga a{display:block;color:inherit;text-decoration:none}
.sp-manga .sp-manga-go{display:inline-block;margin-top:14px;padding:6px 14px;border-radius:10px;color:var(--accent-text);background:color-mix(in srgb,var(--accent) 10%,transparent);font-weight:500}
.sp-manga .sp-manga-go:hover{background:var(--accent);color:white}
.sp-bgm-info{color:var(--muted);font-size:14px;line-height:1.7;overflow-wrap:anywhere}
.sp-bgm h3,.sp-bgm-info p{display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden}
.sp-bgm h3{color:var(--ink);font-size:16px;line-height:1.45;font-weight:500;margin:0 0 10px;-webkit-line-clamp:2}
.sp-bgm-info p{line-height:1.5;margin:0 0 10px;-webkit-line-clamp:3}
.sp-bgm:hover h3{color:var(--accent-text)}
.sp-bgm-bar{display:grid;grid-template-columns:150px minmax(0,1fr);align-items:start;gap:16px}.sp-bgm-main{min-width:0}.sp-bgm-main .sp-pane-h{margin:0 0 26px}.sp-bgm-main h2{font-size:24px;line-height:1.5}.sp-bgm-types{display:flex;flex-direction:column;gap:8px}.sp-bgm-type{appearance:none;cursor:pointer;font:inherit;font-size:15px;font-weight:500;color:var(--ink);background:transparent;border:0;border-radius:8px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;min-height:52px}.sp-bgm-type:hover{background:var(--chip)}.sp-bgm-type[aria-selected=true],.sp-bgm-type[aria-selected=true]:hover{background:var(--accent);color:var(--canvas)}.sp-bgm-type:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.sp-bgm-n{font:500 15px/1 var(--mono);letter-spacing:.04em;font-variant-numeric:tabular-nums;opacity:.8}.sp-bgm-n:empty{display:none}.sp-bgm-filter{margin-bottom:28px;overflow-x:auto;padding:3px;margin-inline:-3px}@media (max-width:720px){.sp-bgm-bar{grid-template-columns:minmax(0,1fr);gap:16px}.sp-bgm-main .sp-pane-h,.sp-bgm-filter{margin-bottom:14px}.sp-bgm-types{flex-direction:row;width:100%;min-width:0}.sp-bgm-type{flex:1;gap:10px;padding:11px 14px;font-size:15px}}
.sp-grid{margin:0}
.sp-bar .tab.sp-set-tab{display:inline-flex;align-items:center;text-decoration:none;color:var(--muted)}
.sp-bar .tab.sp-set-tab:hover{color:var(--accent-text)}
.sp-bar .bar-row{flex-wrap:wrap;row-gap:8px;min-width:0}
.sp-bar .tabs{flex-wrap:wrap;row-gap:2px;min-width:0;gap:20px}
.sp-bar .tab{font-size:19px}
.sp-tools{margin-left:auto}
@media (max-width:1100px){.sp-bar .tabs{gap:15px}.sp-bar .tab{font-size:17px}}
@media (max-width:860px){.sp-bar .tabs{gap:12px}.sp-bar .tab{font-size:15px}}
@media (max-width:720px){.sp-toparc{grid-template-columns:minmax(0,1fr)}.sp-seasons,.sp-favs{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))}}.sp-hero{border-bottom:1px solid var(--line);margin-bottom:40px;padding-bottom:36px;position:relative}.sp-banner{background:var(--img,none) center 40% / cover no-repeat, linear-gradient(120deg, color-mix(in srgb, var(--accent) 18%, var(--surface)), var(--surface) 70%);border-radius:24px 24px 0 0;height:300px;position:relative;overflow:hidden;-webkit-mask-image:linear-gradient(#000 30%,#00000059 72%,#0000 100%);mask-image:linear-gradient(#000 30%,#00000059 72%,#0000 100%)}.sp-banner:not(.has){height:160px}.sp-id{grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:40px;margin:-64px 8px 0;display:grid;position:relative}.sp-banner:not(.has)+.sp-id{margin-top:-40px}.sp-kicker{align-items:center;gap:16px;margin-bottom:20px;display:flex}.sp-kicker .eyebrow{margin:0}.sp-face{background:var(--chip);object-fit:cover;width:52px;height:52px;box-shadow:0 0 0 3px var(--canvas), var(--sh-sm);border-radius:50%;flex:none}.sp-who{min-width:0}.sp-who h1{font:600 clamp(44px, 4.4vw, 56px)/1.08 var(--serif);letter-spacing:.01em;overflow-wrap:anywhere;max-width:16em;margin:0}.sp-vip{color:#fb7299!important}.sp-official{color:var(--accent-text);margin:16px 0 0;font-size:13px}.sp-sign{max-width:56ch;color:var(--muted);margin:16px 0 0;font-size:16px;line-height:1.75}.sp-side{flex-direction:column;align-items:flex-end;gap:20px;padding-bottom:6px;display:flex}.sp-stats{gap:28px;display:flex}.sp-stat{flex-direction:column;align-items:flex-end;gap:4px;display:flex}.sp-stat b{font:500 24px/1 var(--mono);letter-spacing:-.01em;color:var(--ink)}.sp-stat span{font:500 12px/1 var(--sans);letter-spacing:.04em;color:var(--faint)}a.sp-stat:hover b{color:var(--accent)}.sp-acts{gap:10px;display:flex;position:relative}.sp-more{border:1px solid var(--line);width:38px;height:38px;color:var(--muted);transition:background-color .2s var(--ease-out), color .2s var(--ease-out);border-radius:999px;place-items:center;display:inline-grid}.sp-more:hover,.sp-more[aria-expanded=true]{background:var(--chip);color:var(--ink)}.sp-more svg{fill:currentColor;stroke:none;width:18px;height:18px}.sp-menu{z-index:20;background:var(--surface);min-width:200px;max-width:280px;box-shadow:var(--ring), var(--sh-md);transform-origin:0 0;animation:sp-menu-in .2s var(--ease-out);border-radius:16px;padding:6px;position:absolute;top:calc(100% + 8px);left:0}.sp-menu[hidden]{display:none}@keyframes sp-menu-in{0%{opacity:0;transform:translateY(-4px)scale(.98)}}html.biliglade-reduce .sp-menu{animation:none}.sp-mi{width:100%;height:36px;color:var(--ink);text-align:left;transition:background-color .15s var(--ease-out);border-radius:10px;align-items:center;padding:0 12px;font-size:14px;display:flex}.sp-mi:hover,.sp-mi:focus-visible{background:var(--chip);outline:none}.sp-mi.danger{color:#e5484d}.sp-mh{font:500 11px/1 var(--mono);letter-spacing:.08em;color:var(--faint);padding:8px 12px 6px}.sp-mload{color:var(--muted);padding:8px 12px 12px;font-size:13px}.sp-mlist{scrollbar-width:thin;max-height:260px;overflow-y:auto}.sp-mc{height:36px;color:var(--ink);cursor:pointer;border-radius:10px;align-items:center;gap:10px;padding:0 12px;font-size:14px;display:flex}.sp-mc:hover{background:var(--chip)}.sp-mc input{width:16px;height:16px;accent-color:var(--accent);margin:0}.sp-mc span{text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0;overflow:hidden}.sp-mc i{font:400 12px/1 var(--mono);color:var(--faint);font-style:normal}.sp-mfoot{border-top:1px solid var(--line);justify-content:flex-end;margin-top:4px;padding:6px 6px 2px;display:flex}.sp-msave{background:var(--ink);height:32px;color:var(--canvas);border-radius:999px;padding:0 16px;font-size:13px;font-weight:600}.sp-msave:disabled{opacity:.5}.sp-follow,.sp-msg{height:38px;transition:background-color .2s var(--ease-out), color .2s var(--ease-out), opacity .2s var(--ease-out);border-radius:999px;justify-content:center;align-items:center;gap:6px;padding:0 20px;font-size:14px;font-weight:600;display:inline-flex}.sp-follow{background:var(--ink);color:var(--canvas);min-width:96px}.sp-follow:hover{opacity:.86}.sp-follow.on{background:var(--chip);color:var(--muted);font-weight:500}.sp-follow:disabled{opacity:.5;cursor:progress}.sp-msg{border:1px solid var(--line);color:var(--ink);font-weight:500}.sp-msg:hover{background:var(--chip)}.sp-msg svg{width:16px;height:16px}.sk-id .line{background:var(--chip);border-radius:10px;width:360px;height:48px;margin-bottom:16px}.sk-id .line.eb{width:180px;height:12px}.sk-id .line.short{width:460px;height:14px}.sp-bar{padding-top:6px}.sp-bar .bar-row{align-items:flex-end}.sp-sort[hidden]{display:none}.sp-tools{align-items:center;gap:10px;display:flex}.vlist{border-top:1px solid var(--line);flex-direction:column;margin-top:8px;display:flex}.vlist .card.vrow{border-bottom:1px solid var(--line);box-shadow:none;opacity:1;background:0 0;border-radius:0;grid-template-columns:44px 168px minmax(0,1fr) auto 32px;align-items:center;gap:24px;padding:16px 4px;animation:none;display:grid;transform:none}.vr-no{font:500 12px/1 var(--mono);letter-spacing:.08em;color:var(--faint)}.vlist .vrow .cover{aspect-ratio:16/9;background:var(--chip);border-radius:10px;display:block;position:relative;overflow:hidden}.vlist .vrow .cover img{object-fit:cover;width:100%;height:100%;display:block}.vlist .vrow .dur{font:500 11px/1 var(--mono);color:#fff;background:#0000008c;border-radius:6px;padding:4px;position:absolute;bottom:6px;right:6px}.vr-title{font:600 18px/1.45 var(--serif);color:var(--ink);-webkit-line-clamp:2;transition:color .2s var(--ease-out);-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.vr-note{font:500 11px/1 var(--mono);letter-spacing:.06em;color:var(--faint);white-space:nowrap;flex-direction:column;align-items:flex-end;gap:6px;display:flex}.vr-go{width:32px;height:32px;color:var(--faint);transition:background-color .2s var(--ease-out), color .2s var(--ease-out), transform .3s var(--ease-out);border-radius:50%;place-items:center;display:grid}.vr-go svg{width:16px;height:16px}.vlist .vrow:hover .vr-title{color:var(--accent)}.vlist .vrow:hover .vr-go{background:var(--ink);color:var(--canvas);transform:translate(2px)}.vrow.sk{border-bottom:1px solid var(--line);height:126px;padding:16px 4px}.vrow.sk .line{background:var(--chip);border-radius:10px;height:100%}.tab-n{font:500 12px/1 var(--mono);color:var(--faint);vertical-align:3px;margin-left:8px}.dy-list{flex-direction:column;gap:0;max-width:720px;margin:8px auto 0;display:flex}.dy{border-bottom:1px solid var(--line);padding:28px 0}.dy:first-child{padding-top:12px}.dy-pin{color:var(--accent-text);align-items:center;gap:5px;margin-bottom:12px;font:500 11px/1 var(--mono);letter-spacing:.1em;display:flex}.dy-pin-ic{display:flex}.dy-pin-ic svg{width:12px;height:12px;transform:rotate(-45deg)}.dy-eyebrow{font:500 11px/1 var(--mono);letter-spacing:.06em;color:var(--faint);align-items:center;gap:16px;margin-bottom:16px;display:flex}.dy-kind{color:var(--accent-text);letter-spacing:.16em}
.dy-restricted{display:inline-flex;align-items:center;gap:4px;letter-spacing:0;font:500 11px/1.5 var(--sans);color:var(--accent-text)}
.dy-locked{background:linear-gradient(115deg,color-mix(in srgb,var(--accent) 8%,transparent),transparent 75%),color-mix(in srgb,var(--surface) 70%,transparent);border:1px solid var(--line);border-radius:16px;display:flex;flex-wrap:wrap;gap:14px;align-items:center;padding:22px 20px;transition:border-color .2s}
.dy-locked:hover{border-color:color-mix(in srgb,var(--accent) 48%,var(--line))}
.dy-lock-icon{display:grid;place-items:center;background:color-mix(in srgb,var(--accent) 11%,transparent);color:var(--accent-text);width:44px;height:44px;border-radius:50%}
.dy-lock-icon svg{width:22px;height:22px}
.dy-lock-copy{display:grid;gap:4px;flex:1 1 180px;min-width:0;overflow-wrap:anywhere;color:var(--muted);font:13px/1.55 var(--sans)}
.dy-lock-copy strong{color:var(--ink);font-size:15px;font-weight:600}
.dy-lock-link{margin-left:auto;display:flex;align-items:center;gap:5px;color:var(--ink);background:var(--chip);padding:8px 14px;border-radius:99px;font:500 13px/1.4 var(--sans);transition:background-color .2s,color .2s}
.dy-lock-link svg{width:15px;height:15px}
.dy-locked:hover .dy-lock-link{color:var(--canvas);background:var(--ink)}
.dy.with-by .dy.nested .dy-body{padding-left:0}
@media(max-width:600px){.dy-locked{padding:16px;gap:10px}.dy.with-by>.dy-body:has(>.dy-locked){padding-left:0}.dy-lock-copy{flex-basis:130px}}
.dy-body{flex-direction:column;gap:16px;display:flex}.dy-title{font:600 24px/1.35 var(--serif);margin:0}.dy-text{white-space:pre-wrap;word-break:break-word;color:var(--ink);margin:0;font-size:16px;line-height:1.8}.dy-emo{vertical-align:-3px;width:1.35em;height:1.35em;margin:0 1px;cursor:pointer}.dy-emo.big{vertical-align:-.5em;width:2.6em;height:2.6em;margin:0 2px}.dy-ecard{z-index:120;background:var(--surface);border:1px solid var(--line);box-shadow:0 18px 44px #00000059;border-radius:16px;width:196px;padding:10px 10px 12px;position:fixed;display:grid;gap:8px;justify-items:center}.dy-ecard img{object-fit:contain;width:172px;height:172px}.dy-ecard span{color:var(--muted);text-align:center;font:500 13px/1.3 var(--sans);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dy-right{align-items:center;gap:10px;display:flex}.dy-decor{flex:none;align-items:center;display:inline-flex;opacity:.95}.dy-decor:hover{opacity:1}.dy-decor.fan{height:26px;border:1px solid var(--line);border-radius:9px;gap:6px;padding:0 6px 0 10px}.dy-decor.fan .dy-dec-img{width:18px;height:18px;object-fit:contain;display:block}.dy-decor.card{width:110px;height:33px;position:relative}.dy-decor.card .dy-dec-img{object-fit:contain;width:100%;height:100%;position:absolute;inset:0;display:block}.dy-decor-n{white-space:nowrap;font:600 12px/1 var(--mono);letter-spacing:.04em;text-shadow:0 1px 3px #000000a6}.dy-decor.card .dy-decor-n{position:absolute;top:12px;left:25px}.dy-decor-n{font:500 12px/1 var(--mono);letter-spacing:.08em}
.app:not([data-theme=dark]) .dy-decor-n{text-shadow:none;background-image:none!important;background-clip:border-box!important;-webkit-background-clip:border-box!important;-webkit-text-fill-color:var(--dn, currentColor)!important;color:var(--dn, currentColor)}.dy-eyebrow .dy-right{margin-left:auto}.dy-ecard-get{color:var(--accent);border:1px solid var(--accent);border-radius:10px;width:100%;padding:8px 0;text-align:center;font:500 13px/1.2 var(--sans);text-decoration:none;display:block}.dy-ecard-get:hover{background:color-mix(in srgb,var(--accent) 12%,transparent)}.dy-video{background:color-mix(in srgb, var(--surface) 80%, transparent);border:1px solid var(--line);transition:transform .35s var(--ease-out), box-shadow .35s var(--ease-out);border-radius:20px;grid-template-columns:240px 1fr;gap:20px;padding:10px;display:grid}.dy-video:hover{box-shadow:var(--sh-sm);transform:translateY(-2px)}.dy-vcover{aspect-ratio:16/9;background:var(--chip);border-radius:10px;position:relative;overflow:hidden}.dy-vcover img{object-fit:cover;width:100%;height:100%;display:block}.dy-vcover .dur{font:500 11px/1 var(--mono);color:#fff;background:#0000008c;border-radius:6px;padding:4px 6px;position:absolute;bottom:8px;right:8px}.dy-livebadge{font:500 11px/1 var(--sans,inherit);color:#fff;background:#0000008c;border-radius:999px;align-items:center;gap:4px;padding:4px 8px;display:inline-flex;position:absolute;top:8px;left:8px}.dy-livebadge.on{background:#fb7299}.dy-livebadge.on:before{content:"";width:6px;height:6px;animation:dy-live 1.6s var(--ease-in-out,ease) infinite;background:#fff;border-radius:50%}@keyframes dy-live{50%{opacity:.35}}@media (prefers-reduced-motion:reduce){.dy-livebadge.on:before{animation:none}}.dy-vbody{flex-direction:column;gap:8px;min-width:0;padding:4px 6px 4px 0;display:flex}.dy-vtitle{font:600 16px/1.45 var(--serif);-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.dy-vdesc{color:var(--muted);-webkit-line-clamp:2;-webkit-box-orient:vertical;font-size:13px;line-height:1.6;display:-webkit-box;overflow:hidden}.dy-vmeta{font:500 11px/1 var(--mono);letter-spacing:.08em;color:var(--faint);margin-top:auto}
.dy-view,.dy-pics{scroll-margin-top:90px}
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
.dy-view-stage{display:block;position:relative;overflow:hidden;cursor:zoom-out;width:100%;min-height:48px;color:var(--muted);font-size:13px}
.dy-view-stage img{display:block;position:absolute;top:50%;left:50%;max-width:none;height:auto;width:100%;transform:translate(-50%,-50%)}
@container (max-width:390px){.dy-view-bar button span{display:none}.dy-view-bar{flex-wrap:wrap;gap:0}}
.dy-pics{gap:6px;display:grid}.dy-pics.n1{grid-template-columns:minmax(0,420px)}.dy-pics.n2{grid-template-columns:repeat(2,minmax(0,220px))}.dy-pics.n3{grid-template-columns:repeat(3,minmax(0,180px))}.dy-pics a{background:var(--chip);border-radius:12px;display:block;overflow:hidden}.dy-pics.n2 a,.dy-pics.n3 a{aspect-ratio:1}.dy-pics img{object-fit:cover;width:100%;height:100%;display:block}.dy-pics.n1 img{max-height:520px}.dy-activity{display:flex;align-items:center;gap:16px;min-width:0;padding-right:14px;border:1px solid var(--line);border-radius:10px;overflow:hidden;color:var(--ink)}.dy-activity-cover{position:relative;flex:none;width:80px;height:80px;display:grid;place-items:center;background:linear-gradient(145deg,#ffa5bb,#df4877)}.dy-activity-cover img{width:100%;height:100%;object-fit:cover;position:absolute;inset:0}.dy-activity-badge{position:relative;border-radius:4px;padding:0 4px;background:#8176f4;color:white;font:500 12px/19px var(--sans)}.dy-activity-cover img+.dy-activity-badge{position:absolute;top:6px;right:6px}.dy-activity-copy{min-width:0;display:grid;gap:5px}.dy-activity-copy>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dy-activity-copy b{font:500 15px/1.5 var(--sans)}.dy-activity-copy span{color:var(--muted);font-size:13px}.dy-activity:hover b{color:var(--accent)}.dy-article{border:1px solid var(--line);border-radius:16px;grid-template-columns:160px 1fr;gap:16px;padding:10px;display:grid}.dy-article img{aspect-ratio:16/10;object-fit:cover;border-radius:6px;width:100%}.dy-article b{font:600 16px/1.45 var(--serif);margin-bottom:6px;display:block}.dy-article span span{color:var(--muted);font-size:13px}.dy-orig{background:var(--chip);border-radius:16px;padding:16px 20px}.dy-orig-by{color:var(--accent-text);margin-bottom:8px;font-size:13px}.dy.nested{border:0;padding:0}.dy-by{grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;margin-bottom:16px;display:grid}.dy-by-face{position:relative}.dy-by-face img{object-fit:cover;background:var(--chip);width:42px;height:42px;box-shadow:var(--ring);border-radius:50%;display:block}.dy-by-face .dy-pend{object-fit:contain;background:none;box-shadow:none;border-radius:0;width:19px;height:19px;position:absolute;left:-3px;bottom:-3px}.dy-by-b{flex-direction:column;gap:8px;min-width:0;display:flex}.dy-by-name{color:var(--ink);text-overflow:ellipsis;white-space:nowrap;width:fit-content;max-width:100%;font-size:16px;font-weight:600;overflow:hidden}.dy-by-name:hover{color:var(--accent)}.dy-by .dy-eyebrow{margin:0}.dy.with-by .dy-body,.dy.with-by .dy-stat{padding-left:56px}.dy-stat{font:500 14px/1 var(--mono);letter-spacing:.08em;color:var(--faint);align-items:center;gap:2px;margin:8px 0 0 -14px;display:flex;flex-wrap:wrap}.dy.sk .line{background:var(--chip);border-radius:6px;height:14px;margin-bottom:12px}.dy.sk .line.short{width:40%}.tk-msg{padding-top:24px}.ms{grid-template-columns:220px minmax(0,1fr);gap:48px;max-width:1100px;min-height:calc(100vh - 200px);margin:0 auto;display:grid}.ms-nav{flex-direction:column;align-self:start;gap:2px;display:flex;position:sticky;top:96px}.ms-h1{font:600 44px/1 var(--serif);letter-spacing:.04em;margin:0 0 24px}.ms-item{height:44px;color:var(--muted);transition:background-color .2s var(--ease-out), color .2s var(--ease-out);border-radius:12px;justify-content:space-between;align-items:center;padding:0 16px;font-size:16px;display:flex}.ms-item:hover{color:var(--ink);background:var(--chip)}.ms-item[data-selected]{color:var(--ink);background:color-mix(in srgb, var(--surface) 86%, transparent);box-shadow:var(--ring), var(--sh-xs);font-weight:600}.ms-n{font:600 11px/1 var(--mono);color:#fff;background:#fb7299;border-radius:999px;padding:4px 8px}.ms-n:empty{display:none}.ms-pane{min-width:0}.ms-head{padding-bottom:8px}.ms-head h2{font:600 28px/1.2 var(--serif);margin:0}.ms-head .eyebrow{margin-bottom:10px}.ms-list{flex-direction:column;display:flex}.ms-row{grid-template-columns:auto minmax(0,1fr) auto;align-items:start;gap:16px;padding:20px 0;display:grid}.ms-row+.ms-row{border-top:1px solid color-mix(in srgb, var(--line) 60%, transparent)}.ms-section{font-size:16px;margin:24px 0 0}.ms-section+.ms-day{margin-top:12px}.ms-day{font:500 11px/1 var(--mono);letter-spacing:.08em;color:var(--faint);align-items:center;gap:16px;margin:24px 0 6px;display:flex}.ms-day:before,.ms-day:after{content:"";background:var(--line);flex:1;height:1px}.ms-row.sys{grid-template-columns:minmax(0,1fr)}.ms-faces{align-self:start;display:flex;position:relative}.ms-badge{background:var(--ink);width:18px;height:18px;color:var(--canvas);box-shadow:0 0 0 2px var(--canvas);font:700 10px/1 var(--mono);border-radius:50%;place-items:center;font-style:normal;display:grid;position:absolute;bottom:-3px;right:-3px}.ms-badge svg{width:11px;height:11px}.ms-row.like .ms-badge{color:#fff;background:#fb7299}.ms-faces .ms-face+.ms-face{margin-left:-16px}.ms-face{object-fit:cover;background:var(--chip);border:2px solid var(--canvas);border-radius:50%;flex:none;width:40px;height:40px}.ms-main{flex-direction:column;gap:8px;min-width:0;display:flex}.ms-line{color:var(--muted);align-items:baseline;gap:16px;font-size:14px;display:flex}.ms-sent{flex:1;min-width:0;margin:0;line-height:1.6}.ms-obj{color:var(--ink);margin-left:6px;font-weight:600}.ms-obj:hover{color:var(--accent)}.ms-who{color:var(--ink);font-size:14px;font-weight:600}.ms-name:hover{color:var(--accent)}.ms-more-n{color:var(--muted);font-weight:400}.ms-line time{white-space:nowrap;font:500 11px/1 var(--mono);color:var(--faint);letter-spacing:.04em;flex:none;margin-left:auto}.ms-title{font:600 16px/1.4 var(--serif);color:var(--ink)}.ms-text{color:var(--ink);white-space:pre-wrap;word-break:break-word;margin:0;font-size:16px;line-height:1.75}.ms-row.sys .ms-text{color:var(--muted);font-size:14px}.ms-quote{color:var(--muted);border-left:2px solid var(--line);text-overflow:ellipsis;-webkit-line-clamp:2;-webkit-box-orient:vertical;align-self:start;max-width:100%;padding:2px 0 2px 12px;font-size:13px;line-height:1.6;display:-webkit-box;overflow:hidden}.ms-quote:hover{color:var(--ink)}.ms-q-k{font:500 11px/1 var(--sans);color:var(--faint);vertical-align:1px;margin-right:8px}.ms-acts{gap:8px;margin-top:2px;display:flex}.ms-act{background:var(--ink);height:28px;color:var(--canvas);transition:opacity .2s var(--ease-out), background-color .2s var(--ease-out);border-radius:8px;align-items:center;gap:6px;padding:0 12px;font-size:12px;font-weight:600;display:inline-flex}.ms-act:hover{opacity:.85}.ms-act.ghost{color:var(--muted);border:1px solid var(--line);background:0 0;font-weight:500}.ms-act.ghost:hover{color:var(--ink);background:var(--chip);opacity:1}.ms-act svg{width:14px;height:14px}.ms-thumb img{object-fit:cover;background:var(--chip);border-radius:10px;width:104px;height:65px;display:block}.ms-more{margin:24px auto 0}.ms-more[hidden]{display:none}.ms-empty{color:var(--faint);flex-direction:column;align-items:center;gap:16px;padding:80px 0;font-size:14px;display:flex}.ms-empty p{font:500 18px/1.4 var(--serif);color:var(--muted);margin:0}.ms-row.sk .line{background:var(--chip);border-radius:6px;width:60%;height:14px;margin-bottom:10px}.ms-row.sk .line.short{width:30%}.ms-row.sk .ms-face{border-color:#0000}.wh{border:1px solid var(--line);background:color-mix(in srgb, var(--surface) 82%, transparent);border-radius:20px;grid-template-columns:280px minmax(0,1fr);height:calc(100vh - 230px);min-height:360px;margin-top:20px;display:grid;overflow:hidden}.wh-list{border-right:1px solid var(--line);scrollbar-width:thin;padding:6px 10px 12px;overflow-y:auto}.wh-bar{font:500 11px/1 var(--mono);letter-spacing:.08em;color:var(--faint);justify-content:space-between;align-items:center;padding:4px 6px 8px 10px;display:flex}.wh-readall{height:28px;font:500 12px/1 var(--sans);letter-spacing:0;padding:0 12px}.wh-more{width:100%;height:36px;color:var(--muted);transition:background-color .15s var(--ease-out), color .15s var(--ease-out);border-radius:10px;margin-top:4px;font-size:13px;display:block}.wh-more:hover{background:var(--chip);color:var(--ink)}.wh-tip{background:var(--chip);max-width:80%;color:var(--muted);text-align:center;border-radius:999px;align-self:center;margin:8px auto;padding:4px 12px;font-size:12px;line-height:20px}.ms-row.sys .ms-text a{color:var(--accent-text,var(--accent));text-underline-offset:2px;text-decoration:underline 1px}.ms-sys-go{color:var(--accent-text,var(--accent));margin-top:8px;font-size:13px;display:inline-block}.wh-day{font:500 11px/1 var(--mono);letter-spacing:.08em;color:var(--faint);padding:16px 10px 8px}.wh-s{text-align:left;width:100%;transition:background-color .2s var(--ease-out);border-radius:12px;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:12px;padding:8px 10px;display:grid;position:relative}.wh-s:hover{background:var(--chip)}.wh-s[data-selected]{background:var(--chip);box-shadow:var(--ring)}.wh-s .ms-face{width:36px;height:36px}.wh-sb{flex-direction:column;gap:4px;min-width:0;display:flex}.wh-sn{justify-content:space-between;gap:8px;display:flex}.wh-sn b{text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:600;overflow:hidden}.wh-sn time{font:500 11px/1.6 var(--mono);color:var(--faint);flex:none}.wh-sl{color:var(--muted);text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.wh-dot{color:#fff;min-width:18px;height:18px;font:600 10px/18px var(--mono);text-align:center;background:#fb7299;border-radius:9px;padding:0 4px;font-style:normal;position:absolute;top:5px;left:36px}.wh-chat{flex-direction:column;min-width:0;min-height:0;display:flex}.wh-chat>.ms-empty{margin:auto}.wh-head{border-bottom:1px solid var(--line);align-items:baseline;gap:16px;padding:20px 24px;display:flex}.wh-head a{font:600 18px/1.2 var(--serif)}.wh-head a:hover{color:var(--accent)}.wh-head .eyebrow{margin:0}.wh-log{scrollbar-width:thin;flex-direction:column;flex:1;gap:16px;padding:20px 24px;display:flex;overflow-y:auto}.wh-m{flex-direction:column;align-self:flex-start;gap:4px;max-width:68%;display:flex}.wh-m.me{align-self:flex-end;align-items:flex-end}.wh-m p{background:var(--chip);white-space:pre-wrap;word-break:break-word;border-radius:16px 16px 16px 4px;margin:0;padding:10px 16px;font-size:14px;line-height:1.6}.wh-m.me p{background:var(--ink);color:var(--canvas);border-radius:16px 16px 4px}.wh-m img{border-radius:12px;max-width:240px}.wh-mimg{cursor:zoom-in;border-radius:12px;display:block}.wh-mimg img{display:block}.wh-mimg:focus-visible{outline:2px solid var(--accent,currentColor);outline-offset:2px}.wh-m time{font:500 10px/1 var(--mono);color:var(--faint)}.wh-compose{border-top:1px solid var(--line);align-items:flex-end;gap:10px;padding:16px;display:flex}.wh-input{resize:none;border:1px solid var(--line);background:var(--canvas);min-height:40px;max-height:120px;color:var(--ink);font:inherit;border-radius:20px;outline:0;flex:1;padding:10px 16px;font-size:14px}.wh-input:focus{border-color:color-mix(in srgb, var(--ink) 22%, transparent)}.wh-send{background:var(--ink);height:40px;color:var(--canvas);border-radius:999px;padding:0 20px;font-size:14px;font-weight:600}.wh-send:disabled{opacity:.5}.tk-hist{padding-top:24px}.hs{max-width:980px;margin:0 auto}.hi-head{border-bottom:1px solid var(--line);justify-content:space-between;align-items:flex-end;gap:24px;padding-bottom:24px;display:flex}.hi-h1{font:600 44px/1 var(--serif);letter-spacing:.04em;margin:0}.hi-tools{align-items:center;gap:12px;display:flex}.hi-rec{height:30px;color:var(--muted);align-items:center;gap:10px;padding:0 4px;font-size:13px;display:inline-flex}.hi-rec i{background:var(--chip);width:34px;height:20px;box-shadow:var(--ring);transition:background-color .3s var(--ease-out);border-radius:999px;position:relative}.hi-rec i:after{content:"";background:var(--surface);width:14px;height:14px;box-shadow:var(--sh-xs);transition:transform .3s var(--ease-spring);border-radius:50%;position:absolute;top:3px;left:3px}.hi-rec[aria-checked=true] i{background:var(--accent);box-shadow:none}.hi-rec[aria-checked=true] i:after{background:#fff;transform:translate(14px)}.hi-rec:hover{color:var(--ink)}.hi-bar{justify-content:space-between;align-items:center;gap:16px;padding:20px 0 4px;display:flex}.hi-search{background:var(--chip);width:280px;height:36px;color:var(--faint);transition:box-shadow .2s var(--ease-out), background-color .2s var(--ease-out);border-radius:12px;align-items:center;gap:8px;padding:0 16px;display:flex}.hi-search:focus-within{background:var(--surface);box-shadow:var(--ring), var(--sh-xs)}.hi-search svg{flex:none;width:16px;height:16px}.hi-input{min-width:0;color:var(--ink);font:inherit;background:0 0;border:0;outline:0;flex:1;font-size:14px}.hi-input::-webkit-search-cancel-button{display:none}.hi-day{margin:32px 0 16px}.hi-group{flex-direction:column;margin:0;padding:0;list-style:none;display:flex;position:relative}.hi-group:before{content:"";background:var(--line);width:1px;position:absolute;top:14px;bottom:14px;left:75px}.hi-row{transition:opacity .3s var(--ease-out), transform .3s var(--ease-out);grid-template-columns:52px 46px minmax(0,1fr) 36px;align-items:center;padding:6px 0;display:grid;position:relative}.hi-row.out{opacity:0;transform:translate(12px)}.hi-time{font:500 12px/1 var(--mono);letter-spacing:.04em;color:var(--faint);text-align:right}.hi-dot{background:var(--canvas);width:9px;height:9px;box-shadow:0 0 0 1.5px color-mix(in srgb, var(--ink) 28%, transparent);z-index:1;transition:background-color .2s var(--ease-out), box-shadow .2s var(--ease-out);border-radius:50%;justify-self:center;position:relative}.hi-card{transition:background-color .3s var(--ease-out), box-shadow .3s var(--ease-out);border-radius:18px;grid-template-columns:176px minmax(0,1fr);align-items:center;gap:20px;padding:10px;display:grid}.hi-row:hover .hi-card{background:color-mix(in srgb, var(--surface) 86%, transparent);box-shadow:var(--ring), var(--sh-sm)}.hi-row:hover .hi-dot{background:var(--accent);box-shadow:0 0 0 4px color-mix(in srgb, var(--accent) 18%, transparent)}.hi-cover{aspect-ratio:16/9;background:var(--chip);border-radius:8px;display:block;position:relative;overflow:hidden}.hi-cover img{object-fit:cover;width:100%;height:100%;display:block}.hi-cover .dur{font:500 11px/1 var(--mono);color:#fff;background:#0000008c;border-radius:6px;padding:4px;position:absolute;bottom:8px;right:6px}.hi-live{font:600 10px/1 var(--mono);letter-spacing:.14em;color:#fff;background:#fb7299;border-radius:6px;padding:4px 6px;position:absolute;top:6px;left:6px}.hi-prog{background:#ffffff47;height:3px;position:absolute;bottom:0;left:0;right:0}.hi-prog i{background:var(--accent);height:100%;display:block}.hi-body{flex-direction:column;gap:10px;min-width:0;display:flex}.hi-title{font:600 18px/1.45 var(--serif);color:var(--ink);-webkit-line-clamp:2;transition:color .2s var(--ease-out);-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.hi-row:hover .hi-title{color:var(--accent)}.hi-meta{color:var(--muted);align-items:center;gap:8px;min-width:0;font-size:13px;display:flex}.hi-face{object-fit:cover;background:var(--chip);border-radius:50%;flex:none;width:20px;height:20px}.hi-up{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.hi-badge{background:var(--chip);color:var(--muted);border-radius:6px;flex:none;padding:2px 6px;font-size:11px}.hi-note{font:500 11px/1 var(--mono);letter-spacing:.04em;color:var(--faint);gap:16px;display:flex}.hi-kind{color:var(--accent-text);letter-spacing:.14em}.hi-del{width:30px;height:30px;color:var(--faint);opacity:0;transition:opacity .2s var(--ease-out), background-color .2s var(--ease-out), color .2s var(--ease-out);border-radius:50%;justify-self:end;place-items:center;display:grid}.hi-del svg{width:15px;height:15px}.hi-row:hover .hi-del,.hi-del:focus-visible{opacity:1}.hi-del:hover{background:var(--chip);color:var(--ink)}.hi-row.sk .hi-cover{aspect-ratio:16/9}.hi-row.sk .hi-time{background:var(--chip);border-radius:4px;justify-self:end;width:36px;height:10px}.hi-row.sk .line{background:var(--chip);border-radius:6px;width:70%;height:14px;margin-bottom:12px}.hi-row.sk .line.short{width:35%}.hi-list>.ms-empty{padding-top:100px}.tk-feed{padding-top:24px}.fd{grid-template-columns:248px minmax(0,680px) 264px;justify-content:center;align-items:start;gap:44px;display:grid}.fd-top{z-index:30;position:fixed;right:24px;bottom:28px;width:40px;height:40px;color:var(--muted);background:color-mix(in srgb, var(--surface) 88%, transparent);backdrop-filter:blur(14px) saturate(1.3);box-shadow:var(--ring), var(--sh-sm);border:0;border-radius:999px;cursor:pointer;opacity:0;pointer-events:none;place-items:center;display:grid;transform:translateY(10px) scale(.92);transition:opacity .2s var(--ease-out), transform .3s var(--ease-spring), color .15s var(--ease-out), background-color .15s var(--ease-out)}.fd-top[data-on]{opacity:1;pointer-events:auto;transform:none}.fd-top:hover{color:var(--ink);background:var(--surface)}.fd-top:active{transform:scale(.94)}.fd-top svg{width:18px;height:18px}@media (prefers-reduced-motion:reduce){.fd-top{transition:none}}.fd-side{flex-direction:column;gap:16px;min-width:0;display:flex;position:sticky;top:96px}.fd-card{background:color-mix(in srgb, var(--surface) 84%, transparent);box-shadow:var(--ring), var(--sh-xs);border-radius:20px;padding:20px}.fd-card .line{background:var(--chip);border-radius:6px;height:14px;margin:6px 0 12px}.fd-card .line.short{width:50%}.fd-card-h{justify-content:space-between;align-items:baseline;margin-bottom:12px;display:flex}.fd-card-h span{font:600 18px/1 var(--serif);letter-spacing:.04em}.fd-card-h b{font:500 11px/1 var(--mono);letter-spacing:.16em;color:var(--faint)}
.fd-left:empty{display:none}
.fd-live{padding:0 10px 4px}
.fd-live-head{display:flex;align-items:center;height:38px;margin-bottom:10px;color:var(--ink);font:600 15px/1.3 var(--serif);letter-spacing:.04em}

.fd-live-row{transition:background-color .2s var(--ease-out);border-radius:12px;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:12px;margin:0 -8px;padding:8px;display:grid}.fd-live-row:is(:hover,:focus-visible){background:color-mix(in srgb,var(--surface) 40%,transparent)}.fd-live-face{border-radius:50%;width:36px;height:36px;padding:2px;position:relative;box-shadow:0 0 0 1.5px #fb7299}.fd-live-face img{object-fit:cover;background:var(--chip);border-radius:50%;width:100%;height:100%;display:block}.fd-live-b{flex-direction:column;gap:4px;min-width:0;display:flex}.fd-live-b b{color:var(--ink);text-overflow:ellipsis;white-space:nowrap;font-size:14px;font-weight:600;overflow:hidden}.fd-live-b span{color:var(--muted);text-overflow:ellipsis;white-space:nowrap;font-size:12px;overflow:hidden}.fd-main{min-width:0;grid-column:2}.fd-head{justify-content:space-between;align-items:center;gap:20px;display:flex}.fd-h1{font:600 26px/1.25 var(--serif);letter-spacing:.02em;margin:0}.fd-post{background:var(--ink);width:38px;height:38px;flex:none;color:var(--canvas);transition:opacity .2s var(--ease-out);border-radius:50%;display:inline-grid;place-items:center}.fd-post:hover{opacity:.86}.fd-post svg{width:20px;height:20px}.fd-ups{gap:6px;margin:16px -6px 0;padding:4px 6px 10px;display:flex}.fd-ups-rail{position:relative;display:flex;flex:1;min-width:0;margin:-6px}.fd-ups-arrow{position:absolute;inset-block:0;width:min(40px,28%);padding:0;border:0;background:transparent;display:grid;place-items:center;opacity:0;transition:opacity .16s;cursor:pointer}.fd-ups-arrow[hidden]{display:none}.fd-ups-arrow.next{right:0}.fd-ups-arrow.prev{left:0}.fd-ups-arrow:is(:hover,:focus-visible){opacity:1}.fd-ups-arrow span{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--canvas);color:var(--ink);box-shadow:0 2px 10px #0003}.fd-ups-arrow span:before{content:"";width:8px;height:8px;border:solid currentColor;border-width:2px 2px 0 0;transform:translateX(-2px) rotate(45deg)}.fd-ups-arrow.prev span{transform:rotate(180deg)}.fd-ups-row{padding:6px;scrollbar-width:none;overscroll-behavior-x:contain;flex:1;gap:6px;min-width:0;display:flex;overflow-x:auto;-webkit-mask-image:linear-gradient(90deg,#000 92%,#0000);mask-image:linear-gradient(90deg,#000 92%,#0000)}.fd-ups-row[data-end]{-webkit-mask-image:none;mask-image:none}.fd-ups-row::-webkit-scrollbar{display:none}.fd-ups-search{cursor:text}.fd-ups-q{width:58px;height:18px;color:inherit;font:12px/18px var(--sans);text-align:center;background:0 0;border:0;outline:none;padding:0}.fd-ups-q::placeholder{color:var(--muted);opacity:1}.fd-ups-search:focus-within,.fd-ups-search:has(.fd-ups-q:not(:placeholder-shown)){background:var(--chip);width:132px}.fd-ups-search:focus-within .fd-ups-q,.fd-ups-q:not(:placeholder-shown){width:116px}.fd-ups-q::-webkit-search-cancel-button{display:none}.fd-ups-empty{color:var(--muted);align-self:center;padding:0 12px;font-size:13px}.fd-up{width:64px;color:var(--muted);transition:background-color .2s var(--ease-out), color .2s var(--ease-out);border-radius:14px;flex-direction:column;flex:none;align-items:center;gap:8px;padding:6px 0;display:flex;position:relative}.fd-up img,.fd-up-all{object-fit:cover;background:var(--chip);width:44px;height:44px;box-shadow:var(--ring);transition:box-shadow .2s var(--ease-out);border-radius:50%}.fd-up-all{color:var(--ink);place-items:center;display:grid}.fd-up-all svg{width:20px;height:20px}.fd-up-name{text-overflow:ellipsis;white-space:nowrap;max-width:58px;font-size:12px;overflow:hidden}.fd-up-face{width:44px;height:44px;display:block;position:relative}.fd-up.fresh .fd-up-face img{box-shadow:0 0 0 2px var(--canvas), 0 0 0 3.5px var(--accent)}.fd-up.fresh .fd-up-face:after{content:"";background:var(--accent);width:10px;height:10px;box-shadow:0 0 0 2px var(--canvas);border-radius:50%;position:absolute;top:0;right:0}.fd-up.fresh .fd-up-name,.fd-up:hover{color:var(--ink)}.fd-up[aria-pressed=true]{color:var(--ink);font-weight:600}.fd-up[aria-pressed=true] img,.fd-up[aria-pressed=true] .fd-up-all{box-shadow:0 0 0 2px var(--canvas), 0 0 0 3.5px var(--ink)}.fd-up.fresh:after{content:"";background:var(--accent);width:9px;height:9px;box-shadow:0 0 0 2px var(--canvas);border-radius:50%;position:absolute;top:6px;right:10px}.fd-bar{border-bottom:1px solid var(--line);margin-top:10px;padding-bottom:6px}.fd-tabs{gap:24px}.fd-tabs .tab{font-size:20px}
/* Attenuate detail under the navigation without tinting the text or avatars. */
.bg:not([data-mode=off]):has(~ .tk-feed) {
  --feed-center: 50%;
  --feed-fade: clamp(.29, calc(.85 - var(--bg-o, .6) * .56), .62);
  mask-image: radial-gradient(ellipse 620px 245px at var(--feed-center) 184px,
    rgb(0 0 0 / var(--feed-fade)) 0% 62%, #000 100%);
}
@media (width <= 1240px) {
  .bg:not([data-mode=off]):has(~ .tk-feed) {
    --feed-center: calc(50% + 138px);
  }
}
.bg:not([data-mode=off]) ~ .tk-feed :is(.fd-tabs,.fd-ups) {
  --faint: color-mix(in srgb, var(--ink) 88%, var(--canvas));
  --muted: var(--faint);
}
.fd-list{max-width:none;margin-top:0}.fd-hot-list{flex-direction:column;margin:0;padding:0;list-style:none;display:flex}.fd-hot-list a{color:var(--ink);border-top:1px solid color-mix(in srgb, var(--line) 60%, transparent);grid-template-columns:26px minmax(0,1fr);align-items:baseline;gap:8px;padding:8px 0;font-size:14px;display:grid}.fd-hot-list li:first-child a{border-top:0}.fd-hot-list a span{text-overflow:ellipsis;white-space:nowrap;transition:color .2s var(--ease-out);overflow:hidden}.fd-hot-list a:hover span{color:var(--accent)}.fd-hot-list i{font:500 11px/1 var(--mono);color:var(--faint);font-style:normal}.fd-hot-list i.hot{color:var(--accent-text)}@media (width<=1240px){.fd{grid-template-columns:232px minmax(0,1fr)}.fd-right{display:none}}.fd[data-hot-off] .fd-right{display:none}.tk-foot{padding:32px var(--g) 48px}@media (width<=900px){.sp-id{grid-template-columns:1fr;gap:24px;margin:-56px 4px 0}.vlist .card.vrow{grid-template-columns:32px 128px minmax(0,1fr) 0 0}.vr-note,.vr-go{display:none}.sp-side{grid-column:1/-1;align-items:flex-start}.sp-stat{align-items:flex-start}.ms{grid-template-columns:1fr;gap:24px}.ms-nav{flex-flow:wrap;position:static}.ms-h1{width:100%}}.fd-side{overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:var(--line) transparent;align-self:start;max-height:calc(100vh - 112px);margin:-2px;padding:2px;overflow-y:auto}.ms:has(.wh){grid-template-columns:168px minmax(0,1fr);gap:32px;max-width:1240px}.wh{grid-template-columns:248px minmax(0,1fr)}.wh-m{max-width:72%}.wh-m.them{flex-direction:row;align-items:flex-start;gap:10px}.wh-mface{background:var(--chip);border-radius:50%;flex:none;width:32px;height:32px;overflow:hidden}.wh-mface.ghost{visibility:hidden;background:0 0}.wh-mface img{object-fit:cover;width:100%;height:100%;display:block}.wh-mb{flex-direction:column;gap:4px;min-width:0;display:flex}.wh-m.me .wh-mb{align-items:flex-end}.wh-card{background:var(--surface);width:320px;max-width:100%;box-shadow:var(--ring), var(--sh-xs);color:var(--ink);transition:box-shadow .15s var(--ease-out), transform .15s var(--ease-out);border-radius:16px;flex-direction:column;display:flex;overflow:hidden}a.wh-card:hover{box-shadow:var(--ring), var(--sh-sm);transform:translateY(-1px)}.wh-card-cover{aspect-ratio:16/9;object-fit:cover;background:var(--chip);width:100%;display:block;border-radius:0!important;max-width:none!important}.wh-card-b{flex-direction:column;gap:8px;padding:12px 16px 14px;display:flex}.wh-card-b b{font-size:14px;font-weight:600;line-height:1.45}.wh-card-d{color:var(--muted);white-space:pre-wrap;word-break:break-word;-webkit-line-clamp:6;-webkit-box-orient:vertical;font-size:13px;line-height:1.6;display:-webkit-box;overflow:hidden}.wh-card dl{grid-template-columns:auto minmax(0,1fr);gap:4px 12px;margin:0;font-size:12px;display:grid}.wh-card dt{color:var(--faint)}.wh-card dd{color:var(--ink);word-break:break-word;margin:0}.wh-card-go{color:var(--accent-text,var(--accent));font-size:12px;font-weight:500}.hi-up.link{cursor:pointer;transition:color .15s var(--ease-out);border-radius:4px}.hi-up.link:hover{color:var(--accent-text,var(--accent));text-underline-offset:3px;text-decoration:underline}.hi-bar-r{align-items:center;gap:12px;display:flex}.hs.dense .hi-group{grid-template-columns:repeat(auto-fill,minmax(208px,1fr));gap:8px 16px;display:grid}.hs.dense .hi-group:before,.hs.dense .hi-dot{display:none}.hs.dense .hi-row{padding:0;display:block}.hs.dense .hi-time{z-index:2;color:#fff;background:#0000008c;border-radius:6px;width:auto;padding:2px 6px;font-size:11px;position:absolute;top:18px;left:18px}.hs.dense .hi-card{border-radius:14px;grid-template-columns:1fr;gap:8px;padding:8px}.hs.dense .hi-body{gap:4px}.hs.dense .hi-title{-webkit-line-clamp:2;font-size:14px;line-height:1.45}.hs.dense .hi-note{display:none}.hs.dense .hi-del{z-index:2;position:absolute;top:14px;right:14px}.wh-noface{background:var(--chip);color:var(--muted);border-radius:50%;place-items:center;display:grid}.wh-noface svg{width:18px;height:18px}.sp-q{background:var(--chip);width:200px;height:36px;color:var(--muted);transition:box-shadow .2s var(--ease-out), background-color .2s var(--ease-out), width .3s var(--ease-out);cursor:text;border-radius:99em;align-items:center;gap:8px;padding:0 12px;display:flex;box-shadow:inset 0 0 0 1px #0000}.sp-q[hidden]{display:none}.sp-q svg{flex:none;width:16px;height:16px}.sp-q:focus-within{background:var(--surface);width:260px;color:var(--ink);box-shadow:inset 0 0 0 1px color-mix(in srgb, var(--ink) 24%, transparent), 0 0 0 4px color-mix(in srgb, var(--ink) 6%, transparent)}.sp-q-in{min-width:0;height:100%;color:var(--ink);font:13px/1 var(--sans);background:0 0;border:0;outline:0;flex:1}.sp-q-in::placeholder{color:var(--faint)}.sp-q-in::-webkit-search-cancel-button{display:none}.sp-tools{flex-wrap:wrap}.sp-dyn-q[hidden],.sp-date[hidden],.sp-dyn-note[hidden],.sp-dyn-more[hidden],.sp-q-x[hidden]{display:none}.sp-date{width:auto;min-width:178px}.sp-date:focus-within{width:auto}.sp-date-in{color-scheme:light dark;font-family:var(--mono);letter-spacing:.01em;padding:0 2px}.sp-date-in::-webkit-calendar-picker-indicator{opacity:.5;cursor:pointer;margin-right:0}.sp-q-x{flex:none;width:18px;height:18px;color:var(--faint);background:0 0;border:0;border-radius:50%;cursor:pointer;display:grid;place-items:center;padding:0;font:400 14px/1 var(--sans);transition:color .15s var(--ease-out), background-color .15s var(--ease-out)}.sp-q-x:hover{color:var(--ink);background:var(--surface)}.sp-dyn-note{font:500 12px/1 var(--mono);letter-spacing:.02em;color:var(--faint);white-space:nowrap}.sp-dyn-more{flex:none}.dy-list>.dy[data-dyn-hide]{display:none}.sp-dyn{flex:none;position:relative}.sp-dyn[hidden]{display:none}.sp-sug{z-index:20;background:var(--surface);border:1px solid var(--line);border-radius:12px;width:max(100%,300px);max-height:min(360px,60vh);overflow-y:auto;box-shadow:0 18px 40px -18px #00000059,0 2px 8px #00000014;flex-direction:column;gap:2px;padding:6px;display:flex;position:absolute;top:calc(100% + 6px);left:0}.sp-sug[hidden]{display:none}.sp-sug-i{color:var(--muted);cursor:pointer;border-radius:8px;align-items:center;gap:10px;padding:8px 10px;font:13px/1.45 var(--sans);display:flex}.sp-sug-i:hover{color:var(--ink);background:var(--chip)}.sp-sug-i[data-on]{color:var(--ink);background:var(--chip)}.sp-sug-t{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.sp-sug-m{flex:none;color:var(--faint);font:500 11px/1 var(--mono);letter-spacing:.02em}.sp-hl{background:color-mix(in srgb, var(--accent) 26%, transparent);color:inherit;border-radius:3px;padding:1px;box-decoration-break:clone}.sp-dyn-stop{flex:none}.sp-dyn-stop[hidden]{display:none}.sp-flash{animation:sp-flash 1.6s var(--ease-out)}@keyframes sp-flash{0%{background-color:color-mix(in srgb, var(--accent) 10%, transparent)}to{background-color:transparent}}@media (prefers-reduced-motion:reduce){.sp-q{transition:none}}.sp-bar.stuck .tabs{background-color:color-mix(in srgb, var(--canvas) 90%, transparent)}.sp-bar.stuck .tab-n{display:none}.sp-bar.stuck .sp-q:not(:focus-within),.sp-bar.stuck .sp-sort{background-color:color-mix(in srgb, var(--canvas) 90%, transparent);box-shadow:var(--ring), var(--sh-sm)}.lb{z-index:2147483000;color:#fff;opacity:0;transition:opacity .2s var(--ease-out);background:#0a0a0bf0;--lb-edge:64px;grid-template-columns:minmax(0,1fr);grid-template-rows:var(--lb-edge) minmax(0,1fr) var(--lb-edge);display:grid;position:fixed;inset:0}.lb:has(>.lb-thumbs){--lb-edge:80px}.lb[data-open]{opacity:1}.lb-top{align-items:center;gap:8px;padding:0 20px;display:flex}.lb-sp{flex:1}.lb-count{font:500 13px/1 var(--mono);color:#ffffffb8}.lb-btn{color:#fff;height:32px;font:500 13px/32px var(--sans);cursor:pointer;background:#ffffff1a;border:0;border-radius:16px;padding:0 14px;text-decoration:none;transition:background .15s}.lb-btn:hover{background:#ffffff2e}.lb-stage{container-type:size;justify-content:center;align-items:center;min-height:0;padding:0 72px;display:flex;position:relative}.lb-img{object-fit:contain;border-radius:8px;max-width:100%;max-height:100%;box-shadow:0 8px 40px #00000080}.lb-nav{z-index:1;color:#fff;width:44px;height:44px;font:300 28px/40px var(--sans);cursor:pointer;background:#10182088;border:1px solid #ffffff40;border-radius:50%;transition:background .15s;position:absolute;top:50%;translate:0 -50%}.lb-nav:before{content:"";position:absolute;inset:calc(22px - 50cqh) -16px}.lb-nav:hover{background:#101820ce}.lb-nav.prev{left:16px}.lb-nav.next{right:16px}.lb-thumbs{scrollbar-width:none;justify-content:safe center;align-items:center;gap:8px;padding:0 20px;display:flex;overflow-x:auto}.lb-th{opacity:.5;cursor:pointer;background:#ffffff0f;border:0;border-radius:8px;flex:none;width:56px;height:56px;padding:0;transition:opacity .15s,box-shadow .15s;overflow:hidden}.lb-th img{object-fit:cover;width:100%;height:100%;display:block}.lb-th:hover{opacity:.8}.lb-th[data-on]{opacity:1;box-shadow:0 0 0 2px #fff}.dy-text.fold{-webkit-line-clamp:8;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}.dy-more{width:fit-content;color:var(--accent-text);font:500 14px/24px var(--sans);cursor:pointer;background:0 0;border:0;place-self:flex-start start;margin:4px 0 0;padding:0;display:block}.dy-more:hover{text-decoration:underline}.dy[data-href],.dy[data-href] .dy-body,.dy[data-href] .dy-stat{cursor:pointer}.dy-cmt{color:inherit;transition:color .15s var(--ease-out),background-color .15s var(--ease-out);border-radius:999px;padding:10px 14px;display:inline-flex;align-items:center;gap:8px;text-decoration:none}.dy-cmt:hover{color:var(--accent);background:var(--chip)}.dy-cmt:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.dy-pics a{cursor:zoom-in;position:relative}.dy-pics-more{color:#fff;font:500 20px/1 var(--mono);border-radius:inherit;background:#00000080;place-items:center;display:grid;position:absolute;inset:0}.dy-like,.dy-act{appearance:none;background:0 0;border:0;border-radius:999px;color:inherit;cursor:pointer;font:inherit;letter-spacing:inherit;padding:10px 14px;display:inline-flex;align-items:center;gap:8px;transition:color .15s var(--ease-out),background-color .15s var(--ease-out)}.dy-like svg,.dy-act svg,.dy-cmt svg{width:22px;height:22px;flex:none}.dy-n{font-variant-numeric:tabular-nums;line-height:1}.dy-like[aria-pressed=true] svg{fill:currentColor;fill-opacity:.18}.dy-like:hover,.dy-act:hover{color:var(--accent);background:var(--chip)}.dy-like:active,.dy-act:active{transform:scale(.97)}.dy-like:focus-visible,.dy-act:focus-visible{outline:2px solid var(--accent);outline-offset:2px}.dy-like[aria-pressed=true],.dy-act[aria-expanded=true]{color:var(--accent);font-weight:600}.dy-like:disabled,.dy-act:disabled{opacity:.55;cursor:default}.dy-cmts{border-top:1px solid var(--line);gap:12px;margin-top:14px;padding-top:12px;display:grid}.dy.with-by .dy-cmts{padding-left:56px}.dy-cmts-list{margin:0;padding:0;list-style:none;gap:14px;display:grid}.dy-cmt-row{grid-template-columns:30px minmax(0,1fr);align-items:start;gap:10px;display:grid}.dy-cmt-face{background:var(--chip);object-fit:cover;border-radius:50%;width:30px;height:30px}.dy-cmt-face-w{width:30px;height:30px;display:block;position:relative}.dy-cmt-pend{object-fit:contain;width:13px;height:13px;position:absolute;left:-2px;bottom:-2px}.dy-cmt-b{min-width:0;grid-column:2}.dy-cmt-h{align-items:baseline;gap:8px;display:flex}.dy-cmt-h b{color:var(--muted);font:600 14px/1.4 var(--sans)}.dy-cmt-time,.dy-cmt-like,.dy-cmt-reply{color:var(--faint);font:400 14px/1.5 var(--sans)}.dy-cmt-like{align-items:center;gap:4px;display:inline-flex}.dy-cmt-like svg{width:18px;height:18px;flex:none}.dy-cmt-t{color:var(--ink);white-space:pre-wrap;overflow-wrap:anywhere;-webkit-line-clamp:6;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;margin:4px 0 0;font-size:16px;line-height:1.8}.dy-cmt-emo{vertical-align:-3px;width:19px;height:19px;margin:0 1px}.dy-cmt-emo.big{vertical-align:-14px;width:44px;height:44px;margin:0 3px}.dy-cmt-meta{display:flex;align-items:center;gap:16px;margin-top:7px}
.dy-cmt-pics{margin-top:8px}
.dy-cmt-pics .dy-pics.n1{grid-template-columns:minmax(0,240px)}
.dy-cmt-pics .dy-pics.n1 img{height:auto;max-height:180px;object-fit:contain}
.dy-cmt-pics .dy-pics.n2{grid-template-columns:repeat(2,minmax(0,88px))}
.dy-cmt-pics .dy-pics.n3{grid-template-columns:repeat(3,minmax(0,88px))}
.dy-cmt-pics .dy-pics a{border-radius:8px}
.dy-thread:not(:empty){margin-top:14px}
.app:not(.flat-replies) .dy-thread .dy-cmt-row{order:var(--reply-order)}
.app:not(.flat-replies) .dy-thread .dy-cmt-row[data-depth]{--indent:clamp(14px,2vw,28px);--branch:calc(var(--depth)*var(--indent));position:relative;padding-left:var(--branch)}
.app:not(.flat-replies) .dy-thread .dy-cmt-row[data-depth]::before{content:"";position:absolute;inset:-7px auto -7px 3px;width:var(--branch);background:repeating-linear-gradient(to right,var(--line) 0 1px,transparent 1px var(--indent));pointer-events:none}
.dy-cmt-meta{flex-wrap:wrap;row-gap:4px}
.dy-cmt-meta button,.dy-cmt-editor button{cursor:pointer}
.dy-cmt-meta button:hover,.dy-cmt-like[aria-pressed=true]{color:var(--accent-text)}
.dy-cmt-meta button:disabled,.dy-cmt-editor button:disabled{opacity:.55;cursor:default}
.dy-cmt-notice:not(:empty){color:var(--muted);font-size:13px;margin-top:6px}
.dy-cmt-editor{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin-top:8px}
.dy-cmt-editor textarea{width:100%;min-width:0;box-sizing:border-box;resize:vertical;padding:10px 12px;border-radius:10px;border:1px solid var(--line);font:400 16px/1.6 var(--sans);background:var(--chip);color:var(--ink)}
.dy-cmt-editor textarea:focus{outline:1px solid var(--accent)}
.dy-cmt-editor button{color:var(--muted);padding:6px 14px;border-radius:8px;font-size:14px}
.dy-cmt-editor .dy-cmt-send{background:var(--accent);color:white}
.dy-thread .dy-cmt-row{grid-template-columns:24px minmax(0,1fr);gap:8px}
.dy-thread .dy-cmt-face-w,.dy-thread .dy-cmt-face{width:24px;height:24px}
.dy-thread .dy-cmt-h,.dy-thread .dy-cmt-t{display:inline;margin:0;font-size:16px;line-height:1.8}
.dy-thread .dy-cmt-h{margin-right:10px}
.dy-cmt-sub{color:var(--faint);margin:8px 14px 0 0;font:500 13px/1.6 var(--sans);cursor:pointer}
.dy-cmt-sub:hover:not(:disabled){color:var(--accent-text)}.dy-cmts-note{color:var(--faint);margin:0;font:500 12.5px/1.6 var(--sans)}.dy-cmts .dy-cmts-link{color:var(--faint);text-align:center;border-top:1px solid var(--line);padding:14px 0 2px;font:500 14px/1.5 var(--sans);text-decoration:none}
.dy-cmts .dy-cmts-link:hover{color:var(--muted)}.dy-toast{z-index:60;position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:color-mix(in srgb,var(--ink) 90%,transparent);color:var(--canvas);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:var(--sh-md,0 8px 24px #0000002e);border-radius:999px;padding:10px 18px;font:500 13px/1.4 var(--sans);animation:dy-toast-in .3s cubic-bezier(.3,1.3,.5,1)}.dy-toast.out{opacity:0;transition:opacity .3s var(--ease-out)}@keyframes dy-toast-in{0%{opacity:0;transform:translate(-50%,10px) scale(.96)}}`,
  g = class {
    settings;
    host;
    root;
    app;
    main;
    head;
    filter;
    sunMoon;
    bg = new m();
    panel;
    fadeTimer = 0;
    media = matchMedia(`(prefers-color-scheme: dark)`);
    constructor(r, u) {
      ((this.settings = r),
        (this.host = t(`div`, { id: `biliglade-root` })),
        (this.root = this.host.attachShadow({ mode: `open` })),
        this.root.append(
          t(
            `style`,
            {},
            f +
              `
` +
              h,
          ),
        ),
        (this.filter = new n(r)),
        (this.panel = i(
          () => this.settings,
          () => this.bg.shader,
        )));
      let g = c(() => this.app, this.filter);
      ((this.palette = cp([
        { id: `fav`, title: `打开收藏夹`, cat: `操作`, icon: e.fav, keys: [`收藏`, `fav`], run: p },
        {
          id: `later`,
          title: `打开稍后再看`,
          cat: `操作`,
          icon: e.later,
          keys: [`稍后`, `later`],
          run: () => g.open(),
        },
        {
          id: `setting`,
          title: `打开设置`,
          cat: `操作`,
          icon: e.gear,
          keys: [`设置`, `settings`],
          run: () => this.panel.sheet.open(),
        },
        {
          id: `top`,
          title: `回到顶部`,
          cat: `操作`,
          icon: e.arrow,
          keys: [`顶部`, `top`],
          run: () => this.app.scrollTo({ top: 0, behavior: this.settings.reduceMotion ? `auto` : `smooth` }),
        },
        {
          id: `home`,
          title: `首页`,
          cat: `跳转`,
          icon: e.moments,
          run: () => window.open(`https://www.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `zone`,
          title: `分区`,
          cat: `跳转`,
          icon: e.zone,
          run: () => window.open(`https://www.bilibili.com/anime/`, `_blank`, `noopener`),
        },
        {
          id: `live`,
          title: `直播`,
          cat: `跳转`,
          icon: e.live,
          run: () => window.open(`https://live.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `msg`,
          title: `消息`,
          cat: `跳转`,
          icon: e.message,
          run: () => window.open(`https://message.bilibili.com/`, `_blank`, `noopener`),
        },
        {
          id: `history`,
          title: `观看历史`,
          cat: `跳转`,
          icon: e.history,
          run: () => window.open(`https://www.bilibili.com/history`, `_blank`, `noopener`),
        },
        {
          id: `upload`,
          title: `投稿`,
          cat: `跳转`,
          icon: e.upload,
          run: () =>
            window.open(`https://member.bilibili.com/platform/upload/video/frame`, `_blank`, `noopener`),
        },
        {
          id: `off`,
          title: `本次回到 B 站原版`,
          cat: `操作`,
          icon: e.exit,
          keys: [`原版`, `关闭`],
          run: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
      ])),
        (this.head = a({
          onTheme: () => this.toggleTheme(),
          onSearch: (e) => this.palette.open(e),
          msgRemind: () => this.settings.msgRemind,
          filter: this.filter,
          tabs: [
            s[0],
            s[1],
            s[2],
            `separator`,
            s[3],
            s[4],
            `separator`,
            s[5],
            { ...s[6], run: () => this.panel.sheet.open() },
          ],
        })),
        (this.sunMoon = this.head.sunMoon),
        (this.main = t(`main`, { class: `main tk tk-${u}` })));
      let _ = t(
        `button`,
        {
          class: `ghost small`,
          type: `button`,
          onclick: () => {
            (sessionStorage.setItem(`biliglade:off`, `1`), location.reload());
          },
        },
        `本次回到 B 站原版`,
      );
      ((this.app = t(
        `div`,
        { class: `app` },
        this.bg.el,
        this.head.el,
        this.main,
        t(`footer`, { class: `foot tk-foot` }, _, t(`span`, {}, `非 B 站官方`)),
        this.panel.sheet.el,
        g.el,
        this.palette.el,
      )),
        this.app.addEventListener(`biliglade:sheet`, () => {
          let e = !!this.app.querySelector(`.sheet-layer[data-open="true"]`);
          (this.app.classList.toggle(`sheeted`, e), this.bg.hold(`sheet`, e));
        }),
        this.app.classList.toggle("flat-replies", this.settings.replyTree === false), this.root.append(this.app));
      let v = o(this.root);
      (this.head.glass.forEach((e) => d(e, v)),
        d(this.head.thumb, v, { blur: 2, strength: 0.4 }),
        this.applyTheme(),
        this.media.addEventListener(`change`, () => this.applyTheme()));
      let y = 0,
        b = () => {
          (y || this.bg.hold(`scroll`, !0),
            clearTimeout(y),
            (y = window.setTimeout(() => {
              ((y = 0), this.bg.hold(`scroll`, !1));
            }, 160)));
        };
      (this.app.addEventListener(`scroll`, b, { passive: !0 }),
        window.addEventListener(`scroll`, b, { passive: !0 }));
    }
    glass(e) {
      d(e, o(this.root));
    }
    update(e) {
      let t = this.settings;
      ((this.settings = e),
        this.app.classList.toggle("flat-replies", e.replyTree === false), this.filter.update(e),
        (t.reduceMotion !== e.reduceMotion ||
          t.theme !== e.theme ||
          t.palette !== e.palette ||
          JSON.stringify(t.bg) !== JSON.stringify(e.bg)) &&
          this.applyTheme(),
        this.head.setMsgRemind(e.msgRemind),
        this.panel.sync(e));
    }
    resolved() {
      let e = this.settings.theme;
      return e === `auto` ? (this.media.matches ? `dark` : `light`) : e;
    }
    applyTheme() {
      let e = this.resolved();
      ((this.app.dataset.theme = e),
        (this.app.dataset.palette = this.settings.palette),
        (this.app.dataset.bg = this.settings.bg.mode),
        this.app.classList.toggle(`biliglade-reduce`, this.settings.reduceMotion),
        (document.documentElement.style.background = e === `dark` ? `#111` : `#f5f4f1`),
        this.sunMoon.set(e, !r()),
        this.bg.apply(this.settings.bg, e, this.settings.palette).then(() => this.panel.sync(this.settings)));
    }
    async toggleTheme() {
      let e = this.resolved() === `dark` ? `light` : `dark`;
      (r() ||
        (this.app.classList.add(`theme-fading`),
        this.app.style.setProperty(`--fade`, `${this.sunMoon.duration}ms`),
        clearTimeout(this.fadeTimer),
        (this.fadeTimer = window.setTimeout(
          () => this.app.classList.remove(`theme-fading`),
          this.sunMoon.duration + 100,
        ))),
        (this.settings = { ...this.settings, theme: e }),
        this.applyTheme(),
        await u({ theme: e }));
    }
  },
  _ = () => document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1] ?? ``,
  v = (e) =>
    String(e ?? ``)
      .replace(/^\/\//, `https://`)
      .replace(/^http:/, `https:`);
export { _ as n, v as r, g as t };
