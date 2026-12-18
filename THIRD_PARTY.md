# 第三方说明

项目保留上游代码的 [MIT 版权与许可声明](LICENSE)。下列资源按各自的许可分发。

| 资源 | 来源与许可 |
| --- | --- |
| Geist、Geist Mono | [Vercel](https://github.com/vercel/geist-font)，[OFL 1.1](fonts/licenses/Geist.txt) |
| Instrument Serif | [Instrument](https://github.com/Instrument/instrument-serif)，[OFL 1.1](fonts/licenses/Instrument.txt) |
| 中文无衬线字体切片 | [Noto Sans SC](https://github.com/notofonts/noto-cjk)，[OFL 1.1](fonts/licenses/Noto.txt) |
| 中文衬线字体切片 | [LXGW Neo ZhiSong](https://github.com/lxgw/LxgwNeoZhiSong)，[IPA 1.0](fonts/licenses/LXGW.md) |
| Alte Haas Grotesk | Yann Le Coroller，[随附分发条款](fonts/licenses/AlteHaasGrotesk-licence.rtf) |
| 二维码生成器 | [Kazuhiko Arase](https://github.com/kazuhikoarase/qrcode-generator)，[MIT](licenses/qrcode-generator.txt) |
| MP3 编码 | [lamejs](https://github.com/zhuker/lamejs) 使用 [LAME](https://lame.sourceforge.io/)，[分发说明](summary/vendor/lamejs-LICENSE.txt)及 [LGPL 2.1](licenses/LGPL-2.1.txt) |

字体为打包的子集。中文字体按 Unicode 范围拆分在 `fonts/sc/`，加载规则见 `fonts/biliglade-sc.css`。原版字体可通过上表中的项目页面获取。音频编码库以独立文件 `summary/vendor/lame.min.js` 载入。
