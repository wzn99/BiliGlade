import { It as postFav } from "./chunk-CddtFuE1.js";
import {
  C as e,
  G as t,
  H as n,
  I as r,
  J as i,
  K as a,
  N as o,
  S as s,
  X as c,
  b as l,
  o as u,
  q as d,
  st as f,
  w as p,
  wt as m,
  x as h,
} from "./chunk-CddtFuE1.js";
import { c as g, i as _, l as v, n as y, o as b, s as x, t as S, u as C } from "./chunk-suQ7mXgq.js";
import { n as w, t as T } from "./chunk-B8W-T82E.js";
import { n as E, t as D } from "./chunk-B_kxoJ70.js";
var O = `biliglade:space-layout`,
  k = class {
    mid;
    shell;
    tab;
    bgmType = 1;
    bgmStatus = 0;
    bgmCount = {};
    bgmCountP = {};
    order = `pubdate`;
    page = 1;
    offset = ``;
    done = !1;
    loading = !1;
    gen = 0;
    list;
    status;
    sentinel;
    sort;
    layoutSeg;
    layout = localStorage.getItem(O) === `list` ? `list` : `grid`;
    info = null;
    q = ``;
    dq = ``;
    dWhen = ``;
    scanning = !1;
    scanPages = 0;
    dynItems = [];
    dynEls = new WeakMap();
    searchBox;
    dynBox;
    dateBox;
    dateClear;
    dynNote;
    dynMore;
    dynStop;
    dynSug;
    dynX;
    sugRows = [];
    sugIdx = -1;
    sugOff = !1;
    scanId = 0;
    dynNode = new Map();
    dynCache = new WeakMap();
    pageCache = new Map();
    jumpState = ``;
    jumpDay = ``;
    seeking = !1;
    recent = {};
    recentRequests = {};
    homeGrid;
    homeCount = 0;
    constructor(e, t, n) {
      ((this.mid = t), (this.shell = new D(e, `space`)), (this.tab = n));
      if (n === "bangumi") {
        const query = new URLSearchParams(location.search);
        if (query.get("follow_status") === "2") this.bgmStatus = 2;
        if (query.get("type") === "2") this.bgmType = 2;
      }
      this.render();
    }
    update(e) {
      this.shell.update(e);
    }
    render() {
      let e = this.shell,
        t = i(
          `section`,
          { class: `sp-hero` },
          i(`div`, { class: `sp-banner` }),
          i(
            `div`,
            { class: `sp-id sk-id` },
            i(
              `div`,
              { class: `sp-who` },
              i(`div`, { class: `line eb` }),
              i(`div`, { class: `line` }),
              i(`div`, { class: `line short` }),
            ),
          ),
        ),
        r = i(`div`, { class: `tabs`, role: `tablist` }),
        a = (e, t) => {
          let n = i(
            `button`,
            {
              class: `tab`,
              role: `tab`,
              type: `button`,
              "aria-selected": String(e === this.tab),
              onclick: () => this.switchTab(e),
            },
            t,
          );
          return ((n.dataset.tab = e), n);
        };
      r.append(
        a(`home`, `主页`),
        a(`video`, `视频`),
        a(`season`, `合集和系列`),
        a(`fav`, `收藏`),
        a(`bangumi`, `追番追剧`),
        a(`dynamic`, `动态`),
      );
      let o = i(`input`, {
          type: `search`,
          class: `sp-q-in`,
          placeholder: `搜索 TA 的视频`,
          "aria-label": `搜索 TA 的视频`,
          autocomplete: `off`,
        }),
        s = 0,
        d = () => {
          let e = o.value.trim();
          e !== this.q && ((this.q = e), this.reload());
        };
      (o.addEventListener(`input`, () => {
        (clearTimeout(s), (s = window.setTimeout(d, 400)));
      }),
        o.addEventListener(`keydown`, (e) => {
          (e.stopPropagation(),
            e.key === `Enter` && (clearTimeout(s), d()),
            e.key === `Escape` && ((o.value = ``), clearTimeout(s), d()));
        }),
        (this.searchBox = i(`label`, { class: `sp-q` }, c(n.search), o)),
        (() => {
          let inp = i(`input`, {
              type: `search`,
              class: `sp-q-in`,
              placeholder: `搜索 TA 的动态`,
              "aria-label": `搜索 TA 的动态`,
              autocomplete: `off`,
              enterkeyhint: `search`,
              role: `combobox`,
              "aria-expanded": `false`,
              "aria-controls": `sp-sug`,
            }),
            deb = 0,
            apply = () => {
              let t = inp.value.trim();
              (t !== this.dq && ((this.dq = t), (this.sugIdx = -1), this.applyDynFilter()),
                (this.dynMore.hidden = !0),
                this.renderSug());
            },
            search = () => {
              (apply(), this.scanDyn(!1));
            };
          ((this.dynInp = inp),
            (this.dynX = i(
              `button`,
              {
                class: `sp-q-x sp-dyn-x`,
                type: `button`,
                "aria-label": `清除搜索`,
                title: `清除搜索`,
                hidden: ``,
              },
              `×`,
            )),
            this.dynX.addEventListener(`click`, (e) => {
              (e.preventDefault(),
                e.stopPropagation(),
                (inp.value = ``),
                (this.dq = ``),
                (this.sugIdx = -1),
                this.closeSug(),
                this.applyDynFilter(),
                inp.focus());
            }),
            (this.dynSug = i(`div`, {
              class: `sp-sug`,
              id: `sp-sug`,
              role: `listbox`,
              "aria-label": `搜索建议`,
              hidden: ``,
            })),
            this.shell.app?.addEventListener(
              `scroll`,
              () => {
                this.dynSug && !this.dynSug.hidden && this.closeSug();
              },
              { passive: !0 },
            ),
            (this.dynBox = i(
              `div`,
              { class: `sp-dyn` },
              i(
                `label`,
                { class: `sp-q sp-dyn-q`, title: `在 TA 的动态里搜文字` },
                c(n.search),
                inp,
                this.dynX,
              ),
              this.dynSug,
            )),
            inp.addEventListener(`input`, () => {
              ((this.dynX.hidden = !inp.value),
                (this.sugOff = !1),
                this.renderSug(inp.value),
                clearTimeout(deb),
                (deb = window.setTimeout(() => apply(), 220)));
            }),
            inp.addEventListener(`focus`, () => {
              ((this.dynX.hidden = !inp.value), (this.sugOff = !1), this.renderSug());
            }),
            inp.addEventListener(`blur`, () => {
              window.setTimeout(() => this.closeSug(), 160);
            }),
            inp.addEventListener(`keydown`, (e) => {
              if ((e.stopPropagation(), e.key.startsWith(`Arrow`))) {
                if (!this.dynSug || this.dynSug.hidden) return;
                let t = this.sugRows || [];
                if (!t.length) return;
                (e.preventDefault(),
                  (this.sugIdx = (this.sugIdx + (e.key === `ArrowDown` ? 1 : -1) + t.length) % t.length),
                  this.paintSug());
                return;
              }
              e.key === `Enter`
                ? (e.preventDefault(),
                  clearTimeout(deb),
                  this.sugRows?.[this.sugIdx]
                    ? (this.closeSug(), this.revealDyn(this.sugRows[this.sugIdx].it))
                    : search())
                : e.key === `Escape` &&
                  (clearTimeout(deb),
                  (inp.value = ``),
                  (this.dynX.hidden = !0),
                  (this.dq = ``),
                  (this.sugIdx = -1),
                  this.closeSug(),
                  this.applyDynFilter());
            }));
        })(),
        (() => {
          let e = i(`input`, {
            type: `date`,
            class: `sp-q-in sp-date-in`,
            "aria-label": `按时间查找动态`,
            title: `只看这一天的动态`,
          });
          (e.addEventListener(`input`, () => {
            ((this.dWhen = e.value || ``),
              (this.dynMore.hidden = !0),
              this.applyDynFilter(),
              this.dWhen && this.seekDate());
          }),
            e.addEventListener(`keydown`, (t) => {
              (t.stopPropagation(),
                t.key === `Escape` &&
                  ((e.value = ``), (this.dWhen = ``), (this.jumpDay = ``), this.applyDynFilter()));
            }),
            (this.dateClear = i(
              `button`,
              { class: `sp-q-x`, type: `button`, "aria-label": `清除时间`, title: `清除时间`, hidden: `` },
              `×`,
            )),
            this.dateClear.addEventListener(`click`, (t) => {
              (t.preventDefault(),
                t.stopPropagation(),
                (e.value = ``),
                (this.dWhen = ``),
                (this.jumpDay = ``),
                this.applyDynFilter(),
                this.jumpState === `yes` && this.reload());
            }),
            (this.dateBox = i(
              `label`,
              { class: `sp-q sp-date`, title: `按时间查找` },
              c(n.history),
              e,
              this.dateClear,
            )));
        })(),
        (this.sort = l(
          [
            [`pubdate`, `最新发布`],
            [`click`, `最多播放`],
          ],
          this.order,
          (e) => {
            ((this.order = e), this.reload());
          },
        )),
        this.sort.classList.add(`sp-sort`),
        (this.layoutSeg = l(
          [
            [`grid`, `网格`],
            [`list`, `列表`],
          ],
          this.layout,
          (e) => {
            ((this.layout = e), localStorage.setItem(O, e), this.reload());
          },
        )),
        this.layoutSeg.classList.add(`sp-sort`, `sp-layout`),
        (this.dynNote = i(`span`, { class: `sp-dyn-note`, hidden: `` })),
        (this.dynMore = i(
          `button`,
          { class: `ghost small sp-dyn-more`, type: `button`, hidden: `` },
          `继续检索`,
        )),
        this.dynMore.addEventListener(`click`, () => {
          ((this.dynMore.hidden = !0), this.scanDyn(!0));
        }),
        (this.dynStop = i(
          `button`,
          { class: `ghost small sp-dyn-stop`, type: `button`, hidden: `` },
          `停止`,
        )),
        this.dynStop.addEventListener(`click`, () => {
          ((this.scanId = (this.scanId || 0) + 1), (this.scanning = !1), this.applyDynFilter());
        }));
      let f = i(
        `div`,
        { class: `bar sp-bar` },
        i(
          `div`,
          { class: `bar-row` },
          r,
          i(
            `div`,
            { class: `sp-tools` },
            this.searchBox,
            this.dynBox,
            this.dateBox,
            this.sort,
            this.layoutSeg,
            this.dynNote,
            this.dynMore,
            this.dynStop,
          ),
        ),
      );
      ((this.list = i(`section`, { class: `grid` })),
        (this.status = i(`div`, { class: `status` })),
        (this.sentinel = i(`div`, { class: `sentinel` })),
        u(this.list, () => e.settings.hoverPreview));
      let p = i(`div`, { class: `bar-mark`, "aria-hidden": `true` });
      (e.main.append(t, p, f, this.list, this.status, this.sentinel),
        new IntersectionObserver(
          ([e]) => {
            f.classList.toggle(`stuck`, !e.isIntersecting && e.boundingClientRect.top < 80);
          },
          { root: e.app, rootMargin: `-72px 0px 0px 0px`, threshold: 0 },
        ).observe(p));
      const loadProfile = async () => {
        let profile;
        try {
          profile = await x(this.mid);
        } catch (err) {
          const retry = i(
            "button",
            {
              type: "button",
              class: "ghost small",
              onclick: () => {
                retry.disabled = true;
                retry.textContent = "正在重试…";
                loadProfile();
              },
            },
            "重试",
          );
          const failed = i(
            "section",
            { class: "sp-hero" },
            i("div", { class: "sp-banner" }),
            i(
              "div",
              { class: "sp-id" },
              i(
                "div",
                { class: "sp-who" },
                i("h1", {}, "UID " + this.mid),
                i("p", { class: "sp-sign" }, err.message),
                retry,
              ),
            ),
          );
          t.replaceWith(failed);
          t = failed;
          return;
        }
        this.info = profile;
        t.replaceWith(this.hero(profile));
        document.title = profile.name + "的个人空间-哔哩哔哩";
        this.paintTabs(r);
        this.selfTabs(r);
      };
      loadProfile();
      (new IntersectionObserver(
        (e) => {
          e.some((e) => e.isIntersecting) && !this.dynActive() && this.load();
        },
        { root: e.app, rootMargin: `900px 0px` },
      ).observe(this.sentinel),
        this.shell.filter.onChange(() => this.applyFilters()),
        this.applyTabUi());
      for (let [e, t] of [
        [`coin`, `最近投币`],
        [`like`, `最近点赞`],
      ])
        this.recentRequests[e] = g(this.mid, e)
          .then((n) => {
            if (!n?.length) {
              this.tab === e && this.switchTab(`video`);
              return;
            }
            this.recent[e] = n;
            let o = a(e, t);
            (o.append(i(`span`, { class: `tab-n` }, String(n.length))),
              (e === `like`
                ? (r.querySelector(`[data-tab=coin]`) ?? r.querySelector(`[data-tab=dynamic]`))
                : r.querySelector(`[data-tab=dynamic]`)
              )?.after(o),
              o.setAttribute(`aria-selected`, String(this.tab === e)));
          })
          .catch(() => {});
      this.load();
    }
    applyFilters() {
      let e = this.shell.filter;
      (this.list.querySelectorAll(`.card`).forEach((t) => {
        let n = s.get(t);
        n && t.toggleAttribute(`data-biliglade-filtered`, !e.allows(r(n)));
      }),
        this.list.querySelectorAll(`.dy`).forEach((t) => {
          let n = w.get(t);
          n && t.toggleAttribute(`data-biliglade-filtered`, !e.allows(o(n)));
        }));
    }
    paintTabs(e) {
      let t = e.querySelector(`[data-tab=video]`);
      t && this.info?.videoCount && t.append(i(`span`, { class: `tab-n` }, a(this.info.videoCount)));
    }
    hero(e) {
      let t = i(
          `button`,
          { class: `sp-follow${e.isFollowing ? ` on` : ``}`, type: `button` },
          e.isFollowing ? `已关注` : `+ 关注`,
        ),
        r = i(`div`, { class: `sp-menu`, role: `menu`, hidden: `` }),
        o = () => {
          ((r.hidden = !0), document.removeEventListener(`pointerdown`, s, !0));
        },
        s = (e) => {
          e.composedPath().some((e) => e === r || e === t || e === m) || o();
        },
        l = (e) => {
          (r.replaceChildren(...e),
            (r.hidden = !1),
            setTimeout(() => document.addEventListener(`pointerdown`, s, !0)));
        };
      r.addEventListener(`keydown`, (e) => {
        e.key === `Escape` && (e.stopPropagation(), o(), t.focus());
      });
      let u = (e, t, n = !1) =>
          i(
            `button`,
            { class: `sp-mi${n ? ` danger` : ``}`, type: `button`, role: `menuitem`, onclick: t },
            e,
          ),
        d = (e) => {
          (t.classList.toggle(`on`, e), (t.textContent = e ? `已关注` : `+ 关注`));
        },
        p = async () => {
          let t = E();
          l([i(`div`, { class: `sp-mh` }, `设置分组`), i(`div`, { class: `sp-mload` }, `加载中…`)]);
          let [n, a] = await Promise.all([_(), C(e.mid)]),
            s = new Set(a),
            c = n
              .filter((e) => e.id > 0 || e.id === -10)
              .map((e) => {
                let t = i(`input`, { type: `checkbox` });
                return (
                  (t.checked = s.has(e.id)),
                  t.addEventListener(`change`, () => {
                    t.checked ? s.add(e.id) : s.delete(e.id);
                  }),
                  i(`label`, { class: `sp-mc` }, t, i(`span`, {}, e.name), i(`i`, {}, String(e.count)))
                );
              }),
            u = i(`button`, { class: `sp-msave`, type: `button` }, `保存`);
          (u.addEventListener(`click`, async () => {
            u.setAttribute(`disabled`, ``);
            let n = await b(e.mid, [...s], t).catch(() => !1);
            (h(this.shell.app, n ? (s.size ? `已设置分组` : `已移到默认分组`) : `设置失败，请稍后再试`),
              n ? o() : u.removeAttribute(`disabled`));
          }),
            l([
              i(`div`, { class: `sp-mh` }, `设置分组`),
              c.length
                ? i(`div`, { class: `sp-mlist` }, ...c)
                : i(`div`, { class: `sp-mload` }, `还没有自建分组，未选即默认分组`),
              i(`div`, { class: `sp-mfoot` }, u),
            ]),
            r.querySelector(`input,button`)?.focus());
        };
      (t.setAttribute(`aria-haspopup`, `menu`),
        t.addEventListener(`click`, async () => {
          let n = E();
          if (!n) {
            window.open(`https://passport.bilibili.com/login`, `_blank`, `noopener`);
            return;
          }
          if (t.classList.contains(`on`)) {
            if (!r.hidden) {
              o();
              return;
            }
            (l([
              u(`设置分组`, () => {
                p();
              }),
              u(
                `取消关注`,
                async () => {
                  (o(),
                    (await y(e.mid, !1, n).catch(() => !1))
                      ? d(!1)
                      : h(this.shell.app, `操作失败，请稍后再试`));
                },
                !0,
              ),
            ]),
              r.querySelector(`button`)?.focus());
            return;
          }
          t.disabled = !0;
          let i = await y(e.mid, !0, n).catch(() => !1);
          ((t.disabled = !1), i ? (d(!0), p()) : h(this.shell.app, `操作失败，请稍后再试`));
        }));
      let m = i(
        `button`,
        {
          class: `sp-more`,
          type: `button`,
          "aria-label": `更多操作`,
          "aria-haspopup": `menu`,
          title: `更多`,
        },
        c(
          `<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>`,
        ),
      );
      m.addEventListener(`click`, () => {
        if (!r.hidden) {
          o();
          return;
        }
        let t = E();
        t
          ? (l([
              u(
                `拉黑 ${e.name}`,
                async () => {
                  if (
                    (o(), !confirm(`确定把 ${e.name} 加入黑名单？拉黑后对方不能关注你、给你发私信和评论。`))
                  )
                    return;
                  let n = await S(e.mid, !0, t).catch(() => !1);
                  (h(
                    this.shell.app,
                    n ? `已加入黑名单，可在 B 站设置 → 黑名单管理里移出` : `操作失败，请稍后再试`,
                  ),
                    n && d(!1));
                },
                !0,
              ),
            ]),
            r.querySelector(`button`)?.focus())
          : window.open(`https://passport.bilibili.com/login`, `_blank`, `noopener`);
      });
      let g = (e, t, n) => {
          let r = [i(`b`, {}, a(e)), i(`span`, {}, t)];
          return n
            ? i(`a`, { class: `sp-stat`, href: n, target: `_blank`, rel: `noopener` }, ...r)
            : i(`div`, { class: `sp-stat` }, ...r);
        },
        v = i(
          `div`,
          { class: `sp-acts` },
          t,
          i(
            `a`,
            {
              class: `sp-msg`,
              href: `https://message.bilibili.com/#/whisper/mid${e.mid}`,
              target: `_blank`,
              rel: `noopener`,
            },
            c(n.message),
            `私信`,
          ),
          m,
          r,
        );
      return (
        f()
          .then((t) => {
            if (!t || t.mid !== e.mid) return;
            let r = (e, t, n) =>
              i(`a`, { class: `sp-msg`, href: n, target: `_blank`, rel: `noopener` }, c(t), e);
            (v.replaceChildren(
              r(`收藏夹`, n.fav, `https://space.bilibili.com/${e.mid}/favlist`),
              r(`历史记录`, n.history, `https://www.bilibili.com/history`),
              r(`稍后再看`, n.later, `https://www.bilibili.com/list/watchlater`),
            ),
              v.classList.add(`sp-acts-self`));
          })
          .catch(() => {}),
        i(
          `section`,
          { class: `sp-hero` },
          i(`div`, {
            class: `sp-banner${e.banner ? ` has` : ``}`,
            style: e.banner ? `--img:url("${e.banner}@1600w.webp")` : ``,
          }),
          i(
            `div`,
            { class: `sp-id` },
            i(
              `div`,
              { class: `sp-who` },
              i(
                `div`,
                { class: `sp-kicker` },
                i(`img`, {
                  class: `sp-face`,
                  src: `${e.face}@120w_120h_1c.webp`,
                  alt: ``,
                  referrerpolicy: `no-referrer`,
                }),
                i(
                  `div`,
                  { class: `eyebrow` },
                  i(`span`, { class: `en` }, `Space`),
                  i(`span`, { class: `caps` }, `UID ${e.mid}`),
                  i(`span`, { class: `no` }, `LV${e.level}`),
                  e.vip ? i(`span`, { class: `sp-vip` }, e.vip) : null,
                ),
              ),
              i(`h1`, {}, e.name),
              e.official ? i(`p`, { class: `sp-official` }, e.official) : null,
              e.sign ? i(`p`, { class: `sp-sign` }, e.sign) : null,
            ),
            i(
              `div`,
              { class: `sp-side` },
              i(
                `div`,
                { class: `sp-stats` },
                g(e.follower, `粉丝`, `https://space.bilibili.com/${e.mid}/fans/fans`),
                g(e.following, `关注`, `https://space.bilibili.com/${e.mid}/fans/follow`),
                e.likes ? g(e.likes, `获赞`) : null,
                e.views ? g(e.views, `播放`) : null,
              ),
              v,
            ),
          ),
        )
      );
    }
    row(e, r) {
      let o = `https://www.bilibili.com/video/${e.bvid}`,
        l = { target: `_blank`, rel: `noopener` },
        u = i(
          `article`,
          { class: `card vrow` },
          i(`span`, { class: `vr-no` }, String(r).padStart(2, `0`)),
          i(
            `a`,
            { class: `cover`, href: o, ...l, title: e.title },
            i(`img`, {
              src: e.cover ? `${e.cover}@320w_180h_1c.webp` : ``,
              alt: ``,
              loading: `lazy`,
              referrerpolicy: `no-referrer`,
            }),
            e.duration ? i(`span`, { class: `dur` }, d(e.duration)) : null,
          ),
          i(`a`, { class: `vr-title`, href: o, ...l }, e.title),
          i(`span`, { class: `vr-note` }, i(`span`, {}, `${a(e.views)} 播放`), i(`span`, {}, t(e.pubdate))),
          i(`a`, { class: `vr-go`, href: o, ...l, "aria-label": `打开` }, c(n.arrow)),
        );
      return (s.set(u, e), u);
    }
    switchTab(e) {
      if (this.tab === "bangumi" && e !== this.tab) {
        this.mangaShelf = null;
        delete this.bgmCount[3];
      }

      e !== this.tab &&
        ((this.tab = e),
        (this.edetail = null),
        this.shell.app && this.shell.app.scrollTo({ top: 0 }),
        history.replaceState(
          null,
          ``,
          `/${this.mid}${{ video: `/upload/video`, dynamic: `/dynamic`, season: `/channel/collection`, fav: `/favlist`, bangumi: `/bangumi` }[e] ?? ``}`,
        ),
        this.applyTabUi(),
        this.reload());
    }
    applyTabUi() {
      this.shell.main
        .querySelectorAll(`.sp-bar .tab`)
        .forEach((e) => e.setAttribute(`aria-selected`, String(e.dataset.tab === this.tab)));
      let x = this.extTab(),
        e = !x && this.tab !== `dynamic`,
        t = this.tab === `dynamic`;
      ((this.sort.hidden = this.tab !== `video`),
        (this.searchBox.hidden = this.tab !== `video`),
        (this.dynBox.hidden = !t),
        (this.dateBox.hidden = !t),
        (this.dateClear.hidden = !this.dWhen),
        (this.dynNote.hidden = !t || !this.dynActive()),
        (this.dynMore.hidden = !0),
        (this.dynStop.hidden = !0),
        this.closeSug(),
        (this.layoutSeg.hidden = !e),
        (this.list.className = x ? `sp-ext` : e ? (this.layout === `list` ? `vlist` : `grid`) : `dy-list`));
    }
    reload() {
      (this.gen++,
        (this.page = 1),
        (this.homeGrid = null),
        (this.homeCount = 0),
        (this.epage = 1),
        (this.offset = ``),
        (this.done = !1),
        (this.loading = !1),
        (this.scanPages = 0),
        (this.dynItems = []),
        (this.dynNode = new Map()),
        (this.sugRows = []),
        (this.sugIdx = -1),
        (this.scanId = (this.scanId || 0) + 1),
        this.list.replaceChildren(),
        this.status.replaceChildren(),
        this.applyTabUi(),
        this.load(),
        this.dynActive() && this.scanDyn());
    }
    async load() {
      if (this.extTab()) return this.loadExt();
      if (this.loading || this.done) return;
      this.loading = !0;
      let t = this.gen,
        n = this.tab !== `dynamic`,
        a = n && this.layout === `list`,
        s = a
          ? i(`div`, { class: `vrow sk` }, i(`div`, { class: `line` }))
          : n
            ? e(this.list.children.length ? 5 : 15)
            : i(
                `div`,
                { class: `dy sk` },
                i(`div`, { class: `line` }),
                i(`div`, { class: `line` }),
                i(`div`, { class: `line short` }),
              ),
        c = s instanceof DocumentFragment ? [...s.childNodes] : [s];
      this.list.append(s);
      try {
        if (this.tab === `coin` || this.tab === `like`) {
          let e = this.recent[this.tab] ?? (await g(this.mid, this.tab)) ?? [];
          if (t !== this.gen) return;
          (c.forEach((e) => e.remove()),
            e.forEach((e, t) => this.list.append(a ? this.row(e, t + 1) : p(e, t, { compact: !1 }))),
            (this.done = !0),
            e.length || this.status.replaceChildren(i(`span`, {}, `对方没有公开，或者最近没有`)));
        } else if (this.tab === `video`) {
          let e = await v(this.mid, this.page, this.order, this.q);
          if (t !== this.gen) return;
          this.page++;
          c.forEach((e) => e.remove());
          let n = this.list.children.length;
          (e.list.forEach((e, t) => {
            let i = a ? this.row(e, n + t + 1) : p(e, n + t, { compact: !1 });
            (i.toggleAttribute(`data-biliglade-filtered`, !this.shell.filter.allows(r(e))),
              this.list.append(i));
          }),
            (this.done = e.list.length === 0 || this.list.children.length >= e.total),
            this.list.children.length ||
              this.status.replaceChildren(
                i(`span`, {}, this.q ? `没有找到「${this.q}」相关的视频` : `还没有投稿`),
              ));
        } else {
          let k = this.offset || ``,
            h = this.pageCache.get(k),
            e = h ?? (await m(this.mid, k));
          if ((h || this.pageCache.set(k, e), t !== this.gen)) return;
          (c.forEach((e) => e.remove()),
            (this.offset = e.offset),
            this.scanPages++,
            e.list.forEach((e) => {
              let t = T(e);
              (this.dynEls.set(t, e),
                this.dynNode.set(e, t),
                this.dynItems.push(e),
                t.toggleAttribute(`data-biliglade-filtered`, !this.shell.filter.allows(o(e))),
                this.list.append(t));
            }),
            (this.done = !e.more),
            this.applyDynFilter());
        }
        !this.dynActive() &&
          this.done &&
          this.list.children.length &&
          this.status.replaceChildren(i(`span`, {}, `没有更多了`));
      } catch (e) {
        if (t !== this.gen) return;
        (c.forEach((e) => e.remove()),
          this.status.replaceChildren(
            i(
              `span`,
              {},
              /352|风控|限流|频繁|412/.test(String(e.message))
                ? `B站限流了，等 1~2 分钟再点「重试」`
                : `加载失败：${e.message}`,
            ),
            i(`button`, { class: `ghost small`, type: `button`, onclick: () => this.load() }, `重试`),
          ));
        return;
      } finally {
        t === this.gen && (this.loading = !1);
      }
      requestAnimationFrame(() => {
        !this.dynActive() &&
          !this.done &&
          !this.loading &&
          this.sentinel.getBoundingClientRect().top < innerHeight + 900 &&
          this.load();
      });
    }
    dynText(e) {
      if (!e) return ``;
      this.dynCache || (this.dynCache = new WeakMap());
      let t = this.dynCache.get(e);
      if (t !== void 0) return t;
      let n = [
        e?.title,
        e?.text,
        e?.author,
        e?.video?.title,
        e?.video?.desc,
        e?.article?.title,
        e?.article?.desc,
        e?.link?.title,
        e?.link?.desc,
        e?.live?.title,
        e?.live?.meta,
      ]
        .filter(Boolean)
        .join(` \n `)
        .toLowerCase();
      return (this.dynCache.set(e, n), n);
    }
    hitsNow() {
      let e = 0;
      return (
        this.list.querySelectorAll(`.dy`).forEach((t) => {
          t.hasAttribute(`data-dyn-hide`) || e++;
        }),
        e
      );
    }
    dynTokens(e = this.dq) {
      return [
        ...new Set(
          String(e ?? this.dq)
            .trim()
            .toLowerCase()
            .split(/\s+/)
            .filter(Boolean),
        ),
      ];
    }
    matchDyn(e, t = this.dynTokens()) {
      if (this.dWhen && this.dynDay(e) !== this.dWhen) return !1;
      if (!t.length) return !0;
      let n = this.dynText(e);
      return t.every((t) => n.includes(t));
    }
    dynLabel(e) {
      let t = [
        e?.video?.title,
        e?.article?.title,
        e?.title,
        e?.link?.title,
        e?.live?.title,
        e?.text,
        e?.video?.desc,
        e?.article?.desc,
      ].find((e) => typeof e == `string` && e.trim());
      return t ? t.replace(/\s+/g, ` `).trim().slice(0, 64) : ``;
    }
    markInto(e, t, n) {
      let r = String(t).toLowerCase(),
        o = 0;
      for (; o < t.length; ) {
        let a = -1,
          s = 0;
        for (let e of n) {
          let i = r.indexOf(e, o);
          i >= 0 && (a < 0 || i < a) && ((a = i), (s = e.length));
        }
        if (a < 0) break;
        (a > o && e.append(t.slice(o, a)),
          e.append(i(`mark`, { class: `sp-hl` }, t.slice(a, a + s))),
          (o = a + s));
      }
      return (o < t.length && e.append(t.slice(o)), e);
    }
    clearHits() {
      this.list.querySelectorAll(`mark.sp-hl`).forEach((e) => {
        let t = e.parentNode;
        t && (e.replaceWith(e.textContent ?? ``), t.normalize());
      });
    }
    paintHits(tok) {
      if (!tok || !tok.length) return;
      this.list.querySelectorAll(`.dy:not([data-dyn-hide])`).forEach((card) => {
        let w = document.createTreeWalker(card, NodeFilter.SHOW_TEXT),
          nodes = [];
        for (let n = w.nextNode(); n; n = w.nextNode()) {
          let p = n.parentNode?.nodeName;
          n.nodeValue?.trim() &&
            p !== `MARK` &&
            p !== `SVG` &&
            p !== `SCRIPT` &&
            p !== `STYLE` &&
            p !== `TEXTAREA` &&
            nodes.push(n);
        }
        nodes.forEach((n) => {
          let low = n.nodeValue.toLowerCase();
          if (!tok.some((t) => low.includes(t))) return;
          let frag = document.createDocumentFragment();
          (this.markInto(frag, n.nodeValue, tok), n.parentNode?.replaceChild(frag, n));
        });
      });
    }
    sugRowsOf(q) {
      if (!String(q ?? this.dq).trim()) return [];
      let tok = this.dynTokens(q),
        out = [],
        seen = new Set();
      for (let it of this.dynItems) {
        if (!this.matchDyn(it, tok)) continue;
        let label = this.dynLabel(it);
        if (!label || seen.has(label)) continue;
        (seen.add(label), out.push({ it, label, meta: this.dynDay(it) }));
        if (out.length >= 8) break;
      }
      return out;
    }
    renderSug(q) {
      if (!this.dynSug) return;
      let rows = this.sugRowsOf(q);
      if (
        ((this.sugRows = rows),
        (this.sugIdx = Math.min(this.sugIdx, rows.length - 1)),
        this.sugOff || !rows.length)
      )
        ((this.dynSug.hidden = !0), this.dynSug.replaceChildren());
      else {
        let tok = this.dynTokens(q);
        (this.dynSug.replaceChildren(
          ...rows.map((r, k) => {
            let t = i(`span`, { class: `sp-sug-t` });
            return (
              this.markInto(t, r.label, tok),
              i(
                `div`,
                {
                  class: `sp-sug-i`,
                  role: `option`,
                  id: `sp-sug-${k}`,
                  onpointerdown: (e) => e.preventDefault(),
                  onclick: () => {
                    (this.closeSug(), this.revealDyn(r.it));
                  },
                },
                t,
                i(`span`, { class: `sp-sug-m` }, r.meta),
              )
            );
          }),
        ),
          (this.dynSug.hidden = !1),
          this.paintSug());
      }
      this.syncSug();
    }
    paintSug() {
      if (!this.dynSug) return;
      let e = this.dynSug.children;
      for (let t = 0; t < e.length; t++)
        t === this.sugIdx ? e[t].setAttribute(`data-on`, ``) : e[t].removeAttribute(`data-on`);
      let t = e[this.sugIdx];
      t && t.scrollIntoView({ block: `nearest` });
    }
    closeSug() {
      ((this.sugIdx = -1),
        (this.sugOff = !0),
        this.dynSug && ((this.dynSug.hidden = !0), this.dynSug.replaceChildren()),
        this.syncSug());
    }
    syncSug() {
      this.dynInp && this.dynInp.setAttribute(`aria-expanded`, String(!!this.dynSug && !this.dynSug.hidden));
    }
    revealDyn(e) {
      let t = this.dynNode?.get(e);
      if (!t) return;
      (t.removeAttribute(`data-dyn-hide`),
        requestAnimationFrame(() => {
          (t.scrollIntoView({ behavior: `smooth`, block: `center` }),
            t.classList.remove(`sp-flash`),
            t.getBoundingClientRect(),
            t.classList.add(`sp-flash`),
            window.setTimeout(() => t.classList.remove(`sp-flash`), 1600));
        }));
    }
    dynDay(e) {
      let t = Number(e?.ts) || 0;
      if (!t) {
        let n = String(e?.time ?? ``).match(/(\d{4})-(\d+)-(\d+)/);
        return n ? `${n[1]}-${String(n[2]).padStart(2, `0`)}-${String(n[3]).padStart(2, `0`)}` : ``;
      }
      let n = new Date(t * 1e3),
        r = (e) => String(e).padStart(2, `0`);
      return `${n.getFullYear()}-${r(n.getMonth() + 1)}-${r(n.getDate())}`;
    }
    dynActive() {
      return this.tab === `dynamic` && !!(this.dq.trim() || this.dWhen);
    }
    oldestDay() {
      let e = this.dynItems[this.dynItems.length - 1];
      return e ? this.dynDay(e) : ``;
    }
    dynIdFor(e, t) {
      let n = BigInt(Math.floor(e)) - 1498838400n;
      return ((n << 32n) + (t == null ? 4294967295n : BigInt(t))).toString();
    }
    async dynJumpTo(day) {
      if (!day || this.jumpState === `no`) return !1;
      let ts = Math.floor(new Date(day + `T23:59:59`).getTime() / 1e3);
      if (!Number.isFinite(ts) || ts <= 1498838400) return !1;
      let low = null;
      for (let it of this.dynItems) {
        if (it?.id) {
          low = BigInt(it.id) & 4294967295n;
          break;
        }
      }
      let page;
      try {
        page = await m(this.mid, this.dynIdFor(ts, low));
      } catch (e) {
        return /352|风控|限流|频繁/.test(String(e?.message)) ? !1 : ((this.jumpState = `no`), !1);
      }
      let list = page?.list ?? [],
        un = list.filter((e) => !e.pinned),
        top = un.length ? this.dynDay(un[0]) : ``,
        bottom = un.length ? this.dynDay(un[un.length - 1]) : ``;
      if (!list.length) return !1;
      if (!top || !bottom || day > top || day < bottom) return ((this.jumpState = `no`), !1);
      (this.gen++,
        this.list.replaceChildren(),
        (this.dynItems = []),
        (this.dynNode = new Map()),
        (this.offset = page.offset),
        (this.done = !page.more),
        (this.scanPages = 1),
        (this.jumpState = `yes`),
        (this.jumpDay = day));
      (list.forEach((e) => {
        let t = T(e);
        (this.dynEls.set(t, e),
          this.dynNode.set(e, t),
          this.dynItems.push(e),
          t.toggleAttribute(`data-biliglade-filtered`, !this.shell.filter.allows(o(e))),
          this.list.append(t));
      }),
        this.applyDynFilter());
      return !0;
    }
    async seekDate() {
      if (!this.dWhen || this.seeking) return;
      this.seeking = !0;
      let jumped = !1;
      try {
        (this.oldestDay() || ``) > this.dWhen && (jumped = await this.dynJumpTo(this.dWhen));
      } catch {
      } finally {
        this.seeking = !1;
      }
      jumped || this.scanDyn();
    }
    applyDynFilter() {
      if (this.tab !== `dynamic`) return;
      let e = !!this.status.querySelector(`button`),
        tok = this.dynTokens(),
        r = 0,
        a = 0;
      (this.clearHits(),
        this.list.querySelectorAll(`.dy`).forEach((el) => {
          let it = this.dynEls.get(el);
          if (!it) return;
          a++;
          let ok = this.matchDyn(it, tok);
          (el.toggleAttribute(`data-dyn-hide`, !ok), ok && r++);
        }),
        (this.dateClear.hidden = !this.dWhen),
        this.dynX && (this.dynX.hidden = !this.dq),
        this.dynStop && (this.dynStop.hidden = !this.scanning));
      let o = this.dynActive();
      if (!o) {
        ((this.dynNote.hidden = !0),
          (this.dynMore.hidden = !0),
          this.closeSug(),
          this.sentinel &&
            !this.done &&
            !this.loading &&
            this.sentinel.getBoundingClientRect().top < innerHeight + 900 &&
            this.load(),
          e ||
            (this.list.children.length
              ? this.done && this.status.replaceChildren(i(`span`, {}, `没有更多了`))
              : this.status.replaceChildren(i(`span`, {}, `还没有动态`))));
        return;
      }
      (this.paintHits(tok),
        (this.dynNote.hidden = !1),
        (this.dynNote.textContent =
          (this.scanning ? `检索中 · 已检索 ${this.scanPages} 页 · 命中 ${r}` : `命中 ${r} / 已载 ${a}`) +
          (this.jumpDay && this.dWhen ? ` · 已跳到 ${this.jumpDay}` : ``)));
      let passed = !!(this.dWhen && this.oldestDay() && this.oldestDay() < this.dWhen);
      ((this.dynMore.hidden = this.done || this.scanning || passed),
        this.renderSug(),
        e ||
          this.status.replaceChildren(
            i(
              `span`,
              {},
              r
                ? `已找到 ${r} 条`
                : this.scanning
                  ? `正在检索…（已检索 ${this.scanPages} 页 / 命中 ${r} 条）`
                  : passed
                    ? `这天没有动态（已载 ${a} 条）`
                    : this.done
                      ? `没有匹配的动态（已检索 ${a} 条）`
                      : `没有匹配的动态（已载 ${a} 条，可点「继续检索」往下找）`,
            ),
          ));
    }
    async scanDyn(deep) {
      if (!this.dynActive() || this.scanning) return;
      let base = this.hitsNow();
      this.scanId = (this.scanId || 0) + 1;
      let id = this.scanId,
        cap = deep ? 120 : 60,
        pause = deep ? 300 : 350;
      ((this.scanning = !0), this.applyDynFilter());
      try {
        for (
          let r = 0;
          this.dynActive() && !this.done && this.scanPages < cap && r < (deep ? cap : 12);
          r++
        ) {
          if (id !== this.scanId) break;
          if (this.dWhen && this.oldestDay() && this.oldestDay() < this.dWhen) break;
          if (!deep && this.dq.trim() && this.hitsNow() > base) break;
          for (; this.loading; ) await new Promise((e) => setTimeout(e, 120));
          if (
            this.done ||
            this.loading ||
            !this.dynActive() ||
            id !== this.scanId ||
            this.status.querySelector(`button`)
          )
            break;
          let n = this.dynItems.length;
          (await new Promise((e) => setTimeout(e, pause)), await this.load());
          if (this.dynItems.length === n) break;
        }
      } finally {
        (id === this.scanId && (this.scanning = !1), this.applyDynFilter());
      }
    }
    extTab() {
      return this.tab === `home` || this.tab === `season` || this.tab === `fav` || this.tab === `bangumi`;
    }
    pic(u, w, h) {
      let s = String(u ?? ``).trim();
      return s
        ? ((s = (/^\/?bfs\//.test(s) ? `https://i0.hdslb.com/${s.replace(/^\//, ``)}` : s)
            .replace(/^http:/, `https:`)
            .replace(/^\/\//, `https://`)),
          w && h ? `${s}@${w}w_${h}h_1c.webp` : s)
        : ``;
    }
    async api(url) {
      let j = await fetch(url, { credentials: `include` })
        .then((r) => r.json())
        .catch(() => null);
      if (!j || j.code !== 0) throw Error(j && j.message ? String(j.message) : `接口暂时不可用`);
      return j.data;
    }
    errText(err) {
      let s = String((err && err.message) || err || ``);
      return /352|风控|限流|频繁|412/.test(s) ? `B站限流了，等 1~2 分钟再点「重试」` : `加载失败：${s}`;
    }
    orig(path, label) {
      return i(
        `a`,
        {
          class: `sp-orig`,
          href: `https://space.bilibili.com/${this.mid}${path}`,
          target: `_blank`,
          rel: `noopener`,
        },
        label || `在原版打开`,
      );
    }
    setTabN(key, n) {
      let b = this.shell.main.querySelector(`.sp-bar .tab[data-tab="${key}"]`);
      if (!b) return;
      (b.querySelector(`.tab-n`)?.remove(), Number(n) > 0 && b.append(i(`span`, { class: `tab-n` }, a(n))));
    }
    paneHead(title, back, path) {
      return back
        ? i(
            `div`,
            { class: `sp-pane-h` },
            i(
              `button`,
              {
                class: `sp-back`,
                type: `button`,
                onclick: () => {
                  ((this.edetail = null), this.reload());
                },
              },
              c(n.arrow),
              `返回`,
            ),
            i(`h2`, {}, title),
            this.orig(path),
          )
        : i(`div`, { class: `sp-pane-h honly` }, this.orig(path));
    }
    cvr(cover, tag) {
      return i(
        `div`,
        { class: `sp-cvr` },
        cover ? i(`img`, { src: cover, alt: ``, loading: `lazy`, referrerpolicy: `no-referrer` }) : null,
        tag ? i(`span`, { class: `sp-n` }, tag) : null,
      );
    }
    extErr(err) {
      this.status.replaceChildren(
        i(`span`, {}, this.errText(err)),
        i(
          `button`,
          {
            class: `ghost small`,
            type: `button`,
            onclick: () => {
              ((this.loading = !1), this.load());
            },
          },
          `重试`,
        ),
        this.orig(
          this.tab === `season`
            ? `/channel/collection`
            : this.tab === `fav`
              ? `/favlist`
              : this.tab === `bangumi`
                ? `/bangumi`
                : ``,
        ),
      );
    }
    async loadExt() {
      if (this.loading) return;
      if (this.done) return;
      this.loading = !0;
      let gen = this.gen;
      try {
        this.edetail
          ? await this.loadDetail()
          : this.tab === `home`
            ? await this.loadHome()
            : this.tab === `season`
              ? await this.loadSeasons()
              : this.tab === `fav`
                ? await this.loadFavs()
                : await this.loadBangumi();
      } catch (err) {
        gen === this.gen && this.extErr(err);
      } finally {
        gen === this.gen && (this.loading = !1);
      }
    }
    async loadSeasons() {
      const gen = this.gen;
      let page = this.epage || 1,
        data = await this.api(
          `https://api.bilibili.com/x/polymer/web-space/seasons_series_list?mid=${this.mid}&page_size=20&page_num=${page}`,
        ),
        il = (data && data.items_lists) || {},
        seasons = il.seasons_list || [],
        series = il.series_list || [],
        total = Number(il.page && il.page.total) || 0;
      if (gen !== this.gen) return;
      page === 1 &&
        (this.list.replaceChildren(
          this.paneHead(`合集和系列`, !1, `/channel/collection`),
          i(`div`, { class: `sp-seasons` }),
        ),
        this.status.replaceChildren());
      let box = this.list.querySelector(`.sp-seasons`);
      (seasons.concat(series).forEach((it) => box.append(this.seasonCard(it))),
        (this.epage = page + 1),
        (this.done = seasons.length + series.length < 20),
        box.children.length ||
          this.status.replaceChildren(
            i(`span`, {}, `TA 还没有公开的合集或系列`),
            this.orig(`/channel/collection`),
          ));
    }
    seasonCard(it) {
      let m = it.meta || it,
        total = Number(m.total) || 0;
      return i(
        `article`,
        { class: `sp-season`, role: `button`, tabindex: `0`, onclick: () => this.openSeason(m) },
        this.cvr(this.pic(m.cover, 320, 180), `${total} 个视频`),
        i(`h3`, {}, m.title || m.name || `未命名`),
        i(`p`, { class: `sp-sub` }, m.season_id ? `合集` : `系列`),
      );
    }
    openSeason(m) {
      ((this.edetail = {
        kind: m.season_id ? `season` : `series`,
        id: m.season_id || m.series_id || m.id,
        title: m.title || m.name || `合集`,
      }),
        this.reload());
    }
    async loadFavs() {
      const gen = this.gen, page = this.epage || 1, group = this.favGroup || "created";
      const other = { topic: "话题收藏", opus: "图文收藏夹", pugv: "课程收藏夹" };
      const folders = group === "created" || group === "collected";
      const base = "https://api.bilibili.com";
      if (page === 1) {
        const nav = i("nav", { class: "sp-fav-nav", "aria-label": "收藏分类" });
        const main = i("div", { class: "sp-fav-main" });
        this.list.replaceChildren(i("div", { class: "sp-fav-layout" }, nav, main));
        const user = await f().catch(() => null);
        if (gen !== this.gen) return;
        const mine = !!user && String(user.mid) === String(this.mid);
        const button = (key, title) => i("button", {
          type: "button", "aria-pressed": String(group === key),
          onclick: () => {
            if (key === group) return;
            this.favGroup = key;
            this.reload();
          },
        }, title);
        nav.toggleAttribute("data-owner", mine);
        const created = (mine ? "我" : "TA") + "创建的收藏夹";
        const collected = (mine ? "我" : "TA") + "追的合集/收藏夹";
        nav.append(button("created", created), button("collected", collected));
        if (mine) {
          const section = i("details", {}, i("summary", {}, "其他收藏"));
          section.open = true;
          nav.append(section);
          const counts = {};
          for (const [key, title] of Object.entries(other)) {
            const item = button(key, title);
            counts[key] = i("span");
            item.append(counts[key]);
            section.append(item);
          }
          this.api(base + "/x/space/fav/nav?mid=" + this.mid).then(data => {
            if (gen !== this.gen) return;
            for (const key of Object.keys(other)) {
              const count = data?.[key === "topic" ? "topic_list" : key];
              if (count != null) counts[key].textContent = String(count);
            }
          }).catch(() => {});
        } else if (!folders) {
          this.favGroup = "created";
          this.reload();
          return;
        }
        const title = folders ? (group === "created" ? created : collected) : other[group];
        const path = "/favlist?ftype=" + (folders ? group === "created" ? "create" : "collect" : group);
        main.append(i("div", { class: "sp-pane-h" }, i("h2", {}, title), this.orig(path)),
          i("div", { class: "sp-favs" }));
      }
      const params = "pn=" + page + "&ps=20";
      const url = folders
        ? "/x/v3/fav/folder/" + group + "/list?up_mid=" + this.mid + "&platform=web&" + params
        : {
            topic: "/x/topic/web/fav/list?page_size=20&page_num=" + page,
            opus: "/x/polymer/web-dynamic/v1/opus/feed/fav?page_size=20&page=" + page + "&timezone_offset=" + new Date().getTimezoneOffset(),
            pugv: "/pugv/app/web/favorite/page?mid=" + this.mid + "&" + params,
          }[group];
      const data = await this.api(base + url);
      if (gen !== this.gen) return;
      const items = folders ? data?.list : group === "topic" ? data?.topic_list?.topic_items : data?.items;
      const box = this.list.querySelector(".sp-favs");
      for (const item of items || []) {
        const season = Number(item.type) === 21;
        const cover = item.cover?.url || item.cover;
        const title = item.title || item.name || item.content || "未命名";
        let card, subtitle, tag;
        if (folders) {
          card = i("button", { class: "sp-fav", type: "button", onclick: () => this.openFav(item) });
          tag = Number(item.media_count || 0) + " 个内容";
          subtitle = group === "created" ? (item.attr & 1 ? "私密" : "公开") : season ? "合集" : "收藏夹";
          if (group === "collected" && item.upper?.name) subtitle += " · " + item.upper.name;
        } else {
          const href = group === "pugv" ? "https://www.bilibili.com/cheese/play/ss" + item.season_id
            : item.jump_url || (group === "topic" ? "https://www.bilibili.com/v/topic/detail/?topic_id=" + item.id
            : "https://www.bilibili.com/opus/" + (item.id_str || item.id));
          if (!/^(https?:)?\/\//i.test(href)) continue;
          card = i("a", { class: "sp-fav", href, target: "_blank", rel: "noopener" });
          subtitle = item.author?.name || item.stat_desc || item.status || other[group];
        }
        if (folders || typeof cover === "string" && cover) card.append(this.cvr(this.pic(cover, 320, 180), tag));
        card.append(i("h3", {}, title), i("p", { class: "sp-sub" }, subtitle));
        if (folders && this.list.querySelector(".sp-fav-nav[data-owner]")) {
          const actions = this.favActions(item, group, page === 1 && !box.children.length);
          box.append(i("div", { class: "sp-fav-entry" }, card, actions));
        } else box.append(card);
      }
      const total = data?.count ?? data?.page?.total ?? data?.topic_list?.page_info?.total;
      this.epage = page + 1;
      this.done = !items?.length || !(data?.has_more ?? (total != null ? page * 20 < total : items.length === 20));
      this.status.replaceChildren();
      if (!box.children.length) box.append(i("div", { class: "status" }, "暂无可见内容"));
      this.favMore();
    }
    favActions(folder, group, first) {
      const created = group === "created";
      const menu = i("details", { class: "sp-fav-actions" });
      const trigger = i("summary", { "aria-label": "管理「" + folder.title + "」", title: "管理" }, "⋮");
      const panel = i("div");
      const canDelete = created && !first && !Number(folder.is_default);
      const action = (label, kind) => i("button", {
        type: "button", class: kind === "delete" ? "danger" : "",
        onclick: () => {
          menu.open = false;
          trigger.focus();
          this.manageFav(folder, kind, canDelete);
        },
      }, label);
      if (created) {
        panel.append(action("编辑信息", "edit"));
        if (canDelete) panel.append(action("删除", "delete"));
      } else panel.append(action("取消订阅", Number(folder.type) === 21 ? "season" : "folder"));
      menu.append(trigger, panel);
      menu.addEventListener("focusout", event => {
        if (!menu.contains(event.relatedTarget)) menu.open = false;
      });
      menu.addEventListener("keydown", event => {
        if (event.key === "Escape") {
          event.stopPropagation();
          menu.open = false;
          trigger.focus();
        }
      });
      return menu;
    }
    async manageFav(folder, kind, canDelete) {
      if (kind === "delete" && !canDelete) return;
      const id = String(folder.id || folder.fid), gen = this.gen;
      if (!/^\d+$/.test(id) || this.list.querySelector(".sp-fav-dialog")) return;
      const edit = kind === "edit";
      let deleting = kind === "delete";
      const title = edit ? "编辑收藏夹" : deleting ? "删除收藏夹" : "取消订阅";
      const dialog = i("dialog", { class: "sp-fav-dialog", "aria-labelledby": "fav-dialog-title" });
      const fields = i("div"), error = i("p", { role: "alert" });
      const cancel = i("button", { type: "button", onclick: () => dialog.close() }, "取消");
      const submit = i("button", { type: "submit", class: deleting ? "danger" : "primary" },
        edit ? "保存" : deleting ? "删除" : "确认取消订阅");
      const heading = i("h2", { id: "fav-dialog-title", tabindex: "-1", autofocus: true }, title);
      const footer = i("footer", {}, cancel, submit);
      const warning = i("div", { hidden: edit });
      warning.textContent = edit || deleting
          ? "确定删除「" + folder.title + "」？其中的收藏记录也会移除。" +
            (folder.is_kid_playlist ? "这也会清空电视端少儿模式自选片单。" : "")
          : "确定取消订阅「" + folder.title + "」？";
      const form = i("form", {}, heading, fields, warning, error, footer);
      dialog.append(form);
      this.list.append(dialog);
      dialog.onclose = () => dialog.remove();
      dialog.showModal();
      let info, name, intro, privacy, file;
      submit.disabled = true;
      if (edit) {
        fields.textContent = "正在读取收藏夹信息…";
        try {
          info = await this.api("https://api.bilibili.com/x/v3/fav/folder/info?media_id=" + id);
          if (!dialog.open || gen !== this.gen) return;
          if (!info || info.attr == null) throw Error("收藏夹信息不完整");
        } catch (err) {
          fields.textContent = "";
          error.textContent = this.errText(err);
          return;
        }
        name = i("input", { required: true, maxlength: 20, value: info.title || folder.title });
        intro = i("textarea", { rows: 3, maxlength: 200 });
        intro.value = info.intro || "";
        privacy = i("input", { type: "checkbox", checked: !!(info.attr & 1) });
        file = i("input", { type: "file", accept: "image/jpeg,image/png,image/webp" });
        const countField = (label, input) => {
          const counter = i("small", { "aria-hidden": "true" });
          input.oninput = () => { counter.textContent = input.value.length + " / " + input.maxLength; };
          input.oninput();
          return i("label", { class: "fav-field" }, i("span", {}, label, counter), input);
        };
        name.placeholder = "输入收藏夹名称";
        intro.placeholder = "添加简介（选填）";
        file.hidden = true;
        const preview = i("img", { alt: "", referrerpolicy: "no-referrer" });
        const cover = i("button", { type: "button", class: "fav-cover", onclick: () => file.click() },
          preview, i("span", {}, "更换封面"));
        const original = this.pic(info.cover || folder.cover);
        const show = url => {
          preview.hidden = !url;
          if (url) preview.src = url;
        };
        preview.onerror = () => { preview.hidden = true; };
        show(original);
        const reset = i("button", { type: "button", class: "fav-reset", hidden: true }, "恢复原封面");
        let localCover;
        const release = () => { if (localCover) URL.revokeObjectURL(localCover); };
        dialog.addEventListener("close", release);
        file.onchange = () => {
          release();
          localCover = file.files.length ? URL.createObjectURL(file.files[0]) : "";
          reset.hidden = !localCover;
          show(localCover || original);
        };
        reset.onclick = () => { file.value = ""; file.onchange(); };
        fields.replaceChildren(
          i("div", { class: "fav-lead" }, i("div", {}, cover, file, reset), countField("名称", name)),
          countField("简介", intro),
          i("label", { class: "fav-privacy" }, "仅自己可见", privacy));
        if (canDelete) {
          const remove = i("button", { type: "button", class: "fav-remove" }, "删除收藏夹");
          footer.prepend(remove);
          remove.onclick = () => {
            if (submit.disabled) return;
            deleting = true;
            fields.hidden = remove.hidden = true;
            name.disabled = true;
            heading.textContent = "删除收藏夹";
            warning.hidden = false;
            submit.className = "danger";
            submit.textContent = "确认删除";
            error.textContent = "";
            cancel.focus();
          };
          cancel.onclick = () => {
            if (!deleting) return dialog.close();
            deleting = false;
            fields.hidden = remove.hidden = name.disabled = false;
            heading.textContent = title;
            warning.hidden = true;
            submit.className = "primary";
            submit.textContent = "保存";
            error.textContent = "";
            remove.focus();
          };
        } else {
          footer.prepend(i("small", {}, "默认收藏夹不可删除"));
        }
      }
      submit.disabled = false;
      dialog.oncancel = event => { if (cancel.disabled) event.preventDefault(); };
      form.onsubmit = async event => {
        event.preventDefault();
        if (submit.disabled || gen !== this.gen || !dialog.open) return;
        if (edit && !deleting && !name.value.trim()) {
          error.textContent = "请输入收藏夹名称";
          return;
        }
        submit.disabled = cancel.disabled = true;
        error.textContent = "正在提交…";
        try {
          const user = await f();
          const csrf = document.cookie.match(/(?:^|;\s*)bili_jct=([^;]+)/)?.[1];
          if (!csrf || String(user?.mid) !== String(this.mid)) throw Error("请使用收藏夹所属账号重新登录");
          if (gen !== this.gen || !dialog.open) return;
          const base = "/x/v3/fav/";
          if (edit && !deleting) {
            let cover = info.cover || "";
            if (file.files.length) {
              const body = new FormData();
              body.append("bucket", "medialist");
              body.append("dir", "cover");
              body.append("file", file.files[0]);
              body.append("csrf", csrf);
              const result = await fetch("https://api.bilibili.com/x/upload/web/image",
                { method: "POST", credentials: "include", body }).then(r => r.json());
              if (result.code !== 0 || !result.data?.location) throw Error(result.message || "封面上传失败");
              if (gen !== this.gen || !dialog.open) return;
              cover = result.data.location;
            }
            await postFav(base + "folder/edit", { media_id: id, title: name.value.trim(),
              intro: intro.value, privacy: Number(privacy.checked), cover });
          } else if (deleting) await postFav(base + "folder/del", { media_ids: id, platform: "web" });
          else if (kind === "season") await postFav(base + "season/unfav", { season_id: id, platform: "web" });
          else await postFav(base + "folder/unfav", { media_id: id });
          if (gen !== this.gen) return;
          dialog.close();
          h(this.shell.app, deleting ? "收藏夹已删除" : edit ? "已保存" : "已取消订阅");
          this.reload();
        } catch (err) {
          error.textContent = err.message || "操作失败，请重试";
          submit.disabled = cancel.disabled = false;
        }
      };
    }
    favMore() {
      if (!this.done) this.status.append(i("button", { type: "button", class: "ghost small", onclick: () => this.load() }, "加载更多"));
    }
    openFav(folder) {
      this.edetail = { kind: "fav", id: folder.id || folder.fid, title: folder.title || "收藏夹",
        season: this.favGroup === "collected" && Number(folder.type) === 21 };
      this.reload();
    }
    favItem(m) {
      return {
        bvid: m.bvid,
        cid: m.cid ?? 0,
        title: m.title ?? ``,
        cover: this.pic(m.cover),
        duration: Number(m.duration) || 0,
        author: (m.upper && m.upper.name) || ``,
        mid: (m.upper && m.upper.mid) || 0,
        face: ``,
        views: Number(m.cnt_info && m.cnt_info.play) || 0,
        danmaku: 0,
        pubdate: Number(m.pubtime) || 0,
      };
    }
    arcItem(it) {
      return {
        bvid: it.bvid,
        cid: it.cid ?? 0,
        title: it.title ?? ``,
        cover: this.pic(it.pic || it.cover),
        duration: Number(it.duration) || 0,
        author: ``,
        mid: this.mid,
        face: ``,
        views: Number(it.stat && it.stat.view) || 0,
        danmaku: 0,
        pubdate: Number(it.pubdate || it.ctime) || 0,
      };
    }
    async loadDetail() {
      const d = this.edetail, gen = this.gen, page = this.epage || 1;
      const base = "https://api.bilibili.com";
      const params = "&pn=" + page + "&ps=20";
      const season = d.kind === "season" || d.season;
      let data;
      if (d.kind === "series") {
        data = await this.api(base + "/x/series/archives?mid=" + this.mid + "&series_id=" + d.id + params);
      } else if (season) {
        // Keep the same source across pages so their ordering stays consistent.
        if (!d.useArchives) {
          try {
            data = await this.api(base + "/x/space/fav/season/list?season_id=" + d.id + params + "&platform=web");
          } catch (error) {
            if (gen !== this.gen) return;
            if (page !== 1 || d.kind === "fav") throw error;
            d.useArchives = true;
          }
        }
        if (d.useArchives) {
          data = await this.api(base + "/x/polymer/web-space/seasons_archives_list?mid=" + this.mid
            + "&season_id=" + d.id + "&sort_reverse=false&page_size=20&page_num=" + page);
        }
      } else {
        data = await this.api(base + "/x/v3/fav/resource/list?media_id=" + d.id + params + "&platform=web");
      }
      if (gen !== this.gen) return;
      if (page === 1) {
        const query = this.favGroup === "collected" ? "&ftype=collect&ctype=" + (season ? 21 : 11) : "";
        const path = d.kind === "fav" ? "/favlist?fid=" + d.id + query : "/lists/" + d.id + "?type=" + d.kind;
        this.list.replaceChildren(this.paneHead(d.title, true, path), i("div", { class: "grid sp-grid" }));
      }
      const box = this.list.querySelector(".sp-grid");
      const items = data?.medias || data?.archives || [];
      for (const item of items) {
        const video = data.medias ? this.favItem(item) : this.arcItem(item);
        box.append(p(video, box.children.length, { compact: false }));
      }
      this.epage = page + 1;
      // Some season responses return the entire collection regardless of page size.
      const total = data?.info?.media_count ?? data?.page?.total;
      this.done = !items.length || !(data?.has_more ?? (total != null ? box.children.length < total : items.length === 20));
      this.status.replaceChildren();
      if (!box.children.length) this.status.append(i("span", {}, "这里还没有内容"));
      this.favMore();
    }
    mangaPage(shelf, page) {
      if (shelf.pages.has(page)) return shelf.pages.get(page);
      const request = this.fetchMangaPage(page, shelf.size, shelf.order).catch(err => {
        shelf.pages.delete(page);
        throw err;
      });
      shelf.pages.set(page, request);
      return request;
    }
    prepareManga() {
      const order = this.mangaOrder || 1;
      if (!this.showManga) {
        this.mangaShelf = null;
        delete this.bgmCount[3];
        return;
      }
      if (this.mangaShelf?.order !== order) {
        this.mangaShelf = { order, size: 15, pages: new Map() };
      }
      const shelf = this.mangaShelf;
      if (shelf.counting || this.bgmCount[3] != null) return;
      shelf.counting = true;
      this.countManga(shelf).catch(() => {
        // A failed background read must not replace the current tab with an error.
        shelf.counting = false;
      });
    }
    async countManga(shelf) {
      // ListFavorite returns a page without a total. Share each request with the reader.
      let count = 0;
      const starts = new Set();
      for (let page = 1; this.mangaShelf === shelf; page++) {
        const rows = await this.mangaPage(shelf, page);
        if (this.mangaShelf !== shelf) return;
        if (rows.length && starts.has(rows[0].comic_id)) return;
        if (rows.length) starts.add(rows[0].comic_id);
        count += rows.filter(item => this.visibleManga(item)).length;
        if (rows.length < shelf.size) {
          this.bgmCount[3] = count;
          this.bgmPaint();
          return;
        }
      }
    }
    visibleManga(item) {
      return /^[1-9]\d*$/.test(item.comic_id) && Number(item.status) !== 4;
    }
    async fetchMangaPage(page, size, order) {
      const response = await fetch("https://manga.bilibili.com/twirp/bookshelf.v1.Bookshelf/ListFavorite?device=pc&platform=web", {
        method: "POST", credentials: "include", redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ page_num: page, page_size: size, order, wait_free: 0 }),
        signal: AbortSignal.timeout(15000),
      });
      if (response.status === 401) throw Error("请先登录哔哩哔哩漫画，再回来重试");
      const result = await response.json();
      if (!response.ok || Number(result.code) !== 0)
        throw Error(result.msg || result.message || "漫画书架暂时不可用");
      const rows = result.data ?? [];
      if (!Array.isArray(rows)) throw Error("暂时无法解析追漫列表");
      return rows;
    }
    async loadManga(page, gen) {
      const shelf = this.mangaShelf;
      const box = this.list.querySelector(".sp-bgms");
      this.status.replaceChildren(i("span", {}, "正在读取追漫列表…"));
      try {
        const rows = await this.mangaPage(shelf, page);
        if (gen !== this.gen) return;
        const fragment = document.createDocumentFragment();
        for (const item of rows) {
          const id = String(item.comic_id);
          if (!this.visibleManga(item)) continue;
          const base = "https://manga.bilibili.com";
          const details = { href: base + "/detail/mc" + id, target: "_blank", rel: "noopener" };
          const title = item.title || "未命名漫画";
          const episode = value => /^\d+$/.test(value) ? "第 " + value + (Number(item.type) === 1 ? " 集" : " 话") : value;
          const latest = episode(item.latest_ep_short_title);
          const read = episode(item.last_ep_short_title || item.last_ord || "");
          const resume = /^[1-9]\d*$/.test(item.last_ep_id);
          const cover = this.pic(item.vcover || item.scover || item.hcover);
          fragment.append(i("article", { class: "sp-bgm sp-manga" },
            i("a", { ...details, "aria-label": title }, this.cvr(cover, Number(item.status) === 3 ? "已完结" : "")),
            i("div", { class: "sp-bgm-info" },
              i("a", details, i("h3", {}, title)),
              latest ? i("div", {}, "最新 · " + latest) : null,
              read ? i("div", {}, "读至 · " + read) : null,
              i("a", { ...details, class: "sp-manga-go",
                href: resume ? base + "/mc" + id + "/" + item.last_ep_id : details.href },
                resume ? "继续阅读" : "查看漫画"))));
        }
        box.append(fragment);
        this.epage = page + 1;
        this.done = rows.length < shelf.size;
        this.status.replaceChildren();
        if (!this.done) this.status.append(i("button", { type: "button", class: "ghost small", onclick: () => this.load() }, "加载更多"));
        else {
          this.bgmCount[3] = box.childElementCount;
          this.bgmPaint();
          if (!box.childElementCount) this.status.append(i("span", {}, "还没有追漫，去哔哩哔哩漫画看看吧"));
        }
      } catch (err) {
        if (gen !== this.gen) return;
        this.status.replaceChildren(i("span", {}, err instanceof TypeError ? "无法连接哔哩哔哩漫画" : err.message),
          i("button", { type: "button", class: "ghost small", onclick: () => this.load() }, "重试"),
          this.mangaLink());
      }
    }
    mangaLink() {
      return i("a", { class: "sp-orig", href: "https://manga.bilibili.com/account-center/my-favourite",
        target: "_blank", rel: "noopener" }, "在哔哩哔哩漫画打开");
    }
    async loadBangumi() {
      const page = this.epage || 1, gen = this.gen;
      if (page === 1) {
        const user = await f().catch(() => null);
        if (gen !== this.gen) return;
        this.showManga = !!user && String(user.mid) === String(this.mid);
        if (!this.showManga && this.bgmType === 3) this.bgmType = 1;
        this.list.replaceChildren(this.bgmBar());
        this.prepareManga();
        this.status.replaceChildren();
        this.bgmCounts();
        this.bgmPaint();
      }
      if (this.bgmType === 3) return this.loadManga(page, gen);
      const type = String(this.bgmType || 1), status = String(this.bgmStatus || 0);
      const data = await this.api("https://api.bilibili.com/x/space/bangumi/follow/list?type=" + type +
        "&follow_status=" + status + "&vmid=" + this.mid + "&ps=15&pn=" + page);
      if (gen !== this.gen) return;
      const list = data?.list || [];
      let box = this.list.querySelector(`.sp-bgms`);
      this.appendBangumi(box, list);
      this.epage = page + 1;
      this.done = list.length < 15;
      if (!box.children.length) this.status.replaceChildren(
        i("span", {}, status === "0" ? "TA 的追番追剧没有公开" : "这个状态下没有内容"),
        this.orig("/bangumi"),
      );
    }
    appendBangumi(box, list) {
      list.forEach((it) => {
        let cover = this.pic(it.cover, 220, 294),
          href = it.url || `https://www.bilibili.com/bangumi/media/md${it.media_id || it.season_id || ``}`;
        box.append(
          i(
            `a`,
            { class: `sp-bgm`, href, target: `_blank`, rel: `noopener` },
            i(
              `div`,
              { class: `sp-cvr` },
              cover
                ? i(`img`, { src: cover, alt: ``, loading: `lazy`, referrerpolicy: `no-referrer` })
                : null,
              it.badge ? i(`span`, { class: `sp-n` }, it.badge) : null,
              ),
            i("div", { class: "sp-bgm-info" },
              i("h3", {}, it.title || ""),
              it.evaluate ? i("p", {}, it.evaluate) : null,
              i("div", {}, [it.season_type_name || it.type_name, it.areas?.[0]?.name].filter(Boolean).join(" · ")),
              it.new_ep?.index_show ? i("div", {}, it.new_ep.index_show) : null,
              it.progress ? i("div", {}, it.progress) : null
            ),
          ),
        );
      });
    }
    articles(page) {
      return this.api("https://api.bilibili.com/x/space/article?mid=" + this.mid +
        "&ps=5&sort=publish_time&pn=" + page);
    }
    articleSection(data) {
      const list = i("div", { class: "sp-articles" });
      const more = i("button", { class: "ghost small", type: "button" }, "加载更多");
      let page = 1;
      const append = batch => {
        for (const item of batch.articles || []) {
          const cover = item.image_urls?.[0] || item.banner_url;
          list.append(i("a", { class: "sp-article", href: "https://www.bilibili.com/read/cv" + item.id,
            target: "_blank", rel: "noopener" },
            i("div", {}, i("h3", {}, item.title),
              item.summary ? i("p", { class: "sp-desc" }, item.summary) : null,
              i("span", {}, [item.publish_time && t(item.publish_time),
                a(item.stats?.view || 0) + " 阅读", a(item.stats?.like || 0) + " 赞"].filter(Boolean).join(" · "))),
            cover ? this.cvr(this.pic(cover, 320, 180)) : null));
        }
        more.hidden = !batch.articles?.length || list.children.length >= data.count;
      };
      more.onclick = async () => {
        more.disabled = true;
        more.textContent = "加载中…";
        try {
          append(await this.articles(page + 1));
          page++;
          more.textContent = "加载更多";
        } catch {
          more.textContent = "加载失败，重试";
        } finally {
          more.disabled = false;
        }
      };
      append(data);
      return i("section", { class: "sp-hsec" },
        i("h2", {}, "专栏", i("span", { class: "tab-n" }, String(data.count || data.articles.length)), more), list);
    }
    async loadHome() {
      const gen = this.gen, mid = this.mid;
      const videos = v(mid, this.page, "pubdate", "");
      if (this.page > 1) {
        const result = await videos;
        if (gen === this.gen) this.appendHomeVideos(result);
        return;
      }
      const soft = promise => promise.catch(() => null);
      const skeleton = i("div", { class: "grid sp-grid" }, e(6));
      this.list.replaceChildren(skeleton);
      this.status.replaceChildren();
      const [arcs, notice, top, sea, folders, dyns, articles, works, bangumi] = await Promise.all([
        soft(videos),
        soft(this.api("https://api.bilibili.com/x/space/notice?mid=" + mid)),
        soft(this.api("https://api.bilibili.com/x/space/top/arc?vmid=" + mid)),
        soft(this.api("https://api.bilibili.com/x/polymer/web-space/home/seasons_series?mid=" + mid + "&page_size=8&page_num=1")),
        soft(this.api("https://api.bilibili.com/x/v3/fav/folder/created/list?up_mid=" + mid + "&pn=1&ps=4&platform=web")),
        soft(m(mid, "")),
        soft(this.articles(1)),
        soft(this.api("https://api.bilibili.com/x/space/masterpiece?vmid=" + mid)),
        soft(this.api("https://api.bilibili.com/x/space/bangumi/follow/list?type=1&follow_status=0&ps=3&pn=1&vmid=" + mid)),
        Promise.all(Object.values(this.recentRequests)),
      ]);
      if (gen !== this.gen) return;
      const secs = [], add = section => secs.push(section);
      if (notice) {
        let box = i(`div`, { class: `sp-notice` }, i(`b`, {}, `公告`), i(`p`, {}, String(notice)));
        add(i(`section`, { class: `sp-hsec` }, box));
      }
      if (top && top.bvid) {
        let cvr = i(
            `div`,
            { class: `sp-cvr` },
            i(`img`, {
              src: this.pic(top.pic, 480, 270),
              alt: ``,
              loading: `lazy`,
              referrerpolicy: `no-referrer`,
            }),
          ),
          info = i(
            `div`,
            { class: `sp-topinfo` },
            i(`h3`, {}, top.title || ``),
            i(
              `p`,
              {},
              `${a(Number(top.stat && top.stat.view) || 0)} 播放 · ${d(Number(top.duration) || 0)} · ${t(Number(top.pubdate) || 0)}`,
            ),
            top.desc ? i(`p`, { class: `sp-desc` }, top.desc) : null,
          ),
          link = i(
            `a`,
            {
              class: `sp-toparc`,
              href: `https://www.bilibili.com/video/${top.bvid}`,
              target: `_blank`,
              rel: `noopener`,
            },
            cvr,
            info,
          );
        add(i("section", { class: "sp-hsec" }, i("h2", {}, "置顶视频"), link));
      }
      const columns = Math.max(1, getComputedStyle(skeleton).gridTemplateColumns.split(" ").length);
      const grid = () => i("div", { class: "grid sp-grid" });
      const featured = Array.isArray(works) ? works.filter(it => it.bvid && it.bvid !== top?.bvid) : [];
      if (featured.length) {
        const row = grid();
        featured.forEach((it, k) => row.append(p(this.arcItem(it), k, { compact: false })));
        add(i("section", { class: "sp-hsec" }, i("h2", {}, "代表作"), row));
      }
      const section = (title, tab, content, label = "查看全部", onclick = () => this.switchTab(tab)) =>
        i("section", { class: "sp-hsec" },
          i("h2", {}, title, i("button", { class: "ghost small", type: "button", onclick }, label)), content);
      const first = grid();
      if (arcs?.list.length) add(section("视频", "video", first, "全部视频"));
      const before = secs.length;
      if (articles?.articles?.length) add(this.articleSection(articles));
      const lists = sea?.items_lists;
      const seasons = [...(lists?.seasons_list || []), ...(lists?.series_list || [])];
      if (seasons.length) add(section("合集和系列", "season",
        i("div", { class: "sp-seasons" }, ...seasons.map(it => this.seasonCard(it)))));
      if (folders?.count != null) this.setTabN("fav", folders.count);
      if (folders?.list?.length) add(section("收藏夹", "fav",
        i("div", { class: "sp-favs" }, ...folders.list.map(folder =>
          i("button", { class: "sp-fav", type: "button", onclick: () => {
            this.favGroup = "created";
            this.openFav(folder);
          } }, this.cvr(this.pic(folder.cover, 320, 180), (folder.media_count || 0) + " 个内容"),
          i("h3", {}, folder.title || "收藏夹"),
          i("p", { class: "sp-sub" }, folder.attr & 1 ? "私密" : "公开"))))));
      for (const [key, title] of [["like", "最近点赞的视频"], ["coin", "最近投币的视频"]]) {
        const items = this.recent[key];
        if (!items?.length) continue;
        const row = grid();
        items.forEach((it, k) => row.append(p(it, k, { compact: false })));
        add(i("section", { class: "sp-hsec" }, i("h2", {}, title), row));
      }
      if (bangumi?.list?.length) {
        const row = i("div", { class: "sp-bgms" });
        this.appendBangumi(row, bangumi.list);
        add(section("订阅追番", "bangumi", row, "查看全部", () => {
          this.bgmType = 1;
          this.bgmStatus = 0;
          this.switchTab("bangumi");
        }));
      }
      if (dyns?.list?.length) add(section("动态", "dynamic",
        i("div", { class: "dy-list" }, ...dyns.list.slice(0, 3).map(it => T(it)))));

      // Keep other sections within reach, then continue the same video stream.
      const split = secs.length > before && arcs?.list.length > columns * 2;
      this.homeGrid = split ? grid() : first;
      if (split) add(i("section", { class: "sp-hsec" }, i("h2", {}, "更多视频"), this.homeGrid));
      this.list.replaceChildren(...secs);
      this.applyFilters();
      if (!arcs) throw Error("视频加载失败");
      this.appendHomeVideos(arcs, first, split ? columns * 2 : arcs.list.length);
      if (!secs.length) this.status.replaceChildren(i("span", {}, "暂无公开内容"));
    }
    appendHomeVideos(result, first, limit = 0) {
      result.list.forEach((item, index) => {
        const card = p(item, this.homeCount + index, { compact: false });
        card.toggleAttribute("data-biliglade-filtered", !this.shell.filter.allows(r(item)));
        (index < limit ? first : this.homeGrid).append(card);
      });
      this.homeCount += result.list.length;
      this.page++;
      this.status.replaceChildren();
      this.done = !result.list.length || this.homeCount >= result.total;
      const gen = this.gen;
      if (!this.done) requestAnimationFrame(() => {
        if (gen === this.gen && this.sentinel.getBoundingClientRect().top < innerHeight + 900) this.load();
      });
    }
    selfTabs(box) {
      f()
        .then((n) => {
          if (!n || n.mid !== this.mid || box.querySelector(`[data-tab="setting"]`)) return;
          let a0 = i(
            `a`,
            {
              class: `tab sp-set-tab`,
              href: `https://space.bilibili.com/${this.mid}/settings`,
              target: `_blank`,
              rel: `noopener`,
            },
            `设置`,
          );
          ((a0.dataset.tab = `setting`), box.append(a0));
        })
        .catch(() => {});
    }
    bgmBar() {
      let types = i(`div`, { class: `sp-bgm-types` });
      [
        [1, `追番`],
        [2, "追剧"],
        ...(this.showManga ? [[3, "追漫"]] : []),
      ].forEach(([v, label]) => {
        let on = Number(this.bgmType || 1) === v,
          btn = i(
            `button`,
            {
              class: `sp-bgm-type`,
              type: `button`,
              role: `tab`,
              "aria-selected": String(on),
              onclick: () => {
                on || ((this.bgmType = v), this.reload());
              },
            },
            i(`span`, { class: `sp-bgm-t` }, label),
            i(`span`, { class: `sp-bgm-n` }),
          );
        ((btn.dataset.type = String(v)), types.append(btn));
      });
      if (this.bgmType === 3) {
        const sort = l([["1", "最近追漫"], ["2", "最近更新"], ["3", "最近阅读"]],
          String(this.mangaOrder || 1), value => {
            if (Number(value) === (this.mangaOrder || 1)) return;
            this.mangaOrder = Number(value);
            this.reload();
          });
        return i("div", { class: "sp-bgm-bar" }, types,
          i("section", { class: "sp-bgm-main" },
            i("div", { class: "sp-pane-h" }, i("h2", {}, "追漫"), this.mangaLink()),
            i("div", { class: "sp-bgm-filter" }, sort),
            i("div", { class: "sp-bgms" })));
      }
      let seg = l(
        [
          [`0`, `全部`],
          [`1`, `想看`],
          [`2`, `在看`],
          [`3`, `看过`],
        ],
        String(this.bgmStatus || 0),
        (v) => {
          String(this.bgmStatus || 0) !== v && ((this.bgmStatus = Number(v)), this.reload());
        },
      );
      return i("div", { class: "sp-bgm-bar" }, types,
        i("section", { class: "sp-bgm-main" },
          i("div", { class: "sp-pane-h" }, i("h2", {}, Number(this.bgmType) === 2 ? "追剧" : "追番"), this.orig("/bangumi")),
          i("div", { class: "sp-bgm-filter" }, seg),
          i("div", { class: "sp-bgms" })
        )
      );
    }
    bgmPaint() {
      let bar = this.list.querySelector(`.sp-bgm-bar`);
      if (!bar) return;
      bar.querySelectorAll(`.sp-bgm-type`).forEach((b) => {
        let n = this.bgmCount[b.dataset.type],
          el = b.querySelector(`.sp-bgm-n`);
        el && (el.textContent = n == null ? `` : a(n));
      });
    }
    bgmCounts() {
      [`1`, `2`].forEach((t) => {
        this.bgmCount[t] != null ||
          this.bgmCountP[t] ||
          (this.bgmCountP[t] = this.api(
            `https://api.bilibili.com/x/space/bangumi/follow/list?type=${t}&follow_status=0&vmid=${this.mid}&ps=1&pn=1`,
          )
            .then((d) => Number(d && d.total) || 0)
            .catch(() => null)
            .then((n) => {
              (delete this.bgmCountP[t], n != null && (this.bgmCount[t] = n), this.bgmPaint());
            }));
      });
    }
  };
export { k as SpaceApp };
