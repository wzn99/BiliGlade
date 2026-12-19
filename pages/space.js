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
        this.applyTabUi(),
        this.load());
      for (let [e, t] of [
        [`coin`, `最近投币`],
        [`like`, `最近点赞`],
      ])
        g(this.mid, e)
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
      e !== this.tab &&
        ((this.tab = e),
        (this.edetail = null),
        this.shell.app && this.shell.app.scrollTo({ top: 0 }),
        history.replaceState(
          null,
          ``,
          `/${this.mid}${{ dynamic: `/dynamic`, season: `/channel/collection`, fav: `/favlist`, bangumi: `/bangumi` }[e] ?? ``}`,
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
          let e = await v(this.mid, this.page++, this.order, this.q);
          if (t !== this.gen) return;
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
        this.tab === `home`
          ? await this.loadHome()
          : this.edetail
            ? await this.loadDetail()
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
      let page = this.epage || 1,
        data = await this.api(
          `https://api.bilibili.com/x/polymer/web-space/seasons_series_list?mid=${this.mid}&page_size=20&page_num=${page}`,
        ),
        il = (data && data.items_lists) || {},
        seasons = il.seasons_list || [],
        series = il.series_list || [],
        total = Number(il.page && il.page.total) || 0;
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
      let page = this.epage || 1,
        data = await this.api(
          `https://api.bilibili.com/x/v3/fav/folder/created/list?up_mid=${this.mid}&pn=${page}&ps=20&platform=web`,
        ),
        folders = (data && data.list) || [],
        total = Number(data && data.count) || 0;
      page === 1 &&
        (this.list.replaceChildren(this.paneHead(`收藏`, !1, `/favlist`), i(`div`, { class: `sp-favs` })),
        this.status.replaceChildren());
      let box = this.list.querySelector(`.sp-favs`);
      (folders.forEach((f) =>
        box.append(
          i(
            `article`,
            { class: `sp-fav`, role: `button`, tabindex: `0`, onclick: () => this.openFav(f) },
            this.cvr(this.pic(f.cover, 320, 180), `${Number(f.media_count) || 0} 个内容`),
            i(`h3`, {}, f.title || `未命名收藏夹`),
            i(`p`, { class: `sp-sub` }, f.attr ? `私密` : `公开`),
          ),
        ),
      ),
        (this.epage = page + 1),
        (this.done = folders.length < 20),
        this.setTabN(`fav`, total || folders.length),
        box.children.length ||
          this.status.replaceChildren(
            i(`span`, {}, `没有公开的收藏夹，或需要登录后才能查看`),
            this.orig(`/favlist`),
          ));
    }
    openFav(f) {
      ((this.edetail = { kind: `fav`, id: f.id || f.fid, title: f.title || `收藏夹` }), this.reload());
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
      let d = this.edetail,
        data =
          d.kind === `fav`
            ? await this.api(
                `https://api.bilibili.com/x/v3/fav/resource/list?media_id=${d.id}&pn=1&ps=20&platform=web`,
              )
            : d.kind === `season`
              ? await this.api(
                  `https://api.bilibili.com/x/polymer/web-space/seasons_archives_list?mid=${this.mid}&season_id=${d.id}&sort_reverse=false&page_size=20&page_num=1`,
                )
              : await this.api(
                  `https://api.bilibili.com/x/series/archives?mid=${this.mid}&series_id=${d.id}&pn=1&ps=20`,
                ),
        raw = d.kind === `fav` ? (data && data.medias) || [] : (data && data.archives) || [],
        items = raw.map((it) => (d.kind === `fav` ? this.favItem(it) : this.arcItem(it))),
        total = Number(data && data.page && data.page.total) || items.length,
        path = d.kind === `fav` ? `/favlist?fid=${d.id}` : `/channel/collection`;
      (this.list.replaceChildren(
        this.paneHead(d.title, !0, path),
        items.length
          ? i(`div`, { class: `grid sp-grid` }, ...items.map((it, k) => p(it, k, { compact: !1 })))
          : i(`div`, { class: `status` }, i(`span`, {}, `这里还没有内容`)),
      ),
        this.status.replaceChildren(),
        total > items.length &&
          this.status.replaceChildren(
            i(`span`, {}, `共 ${total} 个内容，这里只列前 ${items.length} 个`),
            this.orig(path),
          ),
        (this.done = !0));
    }
    async loadBangumi() {
      let page = this.epage || 1,
        type = String(this.bgmType || 1),
        status = String(this.bgmStatus || 0),
        data = await this.api(
          `https://api.bilibili.com/x/space/bangumi/follow/list?type=${type}&follow_status=${status}&vmid=${this.mid}&ps=15&pn=${page}`,
        ),
        list = (data && data.list) || [];
      page === 1 &&
        (this.list.replaceChildren(
          this.bgmBar(),
        ),
        this.status.replaceChildren(),
        this.bgmCounts(),
        this.bgmPaint());
      let box = this.list.querySelector(`.sp-bgms`);
      (list.forEach((it) => {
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
      }),
        (this.epage = page + 1),
        (this.done = list.length < 15),
        box.children.length ||
          this.status.replaceChildren(
            i(`span`, {}, status === `0` ? `TA 的追番追剧没有公开` : `这个状态下没有内容`),
            this.orig(`/bangumi`),
          ));
    }
    async loadHome() {
      let mid = this.mid,
        soft = (p0, f0) => p0.catch(() => f0),
        secs = [],
        add = (e) => secs.push(e),
        notice = await soft(this.api(`https://api.bilibili.com/x/space/notice?mid=${mid}`), ``),
        top = await soft(this.api(`https://api.bilibili.com/x/space/top/arc?vmid=${mid}`), null),
        sea = await soft(
          this.api(
            `https://api.bilibili.com/x/polymer/web-space/home/seasons_series?mid=${mid}&page_size=8&page_num=1`,
          ),
          null,
        ),
        arcs = await soft(v(mid, 1, `pubdate`, ``), null),
        dyns = await soft(m(mid, ``), null);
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
        add(i(`section`, { class: `sp-hsec` }, i(`h2`, {}, `代表作`), link));
      }
      let seasons = (sea && sea.items_lists && sea.items_lists.seasons_list) || [];
      if (seasons.length) {
        let head = i(
            `h2`,
            {},
            `合集和系列`,
            i(
              `button`,
              { class: `ghost small`, type: `button`, onclick: () => this.switchTab(`season`) },
              `查看全部`,
            ),
          ),
          grid = i(`div`, { class: `sp-seasons` }, ...seasons.slice(0, 4).map((it) => this.seasonCard(it)));
        add(i(`section`, { class: `sp-hsec` }, head, grid));
      }
      if (arcs && arcs.list && arcs.list.length) {
        let head = i(
            `h2`,
            {},
            `最近投稿`,
            i(
              `button`,
              { class: `ghost small`, type: `button`, onclick: () => this.switchTab(`video`) },
              `查看全部`,
            ),
          ),
          grid = i(
            `div`,
            { class: `grid sp-grid` },
            ...arcs.list.slice(0, 6).map((it, k) => p(it, k, { compact: !1 })),
          );
        add(i(`section`, { class: `sp-hsec` }, head, grid));
      }
      if (dyns && dyns.list && dyns.list.length) {
        let head = i(
            `h2`,
            {},
            `最近动态`,
            i(
              `button`,
              { class: `ghost small`, type: `button`, onclick: () => this.switchTab(`dynamic`) },
              `查看全部`,
            ),
          ),
          box = i(`div`, { class: `dy-list` }, ...dyns.list.slice(0, 3).map((it) => T(it)));
        add(i(`section`, { class: `sp-hsec` }, head, box));
      }
      if (!secs.length) {
        this.extErr(Error(`资料接口暂时不可用`));
        return;
      }
      this.counts(mid);
      (this.list.replaceChildren(...secs), this.status.replaceChildren(), (this.done = !0));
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
    counts(mid) {
      this.api(`https://api.bilibili.com/x/v3/fav/folder/created/list?up_mid=${mid}&pn=1&ps=1&platform=web`)
        .then((d) => this.setTabN(`fav`, Number(d && d.count) || 0))
        .catch(() => {});
    }
    bgmBar() {
      let types = i(`div`, { class: `sp-bgm-types` });
      [
        [1, `追番`],
        [2, `追剧`],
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
